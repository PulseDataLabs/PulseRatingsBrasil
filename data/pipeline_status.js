window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-08T22:23:30.296719",
  "elapsed_seconds": 1032.7252779006958,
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
      "elapsed_seconds": 11.153608083724976,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296853"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.916918516159058,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-08T22:23:30.296854"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1.2088062763214111,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-08T22:23:30.296848"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.46322798728943,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296861"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 985.6942601203918,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-08T22:23:30.296862"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.008038759231567,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-08T22:23:30.296860"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.254244327545166,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296851"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 16.027673721313477,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296859"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 44.53001928329468,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296856"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 47.02749061584473,
      "error": null,
      "timestamp": "2026-12-08T22:23:30.296858"
    }
  },
  "drifts": {}
};
