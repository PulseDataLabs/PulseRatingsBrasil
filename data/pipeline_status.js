window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-10T02:57:55.503898",
  "elapsed_seconds": 1971.1386833190918,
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
      "elapsed_seconds": 11.343498229980469,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504034"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.607494831085205,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-10T02:57:55.504039"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1012.146078824997,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-10T02:57:55.504043"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 41.21105432510376,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504046"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 958.988570690155,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-10T02:57:55.504047"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.647945404052734,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-10T02:57:55.504045"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.024867057800293,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504036"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.242660999298096,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504044"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 20.86322855949402,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504040"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 33.27030968666077,
      "error": null,
      "timestamp": "2026-12-10T02:57:55.504041"
    }
  },
  "drifts": {}
};
