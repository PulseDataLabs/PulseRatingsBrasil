window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-04T19:51:11.975694",
  "elapsed_seconds": 2043.4584727287292,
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
      "elapsed_seconds": 11.539558172225952,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975874"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.144278287887573,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-04T19:51:11.975884"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1008.0944640636444,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-04T19:51:11.975893"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.33738327026367,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975898"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1035.357664346695,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-04T19:51:11.975903"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.562196016311646,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-04T19:51:11.975895"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 5.991236448287964,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975880"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 71.12175250053406,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975900"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 29.108333826065063,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975887"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 46.65594458580017,
      "error": null,
      "timestamp": "2026-12-04T19:51:11.975890"
    }
  },
  "drifts": {}
};
