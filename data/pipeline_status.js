window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-18T13:10:29.654982",
  "elapsed_seconds": 1870.295084953308,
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
      "elapsed_seconds": 12.180427551269531,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655186"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.786686658859253,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-18T13:10:29.655189"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 975.3293006420135,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-18T13:10:29.655195"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 41.298635959625244,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655200"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 894.9628105163574,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-18T13:10:29.655202"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 26.124387979507446,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-18T13:10:29.655198"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4672901630401611,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655179"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.35550808906555,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655197"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 40.487208127975464,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655191"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 52.73584198951721,
      "error": null,
      "timestamp": "2026-12-18T13:10:29.655193"
    }
  },
  "drifts": {}
};
