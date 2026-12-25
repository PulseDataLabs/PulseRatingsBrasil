window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-25T13:50:02.508162",
  "elapsed_seconds": 1809.705854177475,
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
      "elapsed_seconds": 12.146997213363647,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508297"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.187278747558594,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-25T13:50:02.508299"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 948.9574394226074,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-25T13:50:02.508327"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 42.06645488739014,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508332"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 860.7458572387695,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-25T13:50:02.508334"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 26.340654850006104,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-25T13:50:02.508331"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.330329418182373,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508294"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.592142820358276,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508329"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 44.39148688316345,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508301"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 56.581523180007935,
      "error": null,
      "timestamp": "2026-12-25T13:50:02.508325"
    }
  },
  "drifts": {}
};
