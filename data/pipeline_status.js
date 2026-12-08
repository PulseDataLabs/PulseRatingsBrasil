window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-08T01:34:38.225018",
  "elapsed_seconds": 2293.6846401691437,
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
      "elapsed_seconds": 15.92547345161438,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225191"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 31.396360158920288,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-08T01:34:38.225200"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1123.0756084918976,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-08T01:34:38.225206"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 40.436384439468384,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225212"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1170.6031510829926,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-08T01:34:38.225213"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 28.271955490112305,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-08T01:34:38.225208"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 4.234936952590942,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225197"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 38.335593938827515,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225210"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 42.774375915527344,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225202"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 62.997337341308594,
      "error": null,
      "timestamp": "2026-12-08T01:34:38.225204"
    }
  },
  "drifts": {}
};
