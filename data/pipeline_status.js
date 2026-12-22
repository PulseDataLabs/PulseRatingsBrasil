window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-22T02:29:09.438015",
  "elapsed_seconds": 2020.9500622749329,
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
      "elapsed_seconds": 11.910988569259644,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438232"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.73249387741089,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-22T02:29:09.438241"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1020.212023973465,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-22T02:29:09.438243"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.98666524887085,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438250"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1000.7353446483612,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-22T02:29:09.438252"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 15.742565631866455,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-22T02:29:09.438248"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.290539264678955,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438225"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.131163120269775,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438245"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.022093772888184,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438236"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 30.94075632095337,
      "error": null,
      "timestamp": "2026-12-22T02:29:09.438238"
    }
  },
  "drifts": {}
};
