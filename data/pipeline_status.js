window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-29T14:36:44.800418",
  "elapsed_seconds": 2198.4572100639343,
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
      "elapsed_seconds": 12.300115823745728,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800578"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.25361442565918,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-29T14:36:44.800581"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1111.2277064323425,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-29T14:36:44.800586"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 39.90344786643982,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800591"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1087.2252955436707,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-29T14:36:44.800592"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 24.28713893890381,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-29T14:36:44.800589"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.6880767345428467,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800574"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.375038146972656,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800588"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 49.07978129386902,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800583"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 61.43300461769104,
      "error": null,
      "timestamp": "2026-12-29T14:36:44.800584"
    }
  },
  "drifts": {}
};
