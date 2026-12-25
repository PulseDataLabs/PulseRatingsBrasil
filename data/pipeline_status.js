window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-25T17:58:21.988715",
  "elapsed_seconds": 2189.1829583644867,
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
      "elapsed_seconds": 11.938737630844116,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988852"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.629797220230103,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-25T17:58:21.988854"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1175.9392454624176,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-25T17:58:21.988859"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 38.87478804588318,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988862"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1013.2394461631775,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-25T17:58:21.988863"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 20.23290252685547,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-25T17:58:21.988861"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4050569534301758,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988849"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.85493803024292,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988860"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 32.72955060005188,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988856"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 44.70731043815613,
      "error": null,
      "timestamp": "2026-12-25T17:58:21.988857"
    }
  },
  "drifts": {}
};
