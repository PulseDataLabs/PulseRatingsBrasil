window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-30T18:39:11.988563",
  "elapsed_seconds": 2340.2031745910645,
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
      "elapsed_seconds": 12.210182666778564,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988688"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.10742163658142,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-30T18:39:11.988690"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 846.4875831604004,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-30T18:39:11.988695"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.94010043144226,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988699"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1493.7132625579834,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-30T18:39:11.988701"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 26.47134041786194,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-30T18:39:11.988698"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.679823398590088,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988684"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.852442979812622,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988697"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 49.32080292701721,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988692"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 61.57916831970215,
      "error": null,
      "timestamp": "2026-12-30T18:39:11.988694"
    }
  },
  "drifts": {}
};
