window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-11T05:03:33.549606",
  "elapsed_seconds": 2283.9821627140045,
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
      "elapsed_seconds": 11.848140478134155,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549757"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.91095280647278,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-11T05:03:33.549765"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1207.5639553070068,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-11T05:03:33.549772"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.119140625,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549778"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1076.41210603714,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-11T05:03:33.549779"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 27.8777072429657,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-11T05:03:33.549776"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.3718512058258057,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549762"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 21.70379137992859,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549774"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 51.127113819122314,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549768"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 64.41092085838318,
      "error": null,
      "timestamp": "2026-12-11T05:03:33.549770"
    }
  },
  "drifts": {}
};
