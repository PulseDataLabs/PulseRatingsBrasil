window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-22T18:13:28.688106",
  "elapsed_seconds": 2053.2387676239014,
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
      "elapsed_seconds": 11.317319393157959,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688256"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.69282054901123,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-22T18:13:28.688259"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 949.9242219924927,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-22T18:13:28.688265"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.740209102630615,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688270"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1103.3105821609497,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-22T18:13:28.688272"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.016080856323242,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-22T18:13:28.688269"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4148166179656982,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688252"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 15.455827713012695,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688267"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 26.711833238601685,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688261"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 38.25734090805054,
      "error": null,
      "timestamp": "2026-12-22T18:13:28.688263"
    }
  },
  "drifts": {}
};
