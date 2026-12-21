window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-21T16:17:24.077494",
  "elapsed_seconds": 2060.649113178253,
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
      "elapsed_seconds": 10.900883197784424,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077628"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.870123863220215,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-21T16:17:24.077630"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1026.0568759441376,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-21T16:17:24.077634"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.30402660369873,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077638"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1034.5899469852448,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-21T16:17:24.077639"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.170732975006104,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-21T16:17:24.077637"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4612884521484375,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077625"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 16.920798778533936,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077635"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 35.05541634559631,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077631"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 45.99785232543945,
      "error": null,
      "timestamp": "2026-12-21T16:17:24.077633"
    }
  },
  "drifts": {}
};
