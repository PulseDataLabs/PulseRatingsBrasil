window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-02T10:27:23.352209",
  "elapsed_seconds": 2296.002562522888,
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
      "elapsed_seconds": 13.690821409225464,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352353"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.92949342727661,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-02T10:27:23.352361"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1185.1977417469025,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-02T10:27:23.352368"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 36.76015520095825,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352373"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1110.800134897232,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-02T10:27:23.352375"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.199807167053223,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-02T10:27:23.352372"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.2863929271697998,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352359"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 20.07604193687439,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352370"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 16.63370990753174,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352364"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.67560648918152,
      "error": null,
      "timestamp": "2026-12-02T10:27:23.352366"
    }
  },
  "drifts": {}
};
