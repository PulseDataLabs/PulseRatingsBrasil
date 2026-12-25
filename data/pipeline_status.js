window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-25T01:27:40.011597",
  "elapsed_seconds": 1894.5021138191223,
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
      "elapsed_seconds": 11.020171880722046,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011743"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.779006242752075,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-25T01:27:40.011750"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1036.3111917972565,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-25T01:27:40.011753"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.562166929244995,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011758"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 858.1880073547363,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-25T01:27:40.011759"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 25.353348970413208,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-25T01:27:40.011756"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.7931029796600342,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011738"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.449761390686035,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011754"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 21.277199506759644,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011746"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 32.36445951461792,
      "error": null,
      "timestamp": "2026-12-25T01:27:40.011748"
    }
  },
  "drifts": {}
};
