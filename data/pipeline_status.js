window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-09T06:19:34.582501",
  "elapsed_seconds": 2297.9129128456116,
  "status": "error",
  "summary": {
    "total": 10,
    "success": 6,
    "failed": 4,
    "drifts": 0
  },
  "scrapers": {
    "fitch_emissores": {
      "status": "success",
      "elapsed_seconds": 11.182668685913086,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582691"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.59341287612915,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-09T06:19:34.582700"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1126.3092658519745,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-09T06:19:34.582707"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 47.38585352897644,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582711"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1171.5971367359161,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-09T06:19:34.582713"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.38502335548401,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-09T06:19:34.582710"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0972490310668945,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582697"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.253681898117065,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582708"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 42.99050569534302,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582703"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 55.33581829071045,
      "error": null,
      "timestamp": "2026-12-09T06:19:34.582704"
    }
  },
  "drifts": {}
};
