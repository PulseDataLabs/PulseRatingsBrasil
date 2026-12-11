window.PULSERATINGS_PIPELINE_STATUS = {
  "timestamp": "2026-12-10T23:58:26.387343",
  "elapsed_seconds": 2021.983826637268,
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
      "elapsed_seconds": 10.855172157287598,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387518"
    },
    "standard_and_poors_emissores": {
      "status": "error",
      "elapsed_seconds": 30.95004367828369,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_emissores.\n",
      "timestamp": "2026-12-10T23:58:26.387528"
    },
    "moodys_emissores": {
      "status": "error",
      "elapsed_seconds": 935.1138474941254,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_emissores.\n",
      "timestamp": "2026-12-10T23:58:26.387536"
    },
    "fitch_ratings": {
      "status": "success",
      "elapsed_seconds": 35.129687786102295,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387543"
    },
    "moodys_ratings": {
      "status": "error",
      "elapsed_seconds": 1086.8655605316162,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper moodys_ratings.\n",
      "timestamp": "2026-12-10T23:58:26.387545"
    },
    "standard_and_poors_ratings": {
      "status": "error",
      "elapsed_seconds": 18.672767877578735,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/run_all.py\", line 87, in run_scraper\n    scraper.run()\n    ~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 118, in run\n    raise e\n  File \"/home/runner/work/PulseRatingsBrasil/PulseRatingsBrasil/scrapers/utils/base.py\", line 45, in run\n    raise RuntimeError(msg)\nRuntimeError: Nenhum dado retornado para salvar pelo scraper standard_and_poors_ratings.\n",
      "timestamp": "2026-12-10T23:58:26.387541"
    },
    "austin_emissores": {
      "status": "success",
      "elapsed_seconds": 0.9072690010070801,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387524"
    },
    "austin_ratings": {
      "status": "success",
      "elapsed_seconds": 14.567465543746948,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387538"
    },
    "liberum_emissores": {
      "status": "success",
      "elapsed_seconds": 21.358962297439575,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387531"
    },
    "liberum_ratings": {
      "status": "success",
      "elapsed_seconds": 33.17202806472778,
      "error": null,
      "timestamp": "2026-12-10T23:58:26.387533"
    }
  },
  "drifts": {}
};
