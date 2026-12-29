window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-29T02:56:49.203351",
  "elapsed_seconds": 2138.258757352829,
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
      "elapsed_seconds": 11.84921383857727,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203520"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.210323572158813,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-29T02:56:49.203523"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1053.9933302402496,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-29T02:56:49.203529"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.57310652732849,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203534"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1084.2625815868378,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-29T02:56:49.203536"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.326201915740967,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-29T02:56:49.203532"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5741479396820068,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203515"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.596433401107788,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203531"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 33.27377939224243,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203525"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 45.16197419166565,
      "error": null,
      "timestamp": "2026-12-29T02:56:49.203527"
    }
  },
  "drifts": {}
};
