window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-11T23:49:21.506441",
  "elapsed_seconds": 1989.3939189910889,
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
      "elapsed_seconds": 12.312319993972778,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506567"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.51905870437622,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-11T23:49:21.506573"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 964.0910737514496,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-11T23:49:21.506578"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.86472964286804,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506582"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1025.299043893814,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-11T23:49:21.506583"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 21.463258504867554,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-11T23:49:21.506580"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.347599983215332,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506570"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.178689241409302,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506579"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 49.55975675582886,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506575"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 63.29478740692139,
      "error": null,
      "timestamp": "2026-12-11T23:49:21.506576"
    }
  },
  "drifts": {}
};
