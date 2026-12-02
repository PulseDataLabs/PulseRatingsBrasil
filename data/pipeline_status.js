window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-02T16:50:44.391837",
  "elapsed_seconds": 1981.956022977829,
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
      "elapsed_seconds": 16.058475732803345,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391976"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.90522074699402,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-02T16:50:44.391980"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 985.9254908561707,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-02T16:50:44.391985"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.42450475692749,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391988"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 996.0242073535919,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-02T16:50:44.391990"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.207777976989746,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-02T16:50:44.391987"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4805500507354736,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391979"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 17.679120540618896,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391986"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 26.765743732452393,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391982"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 44.34435200691223,
      "error": null,
      "timestamp": "2026-12-02T16:50:44.391983"
    }
  },
  "drifts": {}
};
