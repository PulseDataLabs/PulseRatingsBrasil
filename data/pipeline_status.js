window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2027-01-02T01:27:49.495135",
  "elapsed_seconds": 1122.4144940376282,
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
      "elapsed_seconds": 12.056098222732544,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495223"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.117830991744995,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2027-01-02T01:27:49.495224"
    },
    "moodys_emissores": {
      "status": "success",
      "elapsed_seconds": 506.319100856781,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495229"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 41.697418212890625,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495231"
    },
    "moodys_ratings": {
      "status": "success",
      "elapsed_seconds": 616.0925550460815,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495232"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.893815517425537,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2027-01-02T01:27:49.495230"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.7989091873168945,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495220"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.539178609848022,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495229"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 50.83667492866516,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495226"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 62.926790714263916,
      "error": null,
      "timestamp": "2027-01-02T01:27:49.495228"
    }
  },
  "drifts": {}
};
