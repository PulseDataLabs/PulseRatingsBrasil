window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-11T10:28:20.451733",
  "elapsed_seconds": 2031.9271788597107,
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
      "elapsed_seconds": 11.85943865776062,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451861"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.600656032562256,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-11T10:28:20.451864"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1093.2399199008942,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-11T10:28:20.451872"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.408021211624146,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451876"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 938.6839535236359,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-11T10:28:20.451877"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.252561807632446,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-11T10:28:20.451874"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0731441974639893,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451867"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.284919500350952,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451873"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 60.714680671691895,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451869"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 60.836613178253174,
      "error": null,
      "timestamp": "2026-12-11T10:28:20.451870"
    }
  },
  "drifts": {}
};
