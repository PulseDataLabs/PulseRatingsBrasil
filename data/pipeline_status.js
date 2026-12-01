window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-01T10:46:15.116185",
  "elapsed_seconds": 2115.9978380203247,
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
      "elapsed_seconds": 12.223506450653076,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116403"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.83446717262268,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-01T10:46:15.116425"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1039.1549718379974,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-01T10:46:15.116429"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.77557706832886,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116440"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1076.8363091945648,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-01T10:46:15.116444"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.55760955810547,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-01T10:46:15.116436"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.3209314346313477,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116413"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 21.181738138198853,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116433"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 17.1249098777771,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116418"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 30.732906818389893,
      "error": null,
      "timestamp": "2026-12-01T10:46:15.116421"
    }
  },
  "drifts": {}
};
