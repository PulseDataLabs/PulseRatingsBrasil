window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-02T04:16:14.032380",
  "elapsed_seconds": 2192.9865670204163,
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
      "elapsed_seconds": 12.616159915924072,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032518"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.556951999664307,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-02T04:16:14.032527"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1205.6908025741577,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-02T04:16:14.032529"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 38.93972611427307,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032533"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 987.292046546936,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-02T04:16:14.032535"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.55912184715271,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-02T04:16:14.032532"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0257349014282227,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032525"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.126059293746948,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032530"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 28.338229417800903,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032521"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 28.348756074905396,
      "error": null,
      "timestamp": "2026-12-02T04:16:14.032523"
    }
  },
  "drifts": {}
};
