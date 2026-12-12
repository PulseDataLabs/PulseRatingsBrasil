window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-12T10:40:15.118012",
  "elapsed_seconds": 2289.6233484745026,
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
      "elapsed_seconds": 11.462360858917236,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118182"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.994149684906006,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-12T10:40:15.118191"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1212.3813133239746,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-12T10:40:15.118199"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.40095067024231,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118204"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1077.2372925281525,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-12T10:40:15.118206"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 19.084843158721924,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-12T10:40:15.118202"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.096839189529419,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118188"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.450589418411255,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118200"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.963104724884033,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118193"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 32.573694944381714,
      "error": null,
      "timestamp": "2026-12-12T10:40:15.118196"
    }
  },
  "drifts": {}
};
