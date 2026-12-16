window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-16T19:40:24.687944",
  "elapsed_seconds": 720.121077299118,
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
      "elapsed_seconds": 15.658817291259766,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688044"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.900524616241455,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-16T19:40:24.688049"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 661.7035882472992,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-16T19:40:24.688051"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 42.7544367313385,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688055"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1.4962151050567627,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-16T19:40:24.688052"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 17.809749841690063,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-16T19:40:24.688054"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5851809978485107,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688041"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.829723119735718,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688053"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 28.41214418411255,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688046"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 26.972949266433716,
      "error": null,
      "timestamp": "2026-12-16T19:40:24.688048"
    }
  },
  "drifts": {}
};
