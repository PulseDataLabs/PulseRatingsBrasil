window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-03T14:32:37.167498",
  "elapsed_seconds": 1966.805738210678,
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
      "elapsed_seconds": 12.656480550765991,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167643"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.78543972969055,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-03T14:32:37.167651"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1025.4009022712708,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-03T14:32:37.167658"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.206690549850464,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167663"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 941.3972775936127,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-03T14:32:37.167665"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.58634662628174,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-03T14:32:37.167661"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4971191883087158,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167649"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 18.965844869613647,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167660"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 42.496294260025024,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167654"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 56.71691036224365,
      "error": null,
      "timestamp": "2026-12-03T14:32:37.167656"
    }
  },
  "drifts": {}
};
