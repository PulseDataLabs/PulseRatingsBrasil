window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-17T17:03:56.185928",
  "elapsed_seconds": 2051.110669851303,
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
      "elapsed_seconds": 18.808906078338623,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186093"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.133832216262817,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-17T17:03:56.186101"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1027.622263431549,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-17T17:03:56.186108"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 46.580491065979004,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186114"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1023.4825682640076,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-17T17:03:56.186115"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.197950839996338,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-17T17:03:56.186112"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 0.9981470108032227,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186098"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 17.683024883270264,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186110"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 44.95790481567383,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186104"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 64.94189119338989,
      "error": null,
      "timestamp": "2026-12-17T17:03:56.186105"
    }
  },
  "drifts": {}
};
