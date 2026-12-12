window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-12T04:57:43.414318",
  "elapsed_seconds": 2162.489961385727,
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
      "elapsed_seconds": 12.485411167144775,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414490"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.913344383239746,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-12T04:57:43.414499"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1140.589344739914,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-12T04:57:43.414508"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 36.07346177101135,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414515"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1021.8958530426025,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-12T04:57:43.414518"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.54282021522522,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-12T04:57:43.414513"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4598774909973145,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414496"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.371518850326538,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414511"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 49.846863746643066,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414503"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 63.84343218803406,
      "error": null,
      "timestamp": "2026-12-12T04:57:43.414505"
    }
  },
  "drifts": {}
};
