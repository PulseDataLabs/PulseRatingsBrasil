window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-10T09:44:21.984727",
  "elapsed_seconds": 2058.424057006836,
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
      "elapsed_seconds": 10.365490436553955,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984899"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.81020975112915,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-10T09:44:21.984914"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1022.8769562244415,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-10T09:44:21.984917"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 23.667752504348755,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984923"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1024.051129102707,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-10T09:44:21.984925"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 19.677971601486206,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-10T09:44:21.984921"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.1252861022949219,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984906"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.224116086959839,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984919"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 29.167365789413452,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984909"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 29.356621026992798,
      "error": null,
      "timestamp": "2026-12-10T09:44:21.984911"
    }
  },
  "drifts": {}
};
