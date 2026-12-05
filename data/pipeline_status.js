window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-05T02:53:53.286038",
  "elapsed_seconds": 2070.3853521347046,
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
      "elapsed_seconds": 12.105214595794678,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286176"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.799083471298218,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-05T02:53:53.286179"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1019.9916672706604,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-05T02:53:53.286188"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.80350732803345,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286191"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1050.390124797821,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-05T02:53:53.286193"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.110291957855225,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-05T02:53:53.286190"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 23.783355712890625,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286186"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 40.27653789520264,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286192"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 59.49329233169556,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286182"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 59.616156578063965,
      "error": null,
      "timestamp": "2026-12-05T02:53:53.286184"
    }
  },
  "drifts": {}
};
