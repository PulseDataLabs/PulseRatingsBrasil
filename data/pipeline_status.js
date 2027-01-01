window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T01:59:46.187474",
  "elapsed_seconds": 986.1602909564972,
  "status": "error",
  "summary": {
    "total": 10,
    "success": 7,
    "failed": 3,
    "drifts": 0
  },
  "scrapers": {
    "fitch_emissores": {
      "status": "success",
      "elapsed_seconds": 11.459739685058594,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187570"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.7943754196167,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2027-01-01T01:59:46.187576"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 206.71729850769043,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2027-01-01T01:59:46.187578"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.053128242492676,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187581"
    },
    "moodys_ratings": {
      "status": "success",
      "elapsed_seconds": 767.9797940254211,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187582"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.81777310371399,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2027-01-01T01:59:46.187580"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.483382225036621,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187567"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.318831205368042,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187579"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 28.519385814666748,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187572"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 27.240381956100464,
      "error": null,
      "timestamp": "2027-01-01T01:59:46.187574"
    }
  },
  "drifts": {}
};
