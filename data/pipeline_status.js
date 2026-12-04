window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-04T15:22:56.790964",
  "elapsed_seconds": 2128.1151506900787,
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
      "elapsed_seconds": 11.740328311920166,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791117"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.107142686843872,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-04T15:22:56.791129"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1037.980147600174,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-04T15:22:56.791135"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.52249002456665,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791141"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1090.129031419754,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-04T15:22:56.791143"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 22.640487909317017,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-04T15:22:56.791137"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.0549681186676025,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791126"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 27.728718280792236,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791139"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 40.66644811630249,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791131"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 53.53070116043091,
      "error": null,
      "timestamp": "2026-12-04T15:22:56.791133"
    }
  },
  "drifts": {}
};
