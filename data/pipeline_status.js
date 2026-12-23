window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-23T17:43:48.081203",
  "elapsed_seconds": 1285.4557535648346,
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
      "elapsed_seconds": 14.213571786880493,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081340"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.199938774108887,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-23T17:43:48.081342"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 294.5952706336975,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-23T17:43:48.081347"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 38.538925886154175,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081350"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 990.8566937446594,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-23T17:43:48.081351"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.535239219665527,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-23T17:43:48.081349"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.1926827430725098,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081337"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.903302669525146,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081348"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 33.24945521354675,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081344"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 47.50528526306152,
      "error": null,
      "timestamp": "2026-12-23T17:43:48.081345"
    }
  },
  "drifts": {}
};
