window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-15T15:16:34.607045",
  "elapsed_seconds": 1973.0932621955872,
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
      "elapsed_seconds": 16.243905782699585,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607247"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.57721757888794,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-15T15:16:34.607262"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1036.2997558116913,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-15T15:16:34.607274"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 49.09526991844177,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607308"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 936.787362575531,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-15T15:16:34.607312"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 30.349541664123535,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-15T15:16:34.607277"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 2.5358283519744873,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607256"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 45.56960701942444,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607281"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 26.95661950111389,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607266"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 45.80289053916931,
      "error": null,
      "timestamp": "2026-12-15T15:16:34.607270"
    }
  },
  "drifts": {}
};
