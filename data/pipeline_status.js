window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-17T12:59:34.013904",
  "elapsed_seconds": 1136.7972946166992,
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
      "elapsed_seconds": 14.425242900848389,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014046"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.157147884368896,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-17T12:59:34.014047"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 2.2299771308898926,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-17T12:59:34.014043"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.370728731155396,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014055"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1080.3831090927124,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-17T12:59:34.014056"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.72444796562195,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-17T12:59:34.014052"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.9803025722503662,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014039"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 31.775226354599,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014054"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 54.12535738945007,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014049"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 56.41168546676636,
      "error": null,
      "timestamp": "2026-12-17T12:59:34.014051"
    }
  },
  "drifts": {}
};
