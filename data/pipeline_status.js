window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-31T02:08:38.841705",
  "elapsed_seconds": 2552.490087747574,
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
      "elapsed_seconds": 12.648837566375732,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841881"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.815491437911987,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-31T02:08:38.841884"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1281.3420832157135,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-31T02:08:38.841892"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 42.58639883995056,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841899"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1271.1434481143951,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-31T02:08:38.841901"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.86600351333618,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-31T02:08:38.841897"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.2381150722503662,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841874"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.343749523162842,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841895"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 40.30615425109863,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841887"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 53.00983238220215,
      "error": null,
      "timestamp": "2026-12-31T02:08:38.841890"
    }
  },
  "drifts": {}
};
