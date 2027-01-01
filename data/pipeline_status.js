window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T18:43:57.487148",
  "elapsed_seconds": 663.98659324646,
  "status": "error",
  "summary": {
    "total": 10,
    "success": 8,
    "failed": 2,
    "drifts": 0
  },
  "scrapers": {
    "fitch_emissores": {
      "status": "success",
      "elapsed_seconds": 11.654074430465698,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487246"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.030674695968628,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2027-01-01T18:43:57.487248"
    },
    "moodys_emissores": {
      "status": "success",
      "elapsed_seconds": 384.6514747142792,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487253"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.69505023956299,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487256"
    },
    "moodys_ratings": {
      "status": "success",
      "elapsed_seconds": 267.6778094768524,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487258"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.665745496749878,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2027-01-01T18:43:57.487255"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5646302700042725,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487243"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.594565868377686,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487254"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 58.90266132354736,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487250"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 57.57725691795349,
      "error": null,
      "timestamp": "2027-01-01T18:43:57.487252"
    }
  },
  "drifts": {}
};
