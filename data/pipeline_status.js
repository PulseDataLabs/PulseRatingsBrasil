window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-16T07:56:56.878625",
  "elapsed_seconds": 1094.3868114948273,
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
      "elapsed_seconds": 12.702932119369507,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878790"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.725958347320557,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-16T07:56:56.878792"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1.3527603149414062,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-16T07:56:56.878783"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 48.991846799850464,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878801"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1061.3829748630524,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-16T07:56:56.878803"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 19.07698082923889,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-16T07:56:56.878799"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.1322381496429443,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878787"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.9989652633667,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878798"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 30.47196340560913,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878794"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 33.00093746185303,
      "error": null,
      "timestamp": "2026-12-16T07:56:56.878796"
    }
  },
  "drifts": {}
};
