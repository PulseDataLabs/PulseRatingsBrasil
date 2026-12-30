import json
import random
import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests
from curl_cffi import requests as crequests

BASE_URL = "https://moodyslocal.com"
RATINGS_URL = f"{BASE_URL}/pt/ratings?pais=br&filas=50"
CACHE_FILE = Path("/tmp/moodys_local_brazil.json")
CACHE_MAX_AGE_SECONDS = 7200  # 2 horas

PROXY_LIST_URLs = [
    "https://raw.githubusercontent.com/TheSpeedX/SOCKS-List/master/http.txt",
    "https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/http.txt",
    "https://raw.githubusercontent.com/clkettenbach/free-proxy-sources/main/txt/proxies.txt",
]

IMPERSONATE_PROFILES = ["chrome", "safari17_0", "safari18_0", "chrome124"]

SECTOR_MAP = {
    "corporates": "Empresas Não-Financeiras",
    "structured-finance": "Finanças Estruturadas",
    "financial-institutions": "Instituições Financeiras",
    "insurance": "Instituições Financeiras",
    "infrastructure-projects": "Projetos de Infraestrutura",
    "sub-sovereigns": "Subsoberanos",
    "public-finance": "Subsoberanos",
    "funds": "Fundos",
}

OUTLOOK_MAP = {
    "Stable": "Perspectiva estável",
    "Negative": "Perspectiva negativa",
    "Positive": "Perspectiva positiva",
    "Review for DNG": "RUR para Rebaixamento",
    "Review for UPG": "RUR para Elevação",
    "Developing": "Em desenvolvimento",
}

HEADERS = [
    "Setor",
    "Emissor",
    "Produto",
    "Instrumento",
    "Objeto",
    "Rating / Avaliação",
    "Perspectiva",
    "Última data de atualização",
]

_JSON_DECODER = json.JSONDecoder()
_NEXT_PUSH_RE = re.compile(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', re.DOTALL)


def fetch_proxy_list(logger) -> list[str]:
    """Busca uma lista de proxies HTTP gratuitos de repositórios públicos."""
    for url in PROXY_LIST_URLs:
        try:
            logger.info(f"Buscando lista de proxies de {url}...")
            resp = requests.get(url, timeout=15)
            if resp.status_code == 200:
                proxies = [p.strip() for p in resp.text.strip().split("\n") if p.strip()]
                if proxies:
                    logger.info(f"Obtidos {len(proxies)} proxies com sucesso.")
                    return proxies
        except Exception as e:
            logger.warning(f"Falha ao buscar proxies de {url}: {e}")
    return []


def _is_valid_moodys_html(html: str) -> bool:
    lower = html.lower()
    return "moodys" in lower and ("issuerid" in lower or "classificações" in lower or "ratings" in lower)


def get_moodys_session(logger, test_url: str = RATINGS_URL):
    """
    Abre conexão direta com a Moody's Local utilizando perfis modernos de impersonate.
    Caso retorne 403 (bloqueio Cloudflare), busca e rotaciona proxies públicos.

    Retorna uma tupla (proxies_dict_or_none, impersonate_profile).
    """
    logger.info("Tentando conexão direta com a Moody's Local...")

    for profile in IMPERSONATE_PROFILES:
        try:
            session = crequests.Session()
            resp = session.get(test_url, impersonate=profile, timeout=20)
            if resp.status_code == 200 and _is_valid_moodys_html(resp.text):
                logger.info(
                    f"Conexão direta bem-sucedida usando perfil {profile}! Nenhum proxy será utilizado."
                )
                return None, profile
            elif resp.status_code == 403:
                logger.warning(f"Perfil {profile} retornou 403 Forbidden.")
            else:
                logger.warning(f"Perfil {profile} retornou status {resp.status_code}.")
        except Exception as e:
            logger.warning(f"Falha no perfil {profile}: {e}")

    logger.warning("Conexões diretas bloqueadas ou falharam. Ativando fallback de proxy...")
    proxies = fetch_proxy_list(logger)
    if not proxies:
        raise RuntimeError("Não foi possível obter nenhuma lista de proxies para fallback.")

    random.shuffle(proxies)
    max_tentativas = min(50, len(proxies))
    logger.info(f"Iniciando testes com até {max_tentativas} proxies aleatórios...")

    for idx, p in enumerate(proxies[:max_tentativas], 1):
        proxy_url = f"http://{p}"
        proxies_dict = {"http": proxy_url, "https": proxy_url}

        logger.info(f"[{idx}/{max_tentativas}] Testando proxy: {proxy_url}")
        test_session = crequests.Session()
        test_session.proxies = proxies_dict

        for profile in IMPERSONATE_PROFILES:
            try:
                resp = test_session.get(test_url, impersonate=profile, timeout=10)
                if resp.status_code == 200 and _is_valid_moodys_html(resp.text):
                    logger.info(f"Proxy funcional encontrado! Usando {proxy_url} ({profile})")
                    return proxies_dict, profile
            except Exception:
                pass

    raise RuntimeError("Todos os proxies testados falharam ou foram bloqueados pela Moody's Local.")


def _extract_table_data(html: str) -> tuple[list[dict], int]:
    """Extrai o array `rows` e `totalPages` da tabela de ratings no payload Next.js RSC."""
    for m in _NEXT_PUSH_RE.finditer(html):
        chunk = m.group(1)
        if "issuerId" in chunk and "rows" in chunk:
            try:
                decoded = json.loads('"' + chunk + '"')
            except json.JSONDecodeError:
                continue
            idx = decoded.find('"rows":[')
            if idx == -1:
                continue
            rows, end_idx = _JSON_DECODER.raw_decode(decoded, idx + len('"rows":'))
            tp_match = re.search(r'"totalPages":(\d+)', decoded[end_idx:])
            total_pages = int(tp_match.group(1)) if tp_match else 1
            return rows, total_pages
    return [], 1


def _build_pt_issuer_url(issuer_url: str) -> str:
    """Converte o caminho relativo `/issuers/...` para a URL completa em português."""
    if not issuer_url:
        return ""
    pt_path = issuer_url.replace("/issuers/", "/emissores/", 1)
    return f"{BASE_URL}/pt{pt_path}"


def _fetch_table_with_retry(
    url: str, profile: str, proxies_dict: dict | None, thread_local: threading.local
) -> tuple[list[dict], int]:
    """Busca uma URL da Moody's Local usando sessão por thread e retorna (rows, total_pages)."""
    if not hasattr(thread_local, "session"):
        sess = crequests.Session()
        if proxies_dict:
            sess.proxies = proxies_dict
        thread_local.session = sess

    for attempt in range(3):
        try:
            resp = thread_local.session.get(url, impersonate=profile, timeout=25)
            if resp.status_code == 200:
                return _extract_table_data(resp.text)
            time.sleep(1.0 * (attempt + 1))
        except Exception:
            time.sleep(1.0 * (attempt + 1))
    return [], 1


def _fetch_brazil_issuers(logger, profile: str, proxies_dict: dict | None) -> list[dict]:
    """Coleta todas as páginas da listagem `/pt/ratings?pais=br`."""
    thread_local = threading.local()
    first_rows, total_pages = _fetch_table_with_retry(RATINGS_URL, profile, proxies_dict, thread_local)
    if not first_rows:
        raise ValueError("Nenhum emissor encontrado na página inicial de ratings da Moody's Local.")

    all_issuers = list(first_rows)
    if total_pages > 1:
        urls = [f"{RATINGS_URL}&page={p}" for p in range(2, total_pages + 1)]
        with ThreadPoolExecutor(max_workers=8) as executor:
            for rows, _ in executor.map(
                lambda u: _fetch_table_with_retry(u, profile, proxies_dict, thread_local), urls
            ):
                all_issuers.extend(rows)

    logger.info(f"Listagem Moody's Brasil: {len(all_issuers)} emissores em {total_pages} páginas.")
    return all_issuers


def _map_sector(sectors: list[str] | None) -> str:
    if not sectors:
        return ""
    root = sectors[0].split("/")[0]
    return SECTOR_MAP.get(root, root)


def _map_product(rating_type: str, sectors: list[str] | None, rating: str) -> str:
    if (sectors and sectors[0].startswith("structured-finance")) or "(sf)" in rating.lower():
        return "Rating de Operação Estruturada"
    if "Depósito" in rating_type:
        return "Rating de Depósitos Bancários"
    if "Emissão" in rating_type:
        return "Rating de Dívida"
    if "Gestor de Investimentos" in rating_type:
        return "Avaliações de Qualidade de Gestor de Investimentos"
    if "Corporativo" in rating_type:
        return "Rating Corporativo"
    if "Força Financeira" in rating_type:
        return "Rating de Força Financeira"
    if "Emissor" in rating_type:
        return "Rating de Emissor"
    return rating_type


def _map_outlook(outlook: str | None) -> str:
    if not outlook:
        return "-"
    return OUTLOOK_MAP.get(outlook.strip(), outlook.strip())


def get_moodys_issuers(logger) -> list[tuple[str, str]]:
    """
    Retorna lista única de (no_emissor, link) dos emissores brasileiros vigentes na Moody's Local.
    """
    proxies_dict, profile = get_moodys_session(logger, RATINGS_URL)
    issuers = _fetch_brazil_issuers(logger, profile, proxies_dict)
    seen = set()
    result = []
    for item in issuers:
        name = (item.get("issuerName") or "").strip()
        if not name or name in seen:
            continue
        seen.add(name)
        link = _build_pt_issuer_url(item.get("issuerUrl") or "")
        result.append((name, link))
    return result


def get_moodys_raw_data(logger):
    """
    Obtém todos os ratings vigentes da Moody's Local Brasil (por emissor e instrumento),
    utilizando cache em JSON por até 2 horas.

    Retorna (headers, data_rows, file_date)
    """
    raw_ratings = None
    if CACHE_FILE.exists():
        file_age = time.time() - CACHE_FILE.stat().st_mtime
        if CACHE_FILE.stat().st_size > 1024 and file_age < CACHE_MAX_AGE_SECONDS:
            try:
                raw_ratings = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
                logger.info(
                    f"Reutilizando cache Moody's Local: {CACHE_FILE} ({len(raw_ratings)} registros, {file_age / 60:.1f} min)"
                )
            except Exception:
                raw_ratings = None

    if raw_ratings is None:
        proxies_dict, profile = get_moodys_session(logger, RATINGS_URL)
        issuers = _fetch_brazil_issuers(logger, profile, proxies_dict)
        thread_local = threading.local()

        def fetch_issuer_ratings(issuer_row: dict) -> list[dict]:
            pt_url = _build_pt_issuer_url(issuer_row.get("issuerUrl") or "")
            if not pt_url:
                return [issuer_row]
            rows, total_pages = _fetch_table_with_retry(
                f"{pt_url}?rat_filas=50", profile, proxies_dict, thread_local
            )
            if not rows:
                return [issuer_row]
            collected = list(rows)
            for page in range(2, total_pages + 1):
                more_rows, _ = _fetch_table_with_retry(
                    f"{pt_url}?rat_filas=50&rat_page={page}", profile, proxies_dict, thread_local
                )
                collected.extend(more_rows)
            return collected

        raw_ratings = []
        with ThreadPoolExecutor(max_workers=10) as executor:
            for issuer_rows in executor.map(fetch_issuer_ratings, issuers):
                raw_ratings.extend(issuer_rows)

        if raw_ratings:
            temp_cache = CACHE_FILE.with_suffix(".tmp")
            temp_cache.write_text(json.dumps(raw_ratings, ensure_ascii=False), encoding="utf-8")
            temp_cache.replace(CACHE_FILE)
            logger.info(f"Cache Moody's Local salvo: {len(raw_ratings)} ratings em {CACHE_FILE}")

    data_rows = []
    max_date = ""
    for item in raw_ratings:
        if item.get("withdrawn"):
            continue
        emissor = (item.get("issuerName") or "").strip()
        if not emissor:
            continue
        sectors = item.get("sectors") or []
        rating_type = (item.get("ratingType") or "").strip()
        rating = (item.get("rating") or "").strip()
        instrument = (item.get("instrument") or "").strip() or "N/A"
        dt_rating = (item.get("date") or "").strip()[:10]
        if dt_rating > max_date:
            max_date = dt_rating

        data_rows.append(
            [
                _map_sector(sectors),
                emissor,
                _map_product(rating_type, sectors, rating),
                instrument,
                rating_type,
                rating,
                _map_outlook(item.get("outlook")),
                dt_rating,
            ]
        )

    return HEADERS, data_rows, (max_date or None)
