window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-24T01:32:22.289745",
  "elapsed_seconds": 1145.4475710391998,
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
      "elapsed_seconds": 10.820395231246948,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289853"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.598460912704468,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-24T01:32:22.289859"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1100.5831050872803,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-24T01:32:22.289860"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 44.860262632369995,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289866"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1.5947797298431396,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-24T01:32:22.289862"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 19.96530771255493,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-24T01:32:22.289864"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.6803717613220215,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289849"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.528583288192749,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289863"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 20.008672952651978,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289855"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 30.886741399765015,
      "error": null,
      "timestamp": "2026-12-24T01:32:22.289857"
    }
  },
  "drifts": {}
};
