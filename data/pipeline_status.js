window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-18T00:55:51.234243",
  "elapsed_seconds": 2249.052015542984,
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
      "elapsed_seconds": 12.694274187088013,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234427"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.9278507232666,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-18T00:55:51.234431"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1171.490760564804,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-18T00:55:51.234439"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 41.51034212112427,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234447"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1077.5587258338928,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-18T00:55:51.234449"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.548611164093018,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-18T00:55:51.234444"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4675147533416748,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234420"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.885514497756958,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234442"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 43.9906108379364,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234434"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 56.73191738128662,
      "error": null,
      "timestamp": "2026-12-18T00:55:51.234436"
    }
  },
  "drifts": {}
};
