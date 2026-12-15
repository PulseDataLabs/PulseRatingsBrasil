window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-15T03:36:19.344073",
  "elapsed_seconds": 1107.3951487541199,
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
      "elapsed_seconds": 15.61946153640747,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344185"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.873581409454346,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-15T03:36:19.344192"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1050.8605418205261,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-15T03:36:19.344198"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 56.52973484992981,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344203"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1.5237197875976562,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-15T03:36:19.344199"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 21.450689792633057,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-15T03:36:19.344201"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.1264054775238037,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344190"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.579061508178711,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344200"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 41.07655096054077,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344194"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 57.87819051742554,
      "error": null,
      "timestamp": "2026-12-15T03:36:19.344196"
    }
  },
  "drifts": {}
};
