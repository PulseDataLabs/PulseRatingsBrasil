window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-31T18:29:11.176634",
  "elapsed_seconds": 1150.7595541477203,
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
      "elapsed_seconds": 11.371057510375977,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176806"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.471034049987793,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-31T18:29:11.176817"
    },
    "moodys_emissores": {
      "status": "success",
      "elapsed_seconds": 562.7848379611969,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176821"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.37830996513367,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176831"
    },
    "moodys_ratings": {
      "status": "success",
      "elapsed_seconds": 587.972083568573,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176834"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.585421800613403,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-31T18:29:11.176828"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.7809226512908936,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176798"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 17.034992218017578,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176824"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.672577619552612,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176810"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.218885898590088,
      "error": null,
      "timestamp": "2026-12-31T18:29:11.176813"
    }
  },
  "drifts": {}
};
