window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-30T01:46:06.350327",
  "elapsed_seconds": 1854.1534502506256,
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
      "elapsed_seconds": 13.12476658821106,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350537"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.60623574256897,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-30T01:46:06.350540"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 968.2157998085022,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-30T01:46:06.350547"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.3846116065979,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350554"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 885.9348068237305,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-30T01:46:06.350556"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.413460731506348,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-30T01:46:06.350552"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.6792261600494385,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350531"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.227469444274902,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350549"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 34.208972454071045,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350543"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 47.380125761032104,
      "error": null,
      "timestamp": "2026-12-30T01:46:06.350545"
    }
  },
  "drifts": {}
};
