window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-15T09:23:19.335747",
  "elapsed_seconds": 2162.372143507004,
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
      "elapsed_seconds": 15.51257038116455,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335875"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.627132892608643,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-15T09:23:19.335882"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1063.0578536987305,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-15T09:23:19.335887"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 46.84697151184082,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335891"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1099.3093132972717,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-15T09:23:19.335892"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.06835675239563,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-15T09:23:19.335890"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.3191561698913574,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335879"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.57138442993164,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335889"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 45.28388214111328,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335883"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 62.16465783119202,
      "error": null,
      "timestamp": "2026-12-15T09:23:19.335885"
    }
  },
  "drifts": {}
};
