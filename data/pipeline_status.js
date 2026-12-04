window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-04T09:46:20.050215",
  "elapsed_seconds": 2254.056382894516,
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
      "elapsed_seconds": 10.621904373168945,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050418"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.98813247680664,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-04T09:46:20.050431"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1044.0199921131134,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-04T09:46:20.050441"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.796842098236084,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050451"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1210.0310130119324,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-04T09:46:20.050454"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.83651375770569,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-04T09:46:20.050447"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.2776336669921875,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050427"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.438811779022217,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050444"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.34472346305847,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050435"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.309848308563232,
      "error": null,
      "timestamp": "2026-12-04T09:46:20.050438"
    }
  },
  "drifts": {}
};
