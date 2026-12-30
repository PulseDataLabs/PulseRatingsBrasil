window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-30T14:38:28.574955",
  "elapsed_seconds": 2768.834367990494,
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
      "elapsed_seconds": 11.542622566223145,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575094"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.963101387023926,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-30T14:38:28.575100"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1462.9507751464844,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-30T14:38:28.575101"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 38.0511908531189,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575106"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1305.8810851573944,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-30T14:38:28.575108"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.357665538787842,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-30T14:38:28.575105"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5432825088500977,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575090"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.833770990371704,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575103"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 20.898343086242676,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575096"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 32.49381422996521,
      "error": null,
      "timestamp": "2026-12-30T14:38:28.575098"
    }
  },
  "drifts": {}
};
