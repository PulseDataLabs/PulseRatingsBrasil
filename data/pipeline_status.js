window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-07T20:13:09.105728",
  "elapsed_seconds": 2189.4365932941437,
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
      "elapsed_seconds": 13.343018054962158,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105880"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.92655038833618,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-07T20:13:09.105890"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 999.6137239933014,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-07T20:13:09.105897"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 45.23169231414795,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105904"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1189.814814567566,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-07T20:13:09.105906"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 27.993088722229004,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-07T20:13:09.105902"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.3096685409545898,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105887"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 17.165002822875977,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105900"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 44.58042645454407,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105892"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 59.30006670951843,
      "error": null,
      "timestamp": "2026-12-07T20:13:09.105895"
    }
  },
  "drifts": {}
};
