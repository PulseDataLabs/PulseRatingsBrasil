window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-01T02:27:43.825600",
  "elapsed_seconds": 283.2508690357208,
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
      "elapsed_seconds": 11.433343887329102,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825723"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.149636268615723,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-01T02:27:43.825730"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1.2116055488586426,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-01T02:27:43.825720"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.06369709968567,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825734"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 252.09743785858154,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-01T02:27:43.825735"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.520063400268555,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-01T02:27:43.825733"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.137699842453003,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825725"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.986841678619385,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825732"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 27.428393840789795,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825727"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 28.647576808929443,
      "error": null,
      "timestamp": "2026-12-01T02:27:43.825729"
    }
  },
  "drifts": {}
};
