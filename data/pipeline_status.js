window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T14:46:36.036819",
  "elapsed_seconds": 2148.802131652832,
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
      "elapsed_seconds": 11.772470951080322,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036972"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.539430379867554,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2027-01-01T14:46:36.036979"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1041.0134754180908,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2027-01-01T14:46:36.036981"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.73393678665161,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036986"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1107.7841188907623,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2027-01-01T14:46:36.036988"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 26.13027834892273,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2027-01-01T14:46:36.036985"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.8210909366607666,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036966"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.275456428527832,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036983"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.507248163223267,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036975"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.3481125831604,
      "error": null,
      "timestamp": "2027-01-01T14:46:36.036977"
    }
  },
  "drifts": {}
};
