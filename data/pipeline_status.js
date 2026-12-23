window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-23T13:55:46.703891",
  "elapsed_seconds": 1977.9454510211945,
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
      "elapsed_seconds": 12.594438076019287,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704091"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.836300373077393,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-23T13:55:46.704095"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1006.5360405445099,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-23T13:55:46.704103"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 43.371713638305664,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704112"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 971.4058063030243,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-23T13:55:46.704115"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 27.905179977416992,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-23T13:55:46.704109"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5771682262420654,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704084"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 16.49312734603882,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704106"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 35.730252265930176,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704098"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 48.46380066871643,
      "error": null,
      "timestamp": "2026-12-23T13:55:46.704100"
    }
  },
  "drifts": {}
};
