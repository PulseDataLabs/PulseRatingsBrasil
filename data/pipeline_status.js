window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-23T01:45:18.602464",
  "elapsed_seconds": 2329.8952338695526,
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
      "elapsed_seconds": 12.321477174758911,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602646"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.41272234916687,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-23T01:45:18.602653"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1202.4857206344604,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-23T01:45:18.602655"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 36.74949645996094,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602660"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1127.4070000648499,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-23T01:45:18.602661"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.83499550819397,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-23T01:45:18.602658"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.5382261276245117,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602619"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 12.495850801467896,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602657"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 18.774224042892456,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602649"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 31.12705683708191,
      "error": null,
      "timestamp": "2026-12-23T01:45:18.602651"
    }
  },
  "drifts": {}
};
