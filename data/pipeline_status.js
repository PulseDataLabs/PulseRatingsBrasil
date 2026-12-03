window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-03T08:36:25.452204",
  "elapsed_seconds": 1959.6716406345367,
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
      "elapsed_seconds": 11.911581754684448,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452350"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.256624937057495,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-03T08:36:25.452359"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 862.2063081264496,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-03T08:36:25.452366"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.35231113433838,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452371"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1097.4585046768188,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-03T08:36:25.452373"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.619662046432495,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-03T08:36:25.452369"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4156601428985596,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452356"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 19.38733696937561,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452367"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 49.640775203704834,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452361"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 63.03026556968689,
      "error": null,
      "timestamp": "2026-12-03T08:36:25.452363"
    }
  },
  "drifts": {}
};
