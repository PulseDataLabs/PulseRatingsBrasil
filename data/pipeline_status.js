window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-03T20:28:18.202699",
  "elapsed_seconds": 1951.4340295791626,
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
      "elapsed_seconds": 12.474801540374756,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202828"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 32.13918948173523,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-03T20:28:18.202835"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 753.9005460739136,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-03T20:28:18.202841"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.38571524620056,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202844"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1197.5295748710632,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-03T20:28:18.202846"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 21.799575328826904,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-03T20:28:18.202843"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.3095746040344238,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202832"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 15.344797611236572,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202842"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 50.5576696395874,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202837"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 64.39455437660217,
      "error": null,
      "timestamp": "2026-12-03T20:28:18.202839"
    }
  },
  "drifts": {}
};
