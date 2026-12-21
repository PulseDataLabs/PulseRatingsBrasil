window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-21T19:50:53.718529",
  "elapsed_seconds": 1842.1228773593903,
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
      "elapsed_seconds": 10.885374784469604,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718745"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.776825666427612,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-21T19:50:53.718750"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 890.29785323143,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-21T19:50:53.718761"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.83775806427002,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718771"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 951.8220405578613,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-21T19:50:53.718774"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.640601634979248,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-21T19:50:53.718768"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.6463665962219238,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718736"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.050556898117065,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718765"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 32.21728301048279,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718754"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 43.16832947731018,
      "error": null,
      "timestamp": "2026-12-21T19:50:53.718757"
    }
  },
  "drifts": {}
};
