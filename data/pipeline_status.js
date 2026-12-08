window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-08T18:46:48.630295",
  "elapsed_seconds": 2018.516618013382,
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
      "elapsed_seconds": 12.97871470451355,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630524"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.817855834960938,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-08T18:46:48.630540"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1049.1182880401611,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-08T18:46:48.630552"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.63014030456543,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630563"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 969.3915960788727,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-08T18:46:48.630567"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.452778339385986,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-08T18:46:48.630559"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.341376781463623,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630534"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 23.429627418518066,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630555"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 31.28082299232483,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630543"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 45.668298959732056,
      "error": null,
      "timestamp": "2026-12-08T18:46:48.630547"
    }
  },
  "drifts": {}
};
