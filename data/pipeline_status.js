window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-24T13:49:56.505241",
  "elapsed_seconds": 2216.102986574173,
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
      "elapsed_seconds": 11.643161535263062,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505394"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.8647677898407,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-24T13:49:56.505397"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1165.663672208786,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-24T13:49:56.505403"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 41.08607482910156,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505408"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1050.4356305599213,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-24T13:49:56.505410"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 27.24943232536316,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-24T13:49:56.505407"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.9653375148773193,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505389"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 18.813016176223755,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505405"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 50.89200162887573,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505399"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 62.59872364997864,
      "error": null,
      "timestamp": "2026-12-24T13:49:56.505401"
    }
  },
  "drifts": {}
};
