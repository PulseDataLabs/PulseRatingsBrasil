window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-19T00:47:43.475316",
  "elapsed_seconds": 2125.595978498459,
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
      "elapsed_seconds": 11.444999694824219,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475453"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.677407264709473,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-19T00:47:43.475455"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1153.0902302265167,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-19T00:47:43.475461"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.943456172943115,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475465"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 972.5026998519897,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-19T00:47:43.475466"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 19.423068523406982,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-19T00:47:43.475464"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 2.196146249771118,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475448"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.662568092346191,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475462"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 21.64952826499939,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475457"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 33.281386613845825,
      "error": null,
      "timestamp": "2026-12-19T00:47:43.475459"
    }
  },
  "drifts": {}
};
