window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-08T06:41:04.035755",
  "elapsed_seconds": 2113.4777431488037,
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
      "elapsed_seconds": 16.48631262779236,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035892"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.872220277786255,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-08T06:41:04.035898"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1041.3955640792847,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-08T06:41:04.035904"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.38489294052124,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035908"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1072.0780410766602,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-08T06:41:04.035910"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 21.357813119888306,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-08T06:41:04.035907"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0917439460754395,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035896"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.121630191802979,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035905"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 29.75558614730835,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035900"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 47.3857798576355,
      "error": null,
      "timestamp": "2026-12-08T06:41:04.035902"
    }
  },
  "drifts": {}
};
