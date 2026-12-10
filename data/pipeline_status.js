window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-09T21:34:28.606957",
  "elapsed_seconds": 2267.5281932353973,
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
      "elapsed_seconds": 11.095781564712524,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607088"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.104196548461914,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-09T21:34:28.607094"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1151.4718461036682,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-09T21:34:28.607099"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 26.25674796104431,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607103"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1116.0526378154755,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-09T21:34:28.607105"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.481358766555786,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-09T21:34:28.607102"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.1017413139343262,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607091"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 17.071778297424316,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607101"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 20.195706129074097,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607096"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 32.44487690925598,
      "error": null,
      "timestamp": "2026-12-09T21:34:28.607097"
    }
  },
  "drifts": {}
};
