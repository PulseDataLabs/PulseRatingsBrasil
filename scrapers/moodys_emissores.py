#!/usr/bin/env python
"""
Scraper: Moody's – Lista de Emissores Vigentes (Brasil)
Fonte:   https://moodyslocal.com.br/
Saída:   data/moodys_emissores.csv
"""

import datetime
import os
import sys

import pandas as pd

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from scrapers.utils.base import BaseScraper
from scripts.utils import print_done, print_fail, print_start
from utils import agora_brt


class MoodysEmissoresScraper(BaseScraper):
    name = "moodys_emissores"
    group = "ratings"
    enabled = True
    phase = 1
    accumulate = False
    chaves_dedup = ["no_emissor"]

    # Catálogo de Metadados
    title = "Moody's — Emissores"
    description = "Lista de emissores (emissores corporativos, financeiros e públicos) com rating vigente pela Moody's no Brasil."
    icon = "M"
    icon_class = "icon-moodys"
    badge = "Diário"
    badge_class = "badge-daily"
    tags = ["ratings", "moodys", "emissores"]
    source = "Moody's"

    def fetch(self) -> pd.DataFrame:
        from scrapers.utils.moodys_helper import get_moodys_issuers

        print_start("Obtendo dados da Moody's Local...")
        try:
            issuers = get_moodys_issuers(self.logger)
        except Exception as e:
            self.logger.error(f"Erro ao obter dados da Moody's Local: {e}")
            print_fail(f"Erro ao obter dados: {e}")
            return pd.DataFrame()

        if not issuers:
            self.logger.warning("Nenhum emissor retornado da Moody's Local.")
            return pd.DataFrame()

        today_str, _ = agora_brt()
        df = pd.DataFrame(
            [{"dt_captura": today_str, "no_emissor": name, "link": link} for name, link in issuers]
        )

        print_done(f"{len(df)} emissores extraídos")
        return df


if __name__ == "__main__":
    MoodysEmissoresScraper().run()
