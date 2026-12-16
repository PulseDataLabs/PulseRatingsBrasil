window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-16T04:46:14.727296",
  "elapsed_seconds": 1826.4681684970856,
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
      "elapsed_seconds": 16.51308560371399,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727427"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.704916954040527,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-16T04:46:14.727431"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 904.9986038208008,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-16T04:46:14.727438"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 52.037177085876465,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727442"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 921.4660756587982,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-16T04:46:14.727443"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.85081934928894,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-16T04:46:14.727441"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.160228967666626,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727433"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.396879196166992,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727440"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 63.825419664382935,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727435"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 63.87524461746216,
      "error": null,
      "timestamp": "2026-12-16T04:46:14.727437"
    }
  },
  "drifts": {}
};
