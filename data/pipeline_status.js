window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-24T18:01:59.936951",
  "elapsed_seconds": 2179.199169397354,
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
      "elapsed_seconds": 11.701556921005249,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937083"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.918346881866455,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-24T18:01:59.937086"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 1150.5792322158813,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-24T18:01:59.937091"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 44.086477279663086,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937095"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1028.6175065040588,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-24T18:01:59.937097"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 23.378713607788086,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-24T18:01:59.937094"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 1.4081363677978516,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937079"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 13.83165693283081,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937092"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 43.88007569313049,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937087"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 55.6624550819397,
      "error": null,
      "timestamp": "2026-12-24T18:01:59.937089"
    }
  },
  "drifts": {}
};
