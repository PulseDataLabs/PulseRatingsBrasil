window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-17T01:38:29.510496",
  "elapsed_seconds": 2436.751524925232,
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
      "elapsed_seconds": 14.121967792510986,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510650"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.067656755447388,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-17T01:38:29.510658"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1161.888278245926,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-17T01:38:29.510664"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 56.47392249107361,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510669"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1274.8595340251923,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-17T01:38:29.510670"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.95236825942993,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-17T01:38:29.510667"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0285553932189941,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510656"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.516467571258545,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510666"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 30.711971044540405,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510660"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 45.899120569229126,
      "error": null,
      "timestamp": "2026-12-17T01:38:29.510662"
    }
  },
  "drifts": {}
};
