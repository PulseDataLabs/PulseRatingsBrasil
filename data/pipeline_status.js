window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-11-30T19:09:18.938716",
  "elapsed_seconds": 122.67799043655396,
  "status": "error",
  "summary": {
    "total": 10,
    "success": 8,
    "failed": 2,
    "drifts": 0
  },
  "scrapers": {
    "fitch_emissores": {
      "status": "success",
      "elapsed_seconds": 13.574079513549805,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938827"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.591120719909668,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-11-30T19:09:18.938835"
    },
    "moodys_emissores": {
      "status": "success",
      "elapsed_seconds": 51.64984083175659,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938842"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 42.66154909133911,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938847"
    },
    "moodys_ratings": {
      "status": "success",
      "elapsed_seconds": 71.02294826507568,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938848"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 31.41389274597168,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-11-30T19:09:18.938845"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.527578592300415,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938832"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 24.168025732040405,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938843"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 33.73768711090088,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938838"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 49.18391513824463,
      "error": null,
      "timestamp": "2026-11-30T19:09:18.938840"
    }
  },
  "drifts": {}
};
