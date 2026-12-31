window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-31T14:14:46.126497",
  "elapsed_seconds": 830.6546905040741,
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
      "elapsed_seconds": 11.54643988609314,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126628"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.83341693878174,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-31T14:14:46.126635"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 790.7397933006287,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-31T14:14:46.126637"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.912232398986816,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126644"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 6.465420961380005,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-31T14:14:46.126639"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 27.45091485977173,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-31T14:14:46.126642"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.8883793354034424,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126622"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.71386742591858,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126640"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 19.792629718780518,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126631"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.40311026573181,
      "error": null,
      "timestamp": "2026-12-31T14:14:46.126632"
    }
  },
  "drifts": {}
};
