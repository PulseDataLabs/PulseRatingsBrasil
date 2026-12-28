window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-28T17:10:48.351342",
  "elapsed_seconds": 1117.3961403369904,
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
      "elapsed_seconds": 11.038605213165283,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351499"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.755250453948975,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-28T17:10:48.351501"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1.7185852527618408,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-28T17:10:48.351491"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 38.09607529640198,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351510"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1076.5290513038635,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-28T17:10:48.351512"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.768502950668335,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-28T17:10:48.351509"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.936293125152588,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351496"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 16.772278547286987,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351507"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 38.86381220817566,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351503"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 40.864479780197144,
      "error": null,
      "timestamp": "2026-12-28T17:10:48.351505"
    }
  },
  "drifts": {}
};
