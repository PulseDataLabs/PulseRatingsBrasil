window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-26T01:27:37.916718",
  "elapsed_seconds": 2010.9730248451233,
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
      "elapsed_seconds": 11.081928014755249,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916880"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.608498096466064,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-26T01:27:37.916886"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 944.0001068115234,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-26T01:27:37.916888"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 37.670616149902344,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916893"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1066.969631433487,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-26T01:27:37.916894"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.65863060951233,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-26T01:27:37.916891"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.6063477993011475,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916877"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.408581972122192,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916890"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 20.72523260116577,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916882"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.92682909965515,
      "error": null,
      "timestamp": "2026-12-26T01:27:37.916885"
    }
  },
  "drifts": {}
};
