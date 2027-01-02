// ═══════════════════════════════════════════════════════════════
// Sport Data — CLA (Corto Lahaye) — Source de vérité unique
// Régénéré : 2026-06-17 (course+renfo ajoutés) — Schéma v1.0
// ═══════════════════════════════════════════════════════════════

window.SPORT_DATA = {
  "schema_version": "1.0",
  "last_updated": "2027-01-02T11:52:19.000Z",
  "athlete": {
    "name": "CLA",
    "full_name": "Corto Lahaye",
    "age": 29,
    "height_cm": 180,
    "weight_kg": 72,
    "weight_target_kg": 72,
    "ftp_ref_w": 262,
    "ftp_note": "FTP testé Zwift — 16 juin 2026 (3,64 W/kg)",
    "ftp_last_test": "2026-06-16",
    "hr_max_observed": 194,
    "hr_rest_bpm": 52,
    "hrv_baseline_ms": null,
    "vo2max_garmin": null,
    "diet": "omnivore",
    "sports": [
      "bike",
      "run",
      "strength"
    ],
    "constraints": [
      "fasciite_plantaire_gauche",
      "cadence_min_88_rpm_velo"
    ],
    "devices": {
      "bike": "Cube Agree Pro + Wahoo ELEMNT (capteur puissance)",
      "run_watch": "Garmin Forerunner",
      "strava_sync": "Wahoo → Strava + Garmin → Strava"
    },
    "hr_threshold_bpm": 190
  },
  "zones": {
    "bike": {
      "power_basis_ftp_w": 262,
      "power_note": "Zones Coggan 7Z — FTP 262W testé Zwift 16/06/2026",
      "power": {
        "Z1": [
          0,
          144
        ],
        "Z2": [
          145,
          196
        ],
        "Z3": [
          197,
          236
        ],
        "Z4": [
          237,
          275
        ],
        "Z5": [
          276,
          314
        ],
        "Z6": [
          315,
          393
        ],
        "Z7": [
          394,
          999
        ]
      },
      "hr": {
        "Z1": [
          0,
          135
        ],
        "Z2": [
          135,
          155
        ],
        "Z3": [
          155,
          175
        ],
        "Z4": [
          175,
          185
        ],
        "Z5": [
          185,
          194
        ]
      },
      "sweet_spot": [
        231,
        244
      ]
    },
    "run": {
      "hr": {
        "Z1": [
          0,
          151
        ],
        "Z2": [
          152,
          169
        ],
        "Z3": [
          170,
          181
        ],
        "Z4": [
          182,
          190
        ],
        "Z5": [
          191,
          211
        ]
      },
      "pace_per_km": {
        "note": "Zones basées sur perf réelles : 5km 17:41, 10km 37:40, semi 1h23",
        "Z1": [
          330,
          999
        ],
        "Z2": [
          285,
          330
        ],
        "Z3": [
          255,
          285
        ],
        "Z4": [
          225,
          255
        ],
        "Z5": [
          0,
          225
        ]
      }
    }
  },
  "races": [
    {
      "id": "bcf-clm-2026",
      "date": "2026-06-13",
      "name": "BCF CLM en équipe ~50 km",
      "priority": "A",
      "status": "done",
      "notes": "Effort continu Z3-Z4 ~1h10. Sortie vélo principale 2026."
    }
  ],
  "phases": [
    {
      "name": "Max Vélo post-CLM",
      "start_date": "2026-06-14",
      "end_date": "2026-06-26",
      "focus": "Capitaliser sur la forme post-CLM. Volume + qualité vélo. 1 renfo/semaine.",
      "key_constraints": [
        "Pas de running jusqu'au 26 juin",
        "1 renfo/semaine"
      ]
    },
    {
      "name": "Ardèche — Running uniquement",
      "start_date": "2026-06-27",
      "end_date": "2026-07-27",
      "focus": "Chantier + trail. Running 3×/sem max. Pas de vélo.",
      "key_constraints": [
        "Hydratation++",
        "Pas de renfo en semaine",
        "Courir tôt le matin si chaud"
      ]
    },
    {
      "name": "Reprise structurée (corrigée) — vélo dominant + fasciite",
      "start_date": "2026-07-27",
      "end_date": "2026-09-07",
      "focus": "Semaine du 27/07 non realisee (adherence protocole = 0, fasciite inchangee). Redemarrage effectif le 04/08 (Jour 1 = 1ere sortie velo 1h faite). Plan recalcule sur 5 semaines au lieu de 6 (depart Indonesie fixe au 08/09). Mariage le 05/09 : repos complet 05 et 06/09. Velo dominant, course conditionnee a la douleur, retest FTP le 24/08.",
      "key_constraints": [
        "Protocole fasciite matin+soir tous les jours, sans exception, y compris jour du mariage",
        "J1 = 04/08 (velo 1h fait). Test course J11 = 14/08 (run/walk) si douleur reveil <3/10",
        "Point de decision douleur le 24/08 (J21) : si >=4/10 persistant -> consulter avant le 08/09",
        "Retest FTP le 24/08 pour recalibrer les zones velo",
        "Repos complet 05/09 (mariage) et 06/09",
        "Depart Indonesie le 08/09"
      ]
    },
    {
      "name": "Pause Indonésie",
      "start_date": "2026-09-08",
      "end_date": "2026-09-30",
      "focus": "Running 3×/sem 30-35 min Z1/Z2 tôt le matin. Renfo corps entier 2×/sem.",
      "key_constraints": [
        "Courir avant 7h",
        "FC naturellement +5-8 bpm chaleur"
      ]
    }
  ],
  "sessions": [
    {
      "id": "2025-12-07-run-easy-i157774119",
      "date": "2025-12-07",
      "week_id": "2025-W49",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157774119",
      "intervals_url": "https://intervals.icu/activities/i157774119",
      "planned": null,
      "executed": {
        "duration_min": 77,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 146,
        "hr_max": 164,
        "tss": 64,
        "distance_m": 14127,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2025-12-09-bike-endurance-i157774040",
      "date": "2025-12-09",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157774040",
      "intervals_url": "https://intervals.icu/activities/i157774040",
      "planned": null,
      "executed": {
        "duration_min": 14,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 120,
        "hr_max": 149,
        "tss": 6,
        "distance_m": 3825,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2025-12-09-bike-endurance-i157774047",
      "date": "2025-12-09",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157774047",
      "intervals_url": "https://intervals.icu/activities/i157774047",
      "planned": null,
      "executed": {
        "duration_min": 24,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 128,
        "hr_max": 166,
        "tss": 14,
        "distance_m": 9544,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-09-run-easy-i157774067",
      "date": "2025-12-09",
      "week_id": "2025-W50",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S3.01",
      "intervals_id": "i157774067",
      "intervals_url": "https://intervals.icu/activities/i157774067",
      "planned": null,
      "executed": {
        "duration_min": 53,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 162,
        "hr_max": 190,
        "tss": 67,
        "distance_m": 11233,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S3.01"
    },
    {
      "id": "2025-12-10-bike-endurance-i157774019",
      "date": "2025-12-10",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157774019",
      "intervals_url": "https://intervals.icu/activities/i157774019",
      "planned": null,
      "executed": {
        "duration_min": 30,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 120,
        "hr_max": 154,
        "tss": 13,
        "distance_m": 10483,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2025-12-10-bike-endurance-i157774033",
      "date": "2025-12-10",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157774033",
      "intervals_url": "https://intervals.icu/activities/i157774033",
      "planned": null,
      "executed": {
        "duration_min": 10,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 116,
        "hr_max": 135,
        "tss": 4,
        "distance_m": 4166,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-11-bike-endurance-i157773976",
      "date": "2025-12-11",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157773976",
      "intervals_url": "https://intervals.icu/activities/i157773976",
      "planned": null,
      "executed": {
        "duration_min": 18,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 121,
        "hr_max": 140,
        "tss": 8,
        "distance_m": 5471,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2025-12-11-bike-endurance-i157773984",
      "date": "2025-12-11",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157773984",
      "intervals_url": "https://intervals.icu/activities/i157773984",
      "planned": null,
      "executed": {
        "duration_min": 11,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 120,
        "hr_max": 151,
        "tss": 5,
        "distance_m": 4020,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-11-run-easy-i157774013",
      "date": "2025-12-11",
      "week_id": "2025-W50",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S3.02",
      "intervals_id": "i157774013",
      "intervals_url": "https://intervals.icu/activities/i157774013",
      "planned": null,
      "executed": {
        "duration_min": 70,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 163,
        "hr_max": 194,
        "tss": 96,
        "distance_m": 15109,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S3.02"
    },
    {
      "id": "2025-12-12-bike-endurance-i157773952",
      "date": "2025-12-12",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Cyclisme",
      "intervals_id": "i157773952",
      "intervals_url": "https://intervals.icu/activities/i157773952",
      "planned": null,
      "executed": {
        "duration_min": 13,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 120,
        "hr_max": 175,
        "tss": 6,
        "distance_m": 3762,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Cyclisme"
    },
    {
      "id": "2025-12-12-bike-endurance-i157773957",
      "date": "2025-12-12",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157773957",
      "intervals_url": "https://intervals.icu/activities/i157773957",
      "planned": null,
      "executed": {
        "duration_min": 10,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 105,
        "hr_max": 129,
        "tss": 3,
        "distance_m": 3972,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-14-run-easy-i157773935",
      "date": "2025-12-14",
      "week_id": "2025-W50",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S3.03",
      "intervals_id": "i157773935",
      "intervals_url": "https://intervals.icu/activities/i157773935",
      "planned": null,
      "executed": {
        "duration_min": 75,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 144,
        "hr_max": 163,
        "tss": 59,
        "distance_m": 14002,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S3.03"
    },
    {
      "id": "2025-12-14-bike-endurance-i157773945",
      "date": "2025-12-14",
      "week_id": "2025-W50",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157773945",
      "intervals_url": "https://intervals.icu/activities/i157773945",
      "planned": null,
      "executed": {
        "duration_min": 59,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 132,
        "hr_max": 157,
        "tss": 34,
        "distance_m": 24840,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-15-bike-endurance-i157773867",
      "date": "2025-12-15",
      "week_id": "2025-W51",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Cyclisme",
      "intervals_id": "i157773867",
      "intervals_url": "https://intervals.icu/activities/i157773867",
      "planned": null,
      "executed": {
        "duration_min": 12,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 128,
        "hr_max": 157,
        "tss": 7,
        "distance_m": 3905,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Cyclisme"
    },
    {
      "id": "2025-12-15-bike-endurance-i157773917",
      "date": "2025-12-15",
      "week_id": "2025-W51",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157773917",
      "intervals_url": "https://intervals.icu/activities/i157773917",
      "planned": null,
      "executed": {
        "duration_min": 10,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 114,
        "hr_max": 132,
        "tss": 3,
        "distance_m": 4076,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2025-12-16-run-easy-i157773858",
      "date": "2025-12-16",
      "week_id": "2025-W51",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S4.01",
      "intervals_id": "i157773858",
      "intervals_url": "https://intervals.icu/activities/i157773858",
      "planned": null,
      "executed": {
        "duration_min": 46,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 147,
        "hr_max": 161,
        "tss": 39,
        "distance_m": 8611,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S4.01"
    },
    {
      "id": "2025-12-18-run-easy-i157773848",
      "date": "2025-12-18",
      "week_id": "2025-W51",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S4.02",
      "intervals_id": "i157773848",
      "intervals_url": "https://intervals.icu/activities/i157773848",
      "planned": null,
      "executed": {
        "duration_min": 68,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 161,
        "hr_max": 193,
        "tss": 83,
        "distance_m": 14797,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S4.02"
    },
    {
      "id": "2025-12-22-run-easy-i157773796",
      "date": "2025-12-22",
      "week_id": "2025-W52",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S4.03",
      "intervals_id": "i157773796",
      "intervals_url": "https://intervals.icu/activities/i157773796",
      "planned": null,
      "executed": {
        "duration_min": 63,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 153,
        "hr_max": 175,
        "tss": 63,
        "distance_m": 11405,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S4.03"
    },
    {
      "id": "2025-12-24-run-easy-i157773781",
      "date": "2025-12-24",
      "week_id": "2025-W52",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S5.01",
      "intervals_id": "i157773781",
      "intervals_url": "https://intervals.icu/activities/i157773781",
      "planned": null,
      "executed": {
        "duration_min": 62,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 163,
        "hr_max": 194,
        "tss": 81,
        "distance_m": 13225,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S5.01"
    },
    {
      "id": "2025-12-26-run-easy-i157773775",
      "date": "2025-12-26",
      "week_id": "2025-W52",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S5.02",
      "intervals_id": "i157773775",
      "intervals_url": "https://intervals.icu/activities/i157773775",
      "planned": null,
      "executed": {
        "duration_min": 72,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 158,
        "hr_max": 194,
        "tss": 104,
        "distance_m": 15641,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S5.02"
    },
    {
      "id": "2025-12-28-run-easy-i157773764",
      "date": "2025-12-28",
      "week_id": "2025-W52",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S5.03",
      "intervals_id": "i157773764",
      "intervals_url": "https://intervals.icu/activities/i157773764",
      "planned": null,
      "executed": {
        "duration_min": 90,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 149,
        "hr_max": 168,
        "tss": 81,
        "distance_m": 16038,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S5.03"
    },
    {
      "id": "2025-12-30-run-easy-i157773739",
      "date": "2025-12-30",
      "week_id": "2026-W01",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S6.01",
      "intervals_id": "i157773739",
      "intervals_url": "https://intervals.icu/activities/i157773739",
      "planned": null,
      "executed": {
        "duration_min": 58,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 162,
        "hr_max": 192,
        "tss": 73,
        "distance_m": 12513,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S6.01"
    },
    {
      "id": "2026-01-02-run-easy-i157773718",
      "date": "2026-01-02",
      "week_id": "2026-W01",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S6.02",
      "intervals_id": "i157773718",
      "intervals_url": "https://intervals.icu/activities/i157773718",
      "planned": null,
      "executed": {
        "duration_min": 77,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 163,
        "hr_max": 194,
        "tss": 104,
        "distance_m": 16008,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S6.02"
    },
    {
      "id": "2026-01-05-run-easy-i157773702",
      "date": "2026-01-05",
      "week_id": "2026-W02",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157773702",
      "intervals_url": "https://intervals.icu/activities/i157773702",
      "planned": null,
      "executed": {
        "duration_min": 69,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 149,
        "hr_max": 164,
        "tss": 61,
        "distance_m": 13239,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-01-07-run-easy-i157773683",
      "date": "2026-01-07",
      "week_id": "2026-W02",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S7.01",
      "intervals_id": "i157773683",
      "intervals_url": "https://intervals.icu/activities/i157773683",
      "planned": null,
      "executed": {
        "duration_min": 58,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 163,
        "hr_max": 193,
        "tss": 73,
        "distance_m": 12321,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S7.01"
    },
    {
      "id": "2026-01-11-run-easy-i157773563",
      "date": "2026-01-11",
      "week_id": "2026-W02",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S7.02",
      "intervals_id": "i157773563",
      "intervals_url": "https://intervals.icu/activities/i157773563",
      "planned": null,
      "executed": {
        "duration_min": 63,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 166,
        "hr_max": 194,
        "tss": 88,
        "distance_m": 13526,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S7.02"
    },
    {
      "id": "2026-01-13-run-easy-i157773519",
      "date": "2026-01-13",
      "week_id": "2026-W03",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157773519",
      "intervals_url": "https://intervals.icu/activities/i157773519",
      "planned": null,
      "executed": {
        "duration_min": 61,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 148,
        "hr_max": 164,
        "tss": 53,
        "distance_m": 11508,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-01-15-run-easy-i157773476",
      "date": "2026-01-15",
      "week_id": "2026-W03",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S8.01",
      "intervals_id": "i157773476",
      "intervals_url": "https://intervals.icu/activities/i157773476",
      "planned": null,
      "executed": {
        "duration_min": 44,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 156,
        "hr_max": 186,
        "tss": 48,
        "distance_m": 8918,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S8.01"
    },
    {
      "id": "2026-01-16-bike-endurance-i157773453",
      "date": "2026-01-16",
      "week_id": "2026-W03",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Cyclisme",
      "intervals_id": "i157773453",
      "intervals_url": "https://intervals.icu/activities/i157773453",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 122,
        "hr_max": 141,
        "tss": 11,
        "distance_m": 7821,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Cyclisme"
    },
    {
      "id": "2026-01-18-run-easy-i157773217",
      "date": "2026-01-18",
      "week_id": "2026-W03",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Course à pied",
      "intervals_id": "i157773217",
      "intervals_url": "https://intervals.icu/activities/i157773217",
      "planned": null,
      "executed": {
        "duration_min": 53,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 169,
        "hr_max": 193,
        "tss": 82,
        "distance_m": 12144,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Course à pied"
    },
    {
      "id": "2026-01-18-run-easy-i157773225",
      "date": "2026-01-18",
      "week_id": "2026-W03",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Course à pied",
      "intervals_id": "i157773225",
      "intervals_url": "https://intervals.icu/activities/i157773225",
      "planned": null,
      "executed": {
        "duration_min": 26,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 153,
        "hr_max": 176,
        "tss": 27,
        "distance_m": 5035,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Course à pied"
    },
    {
      "id": "2026-01-19-bike-endurance-i157773206",
      "date": "2026-01-19",
      "week_id": "2026-W04",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157773206",
      "intervals_url": "https://intervals.icu/activities/i157773206",
      "planned": null,
      "executed": {
        "duration_min": 27,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 118,
        "hr_max": 135,
        "tss": 10,
        "distance_m": 10529,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-01-21-bike-endurance-i157773153",
      "date": "2026-01-21",
      "week_id": "2026-W04",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157773153",
      "intervals_url": "https://intervals.icu/activities/i157773153",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 110,
        "hr_max": 144,
        "tss": 7,
        "distance_m": 6748,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-01-22-run-easy-i157773146",
      "date": "2026-01-22",
      "week_id": "2026-W04",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157773146",
      "intervals_url": "https://intervals.icu/activities/i157773146",
      "planned": null,
      "executed": {
        "duration_min": 57,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 144,
        "hr_max": 162,
        "tss": 45,
        "distance_m": 11051,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-01-23-run-easy-i157773131",
      "date": "2026-01-23",
      "week_id": "2026-W04",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157773131",
      "intervals_url": "https://intervals.icu/activities/i157773131",
      "planned": null,
      "executed": {
        "duration_min": 50,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 144,
        "hr_max": 156,
        "tss": 39,
        "distance_m": 9356,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-01-25-strength-autre-i157773107",
      "date": "2026-01-25",
      "week_id": "2026-W04",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157773107",
      "intervals_url": "https://intervals.icu/activities/i157773107",
      "planned": null,
      "executed": {
        "duration_min": 94,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 95,
        "hr_max": 127,
        "tss": 17,
        "distance_m": 44394,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-01-26-strength-autre-i157772995",
      "date": "2026-01-26",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772995",
      "intervals_url": "https://intervals.icu/activities/i157772995",
      "planned": null,
      "executed": {
        "duration_min": 98,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 99,
        "hr_max": 136,
        "tss": 21,
        "distance_m": 50798,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-01-27-strength-autre-i157772982",
      "date": "2026-01-27",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772982",
      "intervals_url": "https://intervals.icu/activities/i157772982",
      "planned": null,
      "executed": {
        "duration_min": 31,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 101,
        "hr_max": 119,
        "tss": 7,
        "distance_m": 19438,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-01-28-strength-autre-i157772967",
      "date": "2026-01-28",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Snowboard",
      "intervals_id": "i157772967",
      "intervals_url": "https://intervals.icu/activities/i157772967",
      "planned": null,
      "executed": {
        "duration_min": 12,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 102,
        "hr_max": 116,
        "tss": 3,
        "distance_m": 6956,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Snowboard"
    },
    {
      "id": "2026-01-28-strength-autre-i157772975",
      "date": "2026-01-28",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772975",
      "intervals_url": "https://intervals.icu/activities/i157772975",
      "planned": null,
      "executed": {
        "duration_min": 92,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 100,
        "hr_max": 126,
        "tss": 20,
        "distance_m": 25812,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-01-29-strength-autre-i157772966",
      "date": "2026-01-29",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772966",
      "intervals_url": "https://intervals.icu/activities/i157772966",
      "planned": null,
      "executed": {
        "duration_min": 78,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 95,
        "hr_max": 122,
        "tss": 14,
        "distance_m": 42493,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-01-30-strength-autre-i157772941",
      "date": "2026-01-30",
      "week_id": "2026-W05",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772941",
      "intervals_url": "https://intervals.icu/activities/i157772941",
      "planned": null,
      "executed": {
        "duration_min": 110,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 107,
        "hr_max": 155,
        "tss": 31,
        "distance_m": 51289,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-02-01-run-easy-i157772925",
      "date": "2026-02-01",
      "week_id": "2026-W05",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772925",
      "intervals_url": "https://intervals.icu/activities/i157772925",
      "planned": null,
      "executed": {
        "duration_min": 89,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 168,
        "hr_max": 188,
        "tss": 125,
        "distance_m": 17015,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-02-03-run-easy-i157772914",
      "date": "2026-02-03",
      "week_id": "2026-W06",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772914",
      "intervals_url": "https://intervals.icu/activities/i157772914",
      "planned": null,
      "executed": {
        "duration_min": 61,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 152,
        "hr_max": 168,
        "tss": 58,
        "distance_m": 12170,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-02-06-run-trail-i157772888",
      "date": "2026-02-06",
      "week_id": "2026-W06",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Trail",
      "intervals_id": "i157772888",
      "intervals_url": "https://intervals.icu/activities/i157772888",
      "planned": null,
      "executed": {
        "duration_min": 101,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 100,
        "hr_max": 135,
        "tss": 22,
        "distance_m": 8308,
        "cadence": 53,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Trail"
    },
    {
      "id": "2026-02-07-run-trail-i157772800",
      "date": "2026-02-07",
      "week_id": "2026-W06",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Trail",
      "intervals_id": "i157772800",
      "intervals_url": "https://intervals.icu/activities/i157772800",
      "planned": null,
      "executed": {
        "duration_min": 95,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 153,
        "hr_max": 193,
        "tss": 105,
        "distance_m": 14991,
        "cadence": 75,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Trail"
    },
    {
      "id": "2026-02-08-run-trail-i157772782",
      "date": "2026-02-08",
      "week_id": "2026-W06",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Trail",
      "intervals_id": "i157772782",
      "intervals_url": "https://intervals.icu/activities/i157772782",
      "planned": null,
      "executed": {
        "duration_min": 88,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 165,
        "hr_max": 194,
        "tss": 125,
        "distance_m": 14700,
        "cadence": 79,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Trail"
    },
    {
      "id": "2026-02-09-run-trail-i157772773",
      "date": "2026-02-09",
      "week_id": "2026-W07",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Trail",
      "intervals_id": "i157772773",
      "intervals_url": "https://intervals.icu/activities/i157772773",
      "planned": null,
      "executed": {
        "duration_min": 203,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 113,
        "hr_max": 154,
        "tss": 70,
        "distance_m": 14718,
        "cadence": 53,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Trail"
    },
    {
      "id": "2026-02-10-run-trail-i157772757",
      "date": "2026-02-10",
      "week_id": "2026-W07",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Trail",
      "intervals_id": "i157772757",
      "intervals_url": "https://intervals.icu/activities/i157772757",
      "planned": null,
      "executed": {
        "duration_min": 98,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 162,
        "hr_max": 185,
        "tss": 126,
        "distance_m": 18053,
        "cadence": 79,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Trail"
    },
    {
      "id": "2026-02-13-strength-autre-i157772732",
      "date": "2026-02-13",
      "week_id": "2026-W07",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Snowboard",
      "intervals_id": "i157772732",
      "intervals_url": "https://intervals.icu/activities/i157772732",
      "planned": null,
      "executed": {
        "duration_min": 97,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 94,
        "hr_max": 130,
        "tss": 16,
        "distance_m": 36249,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Snowboard"
    },
    {
      "id": "2026-02-14-strength-autre-i157772700",
      "date": "2026-02-14",
      "week_id": "2026-W07",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772700",
      "intervals_url": "https://intervals.icu/activities/i157772700",
      "planned": null,
      "executed": {
        "duration_min": 121,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 103,
        "hr_max": 138,
        "tss": 29,
        "distance_m": 36884,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-02-15-strength-autre-i157772689",
      "date": "2026-02-15",
      "week_id": "2026-W07",
      "sport": "strength",
      "type": "autre",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Snowboard",
      "intervals_id": "i157772689",
      "intervals_url": "https://intervals.icu/activities/i157772689",
      "planned": null,
      "executed": {
        "duration_min": 111,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 106,
        "hr_max": 166,
        "tss": 31,
        "distance_m": 37320,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Snowboard"
    },
    {
      "id": "2026-02-20-run-easy-i157772684",
      "date": "2026-02-20",
      "week_id": "2026-W08",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772684",
      "intervals_url": "https://intervals.icu/activities/i157772684",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 158,
        "hr_max": 181,
        "tss": 66,
        "distance_m": 12016,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-02-21-run-trail-i157772629",
      "date": "2026-02-21",
      "week_id": "2026-W08",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Trail",
      "intervals_id": "i157772629",
      "intervals_url": "https://intervals.icu/activities/i157772629",
      "planned": null,
      "executed": {
        "duration_min": 410,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 170,
        "hr_max": 194,
        "tss": 611,
        "distance_m": 51317,
        "cadence": 68,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Trail"
    },
    {
      "id": "2026-02-28-bike-endurance-i157772539",
      "date": "2026-02-28",
      "week_id": "2026-W09",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157772539",
      "intervals_url": "https://intervals.icu/activities/i157772539",
      "planned": null,
      "executed": {
        "duration_min": 231,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 152,
        "hr_max": 186,
        "tss": 248,
        "distance_m": 100988,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-01-bike-endurance-i157772526",
      "date": "2026-03-01",
      "week_id": "2026-W09",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Cyclisme",
      "intervals_id": "i157772526",
      "intervals_url": "https://intervals.icu/activities/i157772526",
      "planned": null,
      "executed": {
        "duration_min": 74,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 113,
        "hr_max": 148,
        "tss": 26,
        "distance_m": 22987,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Cyclisme"
    },
    {
      "id": "2026-03-02-bike-endurance-i157772520",
      "date": "2026-03-02",
      "week_id": "2026-W10",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157772520",
      "intervals_url": "https://intervals.icu/activities/i157772520",
      "planned": null,
      "executed": {
        "duration_min": 25,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 117,
        "hr_max": 155,
        "tss": 10,
        "distance_m": 8326,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-03-run-easy-i157772502",
      "date": "2026-03-03",
      "week_id": "2026-W10",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772502",
      "intervals_url": "https://intervals.icu/activities/i157772502",
      "planned": null,
      "executed": {
        "duration_min": 56,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 150,
        "hr_max": 169,
        "tss": 52,
        "distance_m": 11426,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-03-05-run-easy-i157772145",
      "date": "2026-03-05",
      "week_id": "2026-W10",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772145",
      "intervals_url": "https://intervals.icu/activities/i157772145",
      "planned": null,
      "executed": {
        "duration_min": 58,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 153,
        "hr_max": 167,
        "tss": 58,
        "distance_m": 12011,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-03-07-run-easy-i157772086",
      "date": "2026-03-07",
      "week_id": "2026-W10",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Course à pied",
      "intervals_id": "i157772086",
      "intervals_url": "https://intervals.icu/activities/i157772086",
      "planned": null,
      "executed": {
        "duration_min": 79,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 151,
        "hr_max": 171,
        "tss": 76,
        "distance_m": 15730,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Course à pied"
    },
    {
      "id": "2026-03-08-bike-endurance-i157772078",
      "date": "2026-03-08",
      "week_id": "2026-W10",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157772078",
      "intervals_url": "https://intervals.icu/activities/i157772078",
      "planned": null,
      "executed": {
        "duration_min": 148,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 154,
        "hr_max": 182,
        "tss": 163,
        "distance_m": 73541,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-09-bike-endurance-i157772039",
      "date": "2026-03-09",
      "week_id": "2026-W11",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157772039",
      "intervals_url": "https://intervals.icu/activities/i157772039",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 121,
        "hr_max": 154,
        "tss": 10,
        "distance_m": 8354,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-10-bike-endurance-i157772009",
      "date": "2026-03-10",
      "week_id": "2026-W11",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Cyclisme",
      "intervals_id": "i157772009",
      "intervals_url": "https://intervals.icu/activities/i157772009",
      "planned": null,
      "executed": {
        "duration_min": 33,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 121,
        "hr_max": 155,
        "tss": 15,
        "distance_m": 11975,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Cyclisme"
    },
    {
      "id": "2026-03-10-run-easy-i157772015",
      "date": "2026-03-10",
      "week_id": "2026-W11",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157772015",
      "intervals_url": "https://intervals.icu/activities/i157772015",
      "planned": null,
      "executed": {
        "duration_min": 54,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 149,
        "hr_max": 168,
        "tss": 49,
        "distance_m": 11016,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-03-11-bike-endurance-i157771981",
      "date": "2026-03-11",
      "week_id": "2026-W11",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157771981",
      "intervals_url": "https://intervals.icu/activities/i157771981",
      "planned": null,
      "executed": {
        "duration_min": 70,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 126,
        "hr_max": 163,
        "tss": 37,
        "distance_m": 30420,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-03-12-run-easy-i157771955",
      "date": "2026-03-12",
      "week_id": "2026-W11",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "10k - S1.02",
      "intervals_id": "i157771955",
      "intervals_url": "https://intervals.icu/activities/i157771955",
      "planned": null,
      "executed": {
        "duration_min": 65,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 156,
        "hr_max": 193,
        "tss": 69,
        "distance_m": 14013,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 10k - S1.02"
    },
    {
      "id": "2026-03-16-bike-endurance-i157771907",
      "date": "2026-03-16",
      "week_id": "2026-W12",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771907",
      "intervals_url": "https://intervals.icu/activities/i157771907",
      "planned": null,
      "executed": {
        "duration_min": 65,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 137,
        "hr_max": 182,
        "tss": 49,
        "distance_m": 30361,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-17-run-easy-i157771847",
      "date": "2026-03-17",
      "week_id": "2026-W12",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "21 - S1 - Vma",
      "intervals_id": "i157771847",
      "intervals_url": "https://intervals.icu/activities/i157771847",
      "planned": null,
      "executed": {
        "duration_min": 65,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 151,
        "hr_max": 172,
        "tss": 61,
        "distance_m": 13508,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 21 - S1 - Vma"
    },
    {
      "id": "2026-03-20-bike-endurance-i157771799",
      "date": "2026-03-20",
      "week_id": "2026-W12",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Cyclisme",
      "intervals_id": "i157771799",
      "intervals_url": "https://intervals.icu/activities/i157771799",
      "planned": null,
      "executed": {
        "duration_min": 37,
        "np_w": null,
        "avg_w": null,
        "kj": 65,
        "hr_avg": 123,
        "hr_max": 153,
        "tss": 18,
        "distance_m": 12952,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Cyclisme"
    },
    {
      "id": "2026-03-22-bike-endurance-i157771707",
      "date": "2026-03-22",
      "week_id": "2026-W12",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Cyclisme",
      "intervals_id": "i157771707",
      "intervals_url": "https://intervals.icu/activities/i157771707",
      "planned": null,
      "executed": {
        "duration_min": 99,
        "np_w": null,
        "avg_w": null,
        "kj": 150,
        "hr_avg": 123,
        "hr_max": 187,
        "tss": 47,
        "distance_m": 40049,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Cyclisme"
    },
    {
      "id": "2026-03-22-bike-endurance-i157771716",
      "date": "2026-03-22",
      "week_id": "2026-W12",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Cyclisme",
      "intervals_id": "i157771716",
      "intervals_url": "https://intervals.icu/activities/i157771716",
      "planned": null,
      "executed": {
        "duration_min": 65,
        "np_w": null,
        "avg_w": null,
        "kj": 95,
        "hr_avg": 117,
        "hr_max": 187,
        "tss": 27,
        "distance_m": 41892,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Cyclisme"
    },
    {
      "id": "2026-03-24-run-easy-i157771654",
      "date": "2026-03-24",
      "week_id": "2026-W13",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "21 - S2 - Vma1",
      "intervals_id": "i157771654",
      "intervals_url": "https://intervals.icu/activities/i157771654",
      "planned": null,
      "executed": {
        "duration_min": 53,
        "np_w": null,
        "avg_w": null,
        "kj": 116,
        "hr_avg": 143,
        "hr_max": 161,
        "tss": 41,
        "distance_m": 10009,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- 21 - S2 - Vma1"
    },
    {
      "id": "2026-03-25-bike-endurance-i157771621",
      "date": "2026-03-25",
      "week_id": "2026-W13",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157771621",
      "intervals_url": "https://intervals.icu/activities/i157771621",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 52,
        "hr_avg": 122,
        "hr_max": 148,
        "tss": 13,
        "distance_m": 9533,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-03-26-bike-endurance-i157771616",
      "date": "2026-03-26",
      "week_id": "2026-W13",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771616",
      "intervals_url": "https://intervals.icu/activities/i157771616",
      "planned": null,
      "executed": {
        "duration_min": 26,
        "np_w": null,
        "avg_w": null,
        "kj": 45,
        "hr_avg": 117,
        "hr_max": 144,
        "tss": 11,
        "distance_m": 8872,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-27-bike-endurance-i157771585",
      "date": "2026-03-27",
      "week_id": "2026-W13",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771585",
      "intervals_url": "https://intervals.icu/activities/i157771585",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": 37,
        "hr_avg": 117,
        "hr_max": 149,
        "tss": 9,
        "distance_m": 7965,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-27-bike-endurance-i157771613",
      "date": "2026-03-27",
      "week_id": "2026-W13",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771613",
      "intervals_url": "https://intervals.icu/activities/i157771613",
      "planned": null,
      "executed": {
        "duration_min": 52,
        "np_w": null,
        "avg_w": null,
        "kj": 100,
        "hr_avg": 131,
        "hr_max": 179,
        "tss": 30,
        "distance_m": 20219,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-29-bike-endurance-i157771580",
      "date": "2026-03-29",
      "week_id": "2026-W13",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771580",
      "intervals_url": "https://intervals.icu/activities/i157771580",
      "planned": null,
      "executed": {
        "duration_min": 161,
        "np_w": null,
        "avg_w": null,
        "kj": 212,
        "hr_avg": 117,
        "hr_max": 175,
        "tss": 63,
        "distance_m": 72029,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-03-30-bike-endurance-i157771222",
      "date": "2026-03-30",
      "week_id": "2026-W14",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771222",
      "intervals_url": "https://intervals.icu/activities/i157771222",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": 39,
        "hr_avg": 117,
        "hr_max": 163,
        "tss": 9,
        "distance_m": 7758,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-01-bike-endurance-i157771218",
      "date": "2026-04-01",
      "week_id": "2026-W14",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771218",
      "intervals_url": "https://intervals.icu/activities/i157771218",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": 33,
        "hr_avg": 108,
        "hr_max": 143,
        "tss": 7,
        "distance_m": 7994,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-02-bike-endurance-i157771213",
      "date": "2026-04-02",
      "week_id": "2026-W14",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771213",
      "intervals_url": "https://intervals.icu/activities/i157771213",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 21,
        "hr_avg": 93,
        "hr_max": 117,
        "tss": 4,
        "distance_m": 7802,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-04-bike-endurance-i157771186",
      "date": "2026-04-04",
      "week_id": "2026-W14",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157771186",
      "intervals_url": "https://intervals.icu/activities/i157771186",
      "planned": null,
      "executed": {
        "duration_min": 68,
        "np_w": null,
        "avg_w": null,
        "kj": 138,
        "hr_avg": 137,
        "hr_max": 171,
        "tss": 45,
        "distance_m": 25314,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-04-06-run-easy-i157771173",
      "date": "2026-04-06",
      "week_id": "2026-W15",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157771173",
      "intervals_url": "https://intervals.icu/activities/i157771173",
      "planned": null,
      "executed": {
        "duration_min": 26,
        "np_w": null,
        "avg_w": null,
        "kj": 69,
        "hr_avg": 144,
        "hr_max": 171,
        "tss": 22,
        "distance_m": 5395,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-04-08-bike-endurance-i157771115",
      "date": "2026-04-08",
      "week_id": "2026-W15",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771115",
      "intervals_url": "https://intervals.icu/activities/i157771115",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 34,
        "hr_avg": 112,
        "hr_max": 137,
        "tss": 7,
        "distance_m": 7802,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-09-run-easy-i157771112",
      "date": "2026-04-09",
      "week_id": "2026-W15",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157771112",
      "intervals_url": "https://intervals.icu/activities/i157771112",
      "planned": null,
      "executed": {
        "duration_min": 42,
        "np_w": null,
        "avg_w": null,
        "kj": 124,
        "hr_avg": 157,
        "hr_max": 178,
        "tss": 46,
        "distance_m": 9050,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-04-10-bike-endurance-i157771066",
      "date": "2026-04-10",
      "week_id": "2026-W15",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Evening Cyclisme",
      "intervals_id": "i157771066",
      "intervals_url": "https://intervals.icu/activities/i157771066",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 49,
        "hr_avg": 115,
        "hr_max": 153,
        "tss": 12,
        "distance_m": 10008,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Evening Cyclisme"
    },
    {
      "id": "2026-04-11-bike-endurance-i157771055",
      "date": "2026-04-11",
      "week_id": "2026-W15",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771055",
      "intervals_url": "https://intervals.icu/activities/i157771055",
      "planned": null,
      "executed": {
        "duration_min": 145,
        "np_w": null,
        "avg_w": null,
        "kj": 329,
        "hr_avg": 152,
        "hr_max": 194,
        "tss": 153,
        "distance_m": 64418,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-12-bike-endurance-i157771047",
      "date": "2026-04-12",
      "week_id": "2026-W15",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Afternoon Cyclisme",
      "intervals_id": "i157771047",
      "intervals_url": "https://intervals.icu/activities/i157771047",
      "planned": null,
      "executed": {
        "duration_min": 49,
        "np_w": null,
        "avg_w": null,
        "kj": 92,
        "hr_avg": 125,
        "hr_max": 169,
        "tss": 25,
        "distance_m": 19166,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Afternoon Cyclisme"
    },
    {
      "id": "2026-04-14-bike-endurance-i157771042",
      "date": "2026-04-14",
      "week_id": "2026-W16",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771042",
      "intervals_url": "https://intervals.icu/activities/i157771042",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 26,
        "hr_avg": 102,
        "hr_max": 142,
        "tss": 5,
        "distance_m": 7704,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-16-bike-endurance-i157771037",
      "date": "2026-04-16",
      "week_id": "2026-W16",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157771037",
      "intervals_url": "https://intervals.icu/activities/i157771037",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 40,
        "hr_avg": 108,
        "hr_max": 156,
        "tss": 9,
        "distance_m": 10467,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-18-bike-endurance-i157771019",
      "date": "2026-04-18",
      "week_id": "2026-W16",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Lunch Cyclisme",
      "intervals_id": "i157771019",
      "intervals_url": "https://intervals.icu/activities/i157771019",
      "planned": null,
      "executed": {
        "duration_min": 160,
        "np_w": null,
        "avg_w": null,
        "kj": 459,
        "hr_avg": 171,
        "hr_max": 193,
        "tss": 256,
        "distance_m": 78274,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Lunch Cyclisme"
    },
    {
      "id": "2026-04-21-bike-endurance-i157770814",
      "date": "2026-04-21",
      "week_id": "2026-W17",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770814",
      "intervals_url": "https://intervals.icu/activities/i157770814",
      "planned": null,
      "executed": {
        "duration_min": 64,
        "np_w": null,
        "avg_w": null,
        "kj": 182,
        "hr_avg": 157,
        "hr_max": 180,
        "tss": 74,
        "distance_m": 29271,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-22-bike-endurance-i157770782",
      "date": "2026-04-22",
      "week_id": "2026-W17",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770782",
      "intervals_url": "https://intervals.icu/activities/i157770782",
      "planned": null,
      "executed": {
        "duration_min": 65,
        "np_w": null,
        "avg_w": null,
        "kj": 115,
        "hr_avg": 121,
        "hr_max": 162,
        "tss": 29,
        "distance_m": 24832,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-24-bike-endurance-i157770768",
      "date": "2026-04-24",
      "week_id": "2026-W17",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770768",
      "intervals_url": "https://intervals.icu/activities/i157770768",
      "planned": null,
      "executed": {
        "duration_min": 70,
        "np_w": null,
        "avg_w": null,
        "kj": 119,
        "hr_avg": 120,
        "hr_max": 174,
        "tss": 32,
        "distance_m": 26733,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-26-bike-endurance-i157770741",
      "date": "2026-04-26",
      "week_id": "2026-W17",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770741",
      "intervals_url": "https://intervals.icu/activities/i157770741",
      "planned": null,
      "executed": {
        "duration_min": 185,
        "np_w": null,
        "avg_w": null,
        "kj": 238,
        "hr_avg": 115,
        "hr_max": 173,
        "tss": 67,
        "distance_m": 94222,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-27-bike-endurance-i157770708",
      "date": "2026-04-27",
      "week_id": "2026-W18",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770708",
      "intervals_url": "https://intervals.icu/activities/i157770708",
      "planned": null,
      "executed": {
        "duration_min": 34,
        "np_w": null,
        "avg_w": null,
        "kj": 56,
        "hr_avg": 120,
        "hr_max": 150,
        "tss": 14,
        "distance_m": 11517,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-28-bike-endurance-i157770693",
      "date": "2026-04-28",
      "week_id": "2026-W18",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Cyclisme",
      "intervals_id": "i157770693",
      "intervals_url": "https://intervals.icu/activities/i157770693",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 34,
        "hr_avg": 112,
        "hr_max": 143,
        "tss": 7,
        "distance_m": 7885,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Cyclisme"
    },
    {
      "id": "2026-04-28-run-easy-i157770700",
      "date": "2026-04-28",
      "week_id": "2026-W18",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157770700",
      "intervals_url": "https://intervals.icu/activities/i157770700",
      "planned": null,
      "executed": {
        "duration_min": 30,
        "np_w": null,
        "avg_w": null,
        "kj": 87,
        "hr_avg": 153,
        "hr_max": 173,
        "tss": 30,
        "distance_m": 5654,
        "cadence": 84,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-05-06-run-easy-i157770636",
      "date": "2026-05-06",
      "week_id": "2026-W19",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Morning Course à pied",
      "intervals_id": "i157770636",
      "intervals_url": "https://intervals.icu/activities/i157770636",
      "planned": null,
      "executed": {
        "duration_min": 32,
        "np_w": null,
        "avg_w": null,
        "kj": 95,
        "hr_avg": 154,
        "hr_max": 168,
        "tss": 33,
        "distance_m": 6414,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Morning Course à pied"
    },
    {
      "id": "2026-06-02-bike-endurance-i155251140",
      "date": "2026-06-02",
      "week_id": "2026-W23",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i155251140",
      "intervals_url": "https://intervals.icu/activities/i155251140",
      "planned": null,
      "executed": {
        "duration_min": 49,
        "np_w": null,
        "avg_w": null,
        "kj": 82,
        "hr_avg": 118,
        "hr_max": 161,
        "tss": 20,
        "distance_m": 16933,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-04-bike-endurance-i155251253",
      "date": "2026-06-04",
      "week_id": "2026-W23",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i155251253",
      "intervals_url": "https://intervals.icu/activities/i155251253",
      "planned": null,
      "executed": {
        "duration_min": 21,
        "np_w": null,
        "avg_w": null,
        "kj": 39,
        "hr_avg": 123,
        "hr_max": 151,
        "tss": 10,
        "distance_m": 7779,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-04-run-easy-i155251194",
      "date": "2026-06-04",
      "week_id": "2026-W23",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Course à pied",
      "intervals_id": "i155251194",
      "intervals_url": "https://intervals.icu/activities/i155251194",
      "planned": null,
      "executed": {
        "duration_min": 45,
        "np_w": null,
        "avg_w": null,
        "kj": 124,
        "hr_avg": 154,
        "hr_max": 174,
        "tss": 46,
        "distance_m": 9015,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Course à pied"
    },
    {
      "id": "2026-06-06-bike-endurance-i155251442",
      "date": "2026-06-06",
      "week_id": "2026-W23",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Sainte-Ode Cyclisme",
      "intervals_id": "i155251442",
      "intervals_url": "https://intervals.icu/activities/i155251442",
      "planned": null,
      "executed": {
        "duration_min": 116,
        "np_w": null,
        "avg_w": null,
        "kj": 209,
        "hr_avg": 127,
        "hr_max": 174,
        "tss": 63,
        "distance_m": 45506,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Sainte-Ode Cyclisme"
    },
    {
      "id": "2026-06-07-run-trail-i155251554",
      "date": "2026-06-07",
      "week_id": "2026-W23",
      "sport": "run",
      "type": "trail",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Sainte-Ode Trail",
      "intervals_id": "i155251554",
      "intervals_url": "https://intervals.icu/activities/i155251554",
      "planned": null,
      "executed": {
        "duration_min": 59,
        "np_w": null,
        "avg_w": null,
        "kj": 70,
        "hr_avg": 101,
        "hr_max": 130,
        "tss": 13,
        "distance_m": 5015,
        "cadence": 54,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Sainte-Ode Trail"
    },
    {
      "id": "2026-06-09-bike-endurance-i155881283",
      "date": "2026-06-09",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Silly Cyclisme",
      "intervals_id": "i155881283",
      "intervals_url": "https://intervals.icu/activities/i155881283",
      "planned": null,
      "executed": {
        "duration_min": 81,
        "np_w": null,
        "avg_w": null,
        "kj": 205,
        "hr_avg": 156,
        "hr_max": 194,
        "tss": 93,
        "distance_m": 40962,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Silly Cyclisme"
    },
    {
      "id": "2026-06-10-bike-endurance-i157966524",
      "date": "2026-06-10",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i157966524",
      "intervals_url": "https://intervals.icu/activities/i157966524",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": 39,
        "hr_avg": 119,
        "hr_max": 157,
        "tss": 10,
        "distance_m": 8080,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-11-bike-endurance-i157966589",
      "date": "2026-06-11",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i157966589",
      "intervals_url": "https://intervals.icu/activities/i157966589",
      "planned": null,
      "executed": {
        "duration_min": 23,
        "np_w": null,
        "avg_w": null,
        "kj": 43,
        "hr_avg": 122,
        "hr_max": 156,
        "tss": 11,
        "distance_m": 8103,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-12-bike-endurance-i157966652",
      "date": "2026-06-12",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i157966652",
      "intervals_url": "https://intervals.icu/activities/i157966652",
      "planned": null,
      "executed": {
        "duration_min": 38,
        "np_w": null,
        "avg_w": null,
        "kj": 106,
        "hr_avg": 153,
        "hr_max": 179,
        "tss": 42,
        "distance_m": 17421,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-12-bike-endurance-i157265404",
      "date": "2026-06-12",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i157265404",
      "intervals_url": "https://intervals.icu/activities/i157265404",
      "planned": null,
      "executed": {
        "duration_min": 40,
        "np_w": null,
        "avg_w": null,
        "kj": 94,
        "hr_avg": 154,
        "hr_max": 179,
        "tss": 46,
        "distance_m": 17421,
        "cadence": 80,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-13-bike-endurance-i157265400",
      "date": "2026-06-13",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i157265400",
      "intervals_url": "https://intervals.icu/activities/i157265400",
      "planned": null,
      "executed": {
        "duration_min": 58,
        "np_w": null,
        "avg_w": null,
        "kj": 167,
        "hr_avg": 183,
        "hr_max": 194,
        "tss": 80,
        "distance_m": 34011,
        "cadence": 96,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-13-bike-endurance-i157966760",
      "date": "2026-06-13",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Silly Cyclisme",
      "intervals_id": "i157966760",
      "intervals_url": "https://intervals.icu/activities/i157966760",
      "planned": null,
      "executed": {
        "duration_min": 83,
        "np_w": null,
        "avg_w": null,
        "kj": 257,
        "hr_avg": 169,
        "hr_max": 194,
        "tss": 135,
        "distance_m": 44719,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Silly Cyclisme"
    },
    {
      "id": "2026-06-14-bike-endurance-i157265396",
      "date": "2026-06-14",
      "week_id": "2026-W24",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i157265396",
      "intervals_url": "https://intervals.icu/activities/i157265396",
      "planned": null,
      "executed": {
        "duration_min": 91,
        "np_w": null,
        "avg_w": null,
        "kj": 215,
        "hr_avg": 152,
        "hr_max": 174,
        "tss": 89,
        "distance_m": 41755,
        "cadence": 91,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-15-bike-endurance-i157966822",
      "date": "2026-06-15",
      "week_id": "2026-W25",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i157966822",
      "intervals_url": "https://intervals.icu/activities/i157966822",
      "planned": null,
      "executed": {
        "duration_min": 24,
        "np_w": null,
        "avg_w": null,
        "kj": 48,
        "hr_avg": 125,
        "hr_max": 164,
        "tss": 13,
        "distance_m": 7952,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-06-17-bike-endurance-i157947748",
      "date": "2026-06-17",
      "week_id": "2026-W25",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i157947748",
      "intervals_url": "https://intervals.icu/activities/i157947748",
      "planned": null,
      "executed": {
        "duration_min": 93,
        "np_w": null,
        "avg_w": null,
        "kj": 203,
        "hr_avg": 148,
        "hr_max": 178,
        "tss": 82,
        "distance_m": 40044,
        "cadence": 88,
        "subjective": {
          "rpe": 4,
          "feel": 2,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-18-bike-endurance-i158248998",
      "date": "2026-06-18",
      "week_id": "2026-W25",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i158248998",
      "intervals_url": "https://intervals.icu/activities/i158248998",
      "planned": null,
      "executed": {
        "duration_min": 79,
        "np_w": null,
        "avg_w": null,
        "kj": 190,
        "hr_avg": 155,
        "hr_max": 183,
        "tss": 77,
        "distance_m": 38017,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-19-bike-endurance-i158514300",
      "date": "2026-06-19",
      "week_id": "2026-W25",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i158514300",
      "intervals_url": "https://intervals.icu/activities/i158514300",
      "planned": null,
      "executed": {
        "duration_min": 77,
        "np_w": null,
        "avg_w": null,
        "kj": 153,
        "hr_avg": 140,
        "hr_max": 167,
        "tss": 64,
        "distance_m": 30619,
        "cadence": 84,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-21-bike-endurance-i159109299",
      "date": "2026-06-21",
      "week_id": "2026-W25",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i159109299",
      "intervals_url": "https://intervals.icu/activities/i159109299",
      "planned": null,
      "executed": {
        "duration_min": 217,
        "np_w": null,
        "avg_w": null,
        "kj": 433,
        "hr_avg": 151,
        "hr_max": 188,
        "tss": 183,
        "distance_m": 97012,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-22-bike-endurance-i159459271",
      "date": "2026-06-22",
      "week_id": "2026-W26",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i159459271",
      "intervals_url": "https://intervals.icu/activities/i159459271",
      "planned": null,
      "executed": {
        "duration_min": 88,
        "np_w": null,
        "avg_w": null,
        "kj": 133,
        "hr_avg": 132,
        "hr_max": 166,
        "tss": 47,
        "distance_m": 34891,
        "cadence": 83,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-22-bike-indoor-i159432088",
      "date": "2026-06-22",
      "week_id": "2026-W26",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i159432088",
      "intervals_url": "https://intervals.icu/activities/i159432088",
      "planned": null,
      "executed": {
        "duration_min": 0,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": null,
        "hr_max": null,
        "tss": null,
        "distance_m": null,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-06-26-bike-endurance-i160414788",
      "date": "2026-06-26",
      "week_id": "2026-W26",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i160414788",
      "intervals_url": "https://intervals.icu/activities/i160414788",
      "planned": null,
      "executed": {
        "duration_min": 68,
        "np_w": null,
        "avg_w": null,
        "kj": 148,
        "hr_avg": 139,
        "hr_max": 178,
        "tss": 66,
        "distance_m": 32265,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-04-bike-endurance-i172272922",
      "date": "2026-08-04",
      "week_id": "2026-W32",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i172272922",
      "intervals_url": "https://intervals.icu/activities/i172272922",
      "planned": null,
      "executed": {
        "duration_min": 62,
        "np_w": null,
        "avg_w": null,
        "kj": 147,
        "hr_avg": 147,
        "hr_max": 177,
        "tss": 50,
        "distance_m": 29589,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-06-bike-endurance-i172951847",
      "date": "2026-08-06",
      "week_id": "2026-W32",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i172951847",
      "intervals_url": "https://intervals.icu/activities/i172951847",
      "planned": null,
      "executed": {
        "duration_min": 86,
        "np_w": null,
        "avg_w": null,
        "kj": 204,
        "hr_avg": 153,
        "hr_max": 187,
        "tss": 80,
        "distance_m": 40227,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-09-bike-endurance-i173974098",
      "date": "2026-08-09",
      "week_id": "2026-W32",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i173974098",
      "intervals_url": "https://intervals.icu/activities/i173974098",
      "planned": null,
      "executed": {
        "duration_min": 130,
        "np_w": null,
        "avg_w": null,
        "kj": 307,
        "hr_avg": 147,
        "hr_max": 171,
        "tss": 121,
        "distance_m": 59349,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-11-bike-endurance-i174592354",
      "date": "2026-08-11",
      "week_id": "2026-W33",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i174592354",
      "intervals_url": "https://intervals.icu/activities/i174592354",
      "planned": null,
      "executed": {
        "duration_min": 90,
        "np_w": null,
        "avg_w": null,
        "kj": 215,
        "hr_avg": 150,
        "hr_max": 180,
        "tss": 89,
        "distance_m": 40830,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-13-bike-endurance-i175498924",
      "date": "2026-08-13",
      "week_id": "2026-W33",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i175498924",
      "intervals_url": "https://intervals.icu/activities/i175498924",
      "planned": null,
      "executed": {
        "duration_min": 0,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": 122,
        "hr_max": 126,
        "tss": null,
        "distance_m": null,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-15-bike-endurance-i176029588",
      "date": "2026-08-15",
      "week_id": "2026-W33",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i176029588",
      "intervals_url": "https://intervals.icu/activities/i176029588",
      "planned": null,
      "executed": {
        "duration_min": 95,
        "np_w": null,
        "avg_w": null,
        "kj": 238,
        "hr_avg": 155,
        "hr_max": 182,
        "tss": 96,
        "distance_m": 46885,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-08-16-bike-endurance-i176524356",
      "date": "2026-08-16",
      "week_id": "2026-W33",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i176524356",
      "intervals_url": "https://intervals.icu/activities/i176524356",
      "planned": null,
      "executed": {
        "duration_min": 150,
        "np_w": null,
        "avg_w": null,
        "kj": 320,
        "hr_avg": null,
        "hr_max": null,
        "tss": 117,
        "distance_m": 66940,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-07-bike-endurance-i194512505",
      "date": "2026-10-07",
      "week_id": "2026-W41",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i194512505",
      "intervals_url": "https://intervals.icu/activities/i194512505",
      "planned": null,
      "executed": {
        "duration_min": 62,
        "np_w": null,
        "avg_w": null,
        "kj": 99,
        "hr_avg": null,
        "hr_max": null,
        "tss": 35,
        "distance_m": 25567,
        "cadence": 95,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-08-bike-endurance-i194953429",
      "date": "2026-10-08",
      "week_id": "2026-W41",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Sint-Pieters-Leeuw Cyclisme",
      "intervals_id": "i194953429",
      "intervals_url": "https://intervals.icu/activities/i194953429",
      "planned": null,
      "executed": {
        "duration_min": 18,
        "np_w": null,
        "avg_w": null,
        "kj": 53,
        "hr_avg": 150,
        "hr_max": 168,
        "tss": 17,
        "distance_m": 7126,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Sint-Pieters-Leeuw Cyclisme"
    },
    {
      "id": "2026-10-08-bike-endurance-i194920324",
      "date": "2026-10-08",
      "week_id": "2026-W41",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst Cyclisme",
      "intervals_id": "i194920324",
      "intervals_url": "https://intervals.icu/activities/i194920324",
      "planned": null,
      "executed": {
        "duration_min": 13,
        "np_w": null,
        "avg_w": null,
        "kj": 32,
        "hr_avg": 138,
        "hr_max": 165,
        "tss": 9,
        "distance_m": 4937,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst Cyclisme"
    },
    {
      "id": "2026-10-13-bike-endurance-i196935676",
      "date": "2026-10-13",
      "week_id": "2026-W42",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i196935676",
      "intervals_url": "https://intervals.icu/activities/i196935676",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": 150,
        "hr_avg": 157,
        "hr_max": 182,
        "tss": 56,
        "distance_m": 28636,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-17-bike-endurance-i198309289",
      "date": "2026-10-17",
      "week_id": "2026-W42",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i198309289",
      "intervals_url": "https://intervals.icu/activities/i198309289",
      "planned": null,
      "executed": {
        "duration_min": 164,
        "np_w": null,
        "avg_w": null,
        "kj": 421,
        "hr_avg": 166,
        "hr_max": 189,
        "tss": 200,
        "distance_m": 76331,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-18-bike-endurance-i198554972",
      "date": "2026-10-18",
      "week_id": "2026-W42",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i198554972",
      "intervals_url": "https://intervals.icu/activities/i198554972",
      "planned": null,
      "executed": {
        "duration_min": 78,
        "np_w": null,
        "avg_w": null,
        "kj": 154,
        "hr_avg": 149,
        "hr_max": 176,
        "tss": 60,
        "distance_m": 32572,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-19-strength-renfo-i199375207",
      "date": "2026-10-19",
      "week_id": "2026-W43",
      "sport": "strength",
      "type": "renfo",
      "type_log": "Renforcement",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Pied : étirements soir 10' + force mollet",
      "intervals_id": "i199375207",
      "intervals_url": "https://intervals.icu/activities/i199375207",
      "planned": null,
      "executed": {
        "duration_min": 3,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": null,
        "hr_max": null,
        "tss": null,
        "distance_m": null,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Pied : étirements soir 10' + force mollet"
    },
    {
      "id": "2026-10-20-bike-endurance-i199322232",
      "date": "2026-10-20",
      "week_id": "2026-W43",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i199322232",
      "intervals_url": "https://intervals.icu/activities/i199322232",
      "planned": null,
      "executed": {
        "duration_min": 64,
        "np_w": null,
        "avg_w": null,
        "kj": 135,
        "hr_avg": 138,
        "hr_max": 162,
        "tss": 45,
        "distance_m": 28492,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-21-run-easy-i199835993",
      "date": "2026-10-21",
      "week_id": "2026-W43",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Course-marche 8x(1'/1')",
      "intervals_id": "i199835993",
      "intervals_url": "https://intervals.icu/activities/i199835993",
      "planned": null,
      "executed": {
        "duration_min": 26,
        "np_w": null,
        "avg_w": null,
        "kj": null,
        "hr_avg": null,
        "hr_max": null,
        "tss": 11,
        "distance_m": null,
        "cadence": null,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Course-marche 8x(1'/1')"
    },
    {
      "id": "2026-10-22-bike-endurance-i200234733",
      "date": "2026-10-22",
      "week_id": "2026-W43",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i200234733",
      "intervals_url": "https://intervals.icu/activities/i200234733",
      "planned": null,
      "executed": {
        "duration_min": 64,
        "np_w": null,
        "avg_w": null,
        "kj": 128,
        "hr_avg": 137,
        "hr_max": 166,
        "tss": 44,
        "distance_m": 27076,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-24-bike-endurance-i201069365",
      "date": "2026-10-24",
      "week_id": "2026-W43",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i201069365",
      "intervals_url": "https://intervals.icu/activities/i201069365",
      "planned": null,
      "executed": {
        "duration_min": 90,
        "np_w": null,
        "avg_w": null,
        "kj": 195,
        "hr_avg": 142,
        "hr_max": 167,
        "tss": 72,
        "distance_m": 40155,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-24-run-easy-i201202317",
      "date": "2026-10-24",
      "week_id": "2026-W43",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche 8x(1'/1')",
      "intervals_id": "i201202317",
      "intervals_url": "https://intervals.icu/activities/i201202317",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 52,
        "hr_avg": 132,
        "hr_max": 163,
        "tss": 12,
        "distance_m": 3285,
        "cadence": 72,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche 8x(1'/1')"
    },
    {
      "id": "2026-10-24-run-easy-i201202279",
      "date": "2026-10-24",
      "week_id": "2026-W43",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche 8x(1'/1')",
      "intervals_id": "i201202279",
      "intervals_url": "https://intervals.icu/activities/i201202279",
      "planned": null,
      "executed": {
        "duration_min": 1,
        "np_w": null,
        "avg_w": null,
        "kj": 2,
        "hr_avg": 126,
        "hr_max": 149,
        "tss": 1,
        "distance_m": 172,
        "cadence": 83,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche 8x(1'/1')"
    },
    {
      "id": "2026-10-25-bike-endurance-i201406858",
      "date": "2026-10-25",
      "week_id": "2026-W43",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i201406858",
      "intervals_url": "https://intervals.icu/activities/i201406858",
      "planned": null,
      "executed": {
        "duration_min": 134,
        "np_w": null,
        "avg_w": null,
        "kj": 272,
        "hr_avg": 143,
        "hr_max": 164,
        "tss": 94,
        "distance_m": 57230,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-27-bike-endurance-i202165604",
      "date": "2026-10-27",
      "week_id": "2026-W44",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i202165604",
      "intervals_url": "https://intervals.icu/activities/i202165604",
      "planned": null,
      "executed": {
        "duration_min": 62,
        "np_w": null,
        "avg_w": null,
        "kj": 126,
        "hr_avg": 139,
        "hr_max": 173,
        "tss": 46,
        "distance_m": 27401,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-28-run-easy-i202598492",
      "date": "2026-10-28",
      "week_id": "2026-W44",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 2 : 6x(2'/1",
      "intervals_id": "i202598492",
      "intervals_url": "https://intervals.icu/activities/i202598492",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 62,
        "hr_avg": 129,
        "hr_max": 156,
        "tss": 15,
        "distance_m": 4133,
        "cadence": 70,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 2 : 6x(2'/1"
    },
    {
      "id": "2026-10-29-bike-endurance-i203018723",
      "date": "2026-10-29",
      "week_id": "2026-W44",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i203018723",
      "intervals_url": "https://intervals.icu/activities/i203018723",
      "planned": null,
      "executed": {
        "duration_min": 64,
        "np_w": null,
        "avg_w": null,
        "kj": 139,
        "hr_avg": 138,
        "hr_max": 162,
        "tss": 47,
        "distance_m": 29914,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-10-30-run-easy-i203431294",
      "date": "2026-10-30",
      "week_id": "2026-W44",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 2 : 6x(2'/1",
      "intervals_id": "i203431294",
      "intervals_url": "https://intervals.icu/activities/i203431294",
      "planned": null,
      "executed": {
        "duration_min": 16,
        "np_w": null,
        "avg_w": null,
        "kj": 33,
        "hr_avg": 124,
        "hr_max": 151,
        "tss": 15,
        "distance_m": 2301,
        "cadence": 71,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 2 : 6x(2'/1"
    },
    {
      "id": "2026-10-31-bike-endurance-i203819705",
      "date": "2026-10-31",
      "week_id": "2026-W44",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i203819705",
      "intervals_url": "https://intervals.icu/activities/i203819705",
      "planned": null,
      "executed": {
        "duration_min": 110,
        "np_w": null,
        "avg_w": null,
        "kj": 240,
        "hr_avg": 140,
        "hr_max": 162,
        "tss": 84,
        "distance_m": 49680,
        "cadence": 91,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-01-bike-endurance-i204366523",
      "date": "2026-11-01",
      "week_id": "2026-W44",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i204366523",
      "intervals_url": "https://intervals.icu/activities/i204366523",
      "planned": null,
      "executed": {
        "duration_min": 148,
        "np_w": null,
        "avg_w": null,
        "kj": 273,
        "hr_avg": 128,
        "hr_max": 156,
        "tss": 92,
        "distance_m": 63917,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-03-bike-endurance-i205075660",
      "date": "2026-11-03",
      "week_id": "2026-W45",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i205075660",
      "intervals_url": "https://intervals.icu/activities/i205075660",
      "planned": null,
      "executed": {
        "duration_min": 66,
        "np_w": null,
        "avg_w": null,
        "kj": 136,
        "hr_avg": 137,
        "hr_max": 174,
        "tss": 48,
        "distance_m": 29870,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-04-run-easy-i205518353",
      "date": "2026-11-04",
      "week_id": "2026-W45",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 3 : 5x(3'/1",
      "intervals_id": "i205518353",
      "intervals_url": "https://intervals.icu/activities/i205518353",
      "planned": null,
      "executed": {
        "duration_min": 31,
        "np_w": null,
        "avg_w": null,
        "kj": 71,
        "hr_avg": 130,
        "hr_max": 160,
        "tss": 17,
        "distance_m": 4856,
        "cadence": 72,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 3 : 5x(3'/1"
    },
    {
      "id": "2026-11-08-bike-endurance-i207404040",
      "date": "2026-11-08",
      "week_id": "2026-W45",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Sortie longue Z2 2h30",
      "intervals_id": "i207404040",
      "intervals_url": "https://intervals.icu/activities/i207404040",
      "planned": null,
      "executed": {
        "duration_min": 153,
        "np_w": null,
        "avg_w": null,
        "kj": 321,
        "hr_avg": 141,
        "hr_max": 166,
        "tss": 105,
        "distance_m": 67583,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Sortie longue Z2 2h30"
    },
    {
      "id": "2026-11-11-run-easy-i208902373",
      "date": "2026-11-11",
      "week_id": "2026-W46",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 4 : 3x(5'/1",
      "intervals_id": "i208902373",
      "intervals_url": "https://intervals.icu/activities/i208902373",
      "planned": null,
      "executed": {
        "duration_min": 22,
        "np_w": null,
        "avg_w": null,
        "kj": 57,
        "hr_avg": 146,
        "hr_max": 172,
        "tss": 15,
        "distance_m": 3693,
        "cadence": 78,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 4 : 3x(5'/1"
    },
    {
      "id": "2026-11-13-run-easy-i209414742",
      "date": "2026-11-13",
      "week_id": "2026-W46",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 4 : 3x(5'/1",
      "intervals_id": "i209414742",
      "intervals_url": "https://intervals.icu/activities/i209414742",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 66,
        "hr_avg": 128,
        "hr_max": 160,
        "tss": 16,
        "distance_m": 4612,
        "cadence": 71,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 4 : 3x(5'/1"
    },
    {
      "id": "2026-11-14-bike-endurance-i210053540",
      "date": "2026-11-14",
      "week_id": "2026-W46",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i210053540",
      "intervals_url": "https://intervals.icu/activities/i210053540",
      "planned": null,
      "executed": {
        "duration_min": 72,
        "np_w": null,
        "avg_w": null,
        "kj": 151,
        "hr_avg": 141,
        "hr_max": 185,
        "tss": 72,
        "distance_m": 31673,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-15-bike-endurance-i210244481",
      "date": "2026-11-15",
      "week_id": "2026-W46",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i210244481",
      "intervals_url": "https://intervals.icu/activities/i210244481",
      "planned": null,
      "executed": {
        "duration_min": 121,
        "np_w": null,
        "avg_w": null,
        "kj": 245,
        "hr_avg": 141,
        "hr_max": 161,
        "tss": 85,
        "distance_m": 52606,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-17-bike-endurance-i211217915",
      "date": "2026-11-17",
      "week_id": "2026-W47",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i211217915",
      "intervals_url": "https://intervals.icu/activities/i211217915",
      "planned": null,
      "executed": {
        "duration_min": 61,
        "np_w": null,
        "avg_w": null,
        "kj": 125,
        "hr_avg": 142,
        "hr_max": 172,
        "tss": 49,
        "distance_m": 26123,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-18-run-easy-i211503180",
      "date": "2026-11-18",
      "week_id": "2026-W47",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 5 : 2x(10'/",
      "intervals_id": "i211503180",
      "intervals_url": "https://intervals.icu/activities/i211503180",
      "planned": null,
      "executed": {
        "duration_min": 32,
        "np_w": null,
        "avg_w": null,
        "kj": 84,
        "hr_avg": 142,
        "hr_max": 175,
        "tss": 22,
        "distance_m": 5673,
        "cadence": 74,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 5 : 2x(10'/"
    },
    {
      "id": "2026-11-20-run-easy-i212351684",
      "date": "2026-11-20",
      "week_id": "2026-W47",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course-marche étape 5 : 2x(10'/",
      "intervals_id": "i212351684",
      "intervals_url": "https://intervals.icu/activities/i212351684",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 75,
        "hr_avg": 142,
        "hr_max": 166,
        "tss": 22,
        "distance_m": 4992,
        "cadence": 79,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course-marche étape 5 : 2x(10'/"
    },
    {
      "id": "2026-11-21-bike-endurance-i212723950",
      "date": "2026-11-21",
      "week_id": "2026-W47",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i212723950",
      "intervals_url": "https://intervals.icu/activities/i212723950",
      "planned": null,
      "executed": {
        "duration_min": 111,
        "np_w": null,
        "avg_w": null,
        "kj": 240,
        "hr_avg": 146,
        "hr_max": 174,
        "tss": 95,
        "distance_m": 49989,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-11-22-bike-endurance-i213149755",
      "date": "2026-11-22",
      "week_id": "2026-W47",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Sortie longue Z2 2h30",
      "intervals_id": "i213149755",
      "intervals_url": "https://intervals.icu/activities/i213149755",
      "planned": null,
      "executed": {
        "duration_min": 169,
        "np_w": null,
        "avg_w": null,
        "kj": 337,
        "hr_avg": 133,
        "hr_max": 162,
        "tss": 117,
        "distance_m": 71170,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Sortie longue Z2 2h30"
    },
    {
      "id": "2026-11-24-bike-indoor-i213936887",
      "date": "2026-11-24",
      "week_id": "2026-W48",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 + sprints 60'",
      "intervals_id": "i213936887",
      "intervals_url": "https://intervals.icu/activities/i213936887",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": 120,
        "hr_avg": 134,
        "hr_max": 155,
        "tss": 40,
        "distance_m": 23764,
        "cadence": 85,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 + sprints 60'"
    },
    {
      "id": "2026-11-25-run-easy-i214377548",
      "date": "2026-11-25",
      "week_id": "2026-W48",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 20' continu + Renfo A",
      "intervals_id": "i214377548",
      "intervals_url": "https://intervals.icu/activities/i214377548",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 73,
        "hr_avg": 138,
        "hr_max": 157,
        "tss": 23,
        "distance_m": 5158,
        "cadence": 78,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 20' continu + Renfo A"
    },
    {
      "id": "2026-11-26-bike-indoor-i214791521",
      "date": "2026-11-26",
      "week_id": "2026-W48",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 + cadence 60'",
      "intervals_id": "i214791521",
      "intervals_url": "https://intervals.icu/activities/i214791521",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": 126,
        "hr_avg": 132,
        "hr_max": 144,
        "tss": 40,
        "distance_m": 20284,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 + cadence 60'"
    },
    {
      "id": "2026-11-27-run-easy-i215204410",
      "date": "2026-11-27",
      "week_id": "2026-W48",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 20' continu + Renfo B",
      "intervals_id": "i215204410",
      "intervals_url": "https://intervals.icu/activities/i215204410",
      "planned": null,
      "executed": {
        "duration_min": 28,
        "np_w": null,
        "avg_w": null,
        "kj": 71,
        "hr_avg": 141,
        "hr_max": 162,
        "tss": 20,
        "distance_m": 4611,
        "cadence": 78,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 20' continu + Renfo B"
    },
    {
      "id": "2026-11-28-bike-indoor-i215596216",
      "date": "2026-11-28",
      "week_id": "2026-W48",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Sortie qualité 1h45 : SS 3x12'",
      "intervals_id": "i215596216",
      "intervals_url": "https://intervals.icu/activities/i215596216",
      "planned": null,
      "executed": {
        "duration_min": 107,
        "np_w": null,
        "avg_w": null,
        "kj": 250,
        "hr_avg": 159,
        "hr_max": 186,
        "tss": 100,
        "distance_m": 56548,
        "cadence": 87,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Sortie qualité 1h45 : SS 3x12'"
    },
    {
      "id": "2026-11-29-bike-indoor-i216243340",
      "date": "2026-11-29",
      "week_id": "2026-W48",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Sortie longue Z2 2h (Zwift, météo)",
      "intervals_id": "i216243340",
      "intervals_url": "https://intervals.icu/activities/i216243340",
      "planned": null,
      "executed": {
        "duration_min": 116,
        "np_w": null,
        "avg_w": null,
        "kj": 245,
        "hr_avg": 138,
        "hr_max": 158,
        "tss": 79,
        "distance_m": 55868,
        "cadence": 91,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Sortie longue Z2 2h (Zwift, météo)"
    },
    {
      "id": "2026-12-01-bike-indoor-i217024917",
      "date": "2026-12-01",
      "week_id": "2026-W49",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 + sprints 60'",
      "intervals_id": "i217024917",
      "intervals_url": "https://intervals.icu/activities/i217024917",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": 119,
        "hr_avg": 138,
        "hr_max": 167,
        "tss": 41,
        "distance_m": 30490,
        "cadence": 89,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 + sprints 60'"
    },
    {
      "id": "2026-12-02-run-easy-i217221158",
      "date": "2026-12-02",
      "week_id": "2026-W49",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 25' continu + Renfo A",
      "intervals_id": "i217221158",
      "intervals_url": "https://intervals.icu/activities/i217221158",
      "planned": null,
      "executed": {
        "duration_min": 33,
        "np_w": null,
        "avg_w": null,
        "kj": 89,
        "hr_avg": 141,
        "hr_max": 159,
        "tss": 26,
        "distance_m": 5794,
        "cadence": 78,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 25' continu + Renfo A"
    },
    {
      "id": "2026-12-03-bike-indoor-i217656855",
      "date": "2026-12-03",
      "week_id": "2026-W49",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 + accélérations 60'",
      "intervals_id": "i217656855",
      "intervals_url": "https://intervals.icu/activities/i217656855",
      "planned": null,
      "executed": {
        "duration_min": 60,
        "np_w": null,
        "avg_w": null,
        "kj": 127,
        "hr_avg": 137,
        "hr_max": 149,
        "tss": 41,
        "distance_m": 24802,
        "cadence": 92,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 + accélérations 60'"
    },
    {
      "id": "2026-12-05-bike-indoor-i218505541",
      "date": "2026-12-05",
      "week_id": "2026-W49",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: SS 2x20 Zwift ERG",
      "intervals_id": "i218505541",
      "intervals_url": "https://intervals.icu/activities/i218505541",
      "planned": null,
      "executed": {
        "duration_min": 79,
        "np_w": null,
        "avg_w": null,
        "kj": 193,
        "hr_avg": 150,
        "hr_max": 167,
        "tss": 80,
        "distance_m": 42175,
        "cadence": 93,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: SS 2x20 Zwift ERG"
    },
    {
      "id": "2026-12-05-run-easy-i218837413",
      "date": "2026-12-05",
      "week_id": "2026-W49",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course facile 20' avec un ami (~",
      "intervals_id": "i218837413",
      "intervals_url": "https://intervals.icu/activities/i218837413",
      "planned": null,
      "executed": {
        "duration_min": 25,
        "np_w": null,
        "avg_w": null,
        "kj": 62,
        "hr_avg": 132,
        "hr_max": 150,
        "tss": 16,
        "distance_m": 4035,
        "cadence": 80,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course facile 20' avec un ami (~"
    },
    {
      "id": "2026-12-06-bike-endurance-i218995169",
      "date": "2026-12-06",
      "week_id": "2026-W49",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i218995169",
      "intervals_url": "https://intervals.icu/activities/i218995169",
      "planned": null,
      "executed": {
        "duration_min": 175,
        "np_w": null,
        "avg_w": null,
        "kj": 348,
        "hr_avg": 133,
        "hr_max": 161,
        "tss": 127,
        "distance_m": 75587,
        "cadence": 88,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-12-08-bike-indoor-i219782396",
      "date": "2026-12-08",
      "week_id": "2026-W50",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 45' (semaine allégée)",
      "intervals_id": "i219782396",
      "intervals_url": "https://intervals.icu/activities/i219782396",
      "planned": null,
      "executed": {
        "duration_min": 45,
        "np_w": null,
        "avg_w": null,
        "kj": 93,
        "hr_avg": 134,
        "hr_max": 148,
        "tss": 29,
        "distance_m": 18892,
        "cadence": 91,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 45' (semaine allégée)"
    },
    {
      "id": "2026-12-12-bike-indoor-i221582285",
      "date": "2026-12-12",
      "week_id": "2026-W50",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "TEST FTP 20 Zwift - 277,5 W (FTP 262)",
      "intervals_id": "i221582285",
      "intervals_url": "https://intervals.icu/activities/i221582285",
      "planned": null,
      "executed": {
        "duration_min": 79,
        "np_w": null,
        "avg_w": null,
        "kj": 201,
        "hr_avg": 154,
        "hr_max": 188,
        "tss": 108,
        "distance_m": 41136,
        "cadence": 86,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- TEST FTP 20 Zwift - 277,5 W (FTP 262)"
    },
    {
      "id": "2026-12-13-bike-indoor-i222297114",
      "date": "2026-12-13",
      "week_id": "2026-W50",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 1h30 Zwift (lendemain du test)",
      "intervals_id": "i222297114",
      "intervals_url": "https://intervals.icu/activities/i222297114",
      "planned": null,
      "executed": {
        "duration_min": 90,
        "np_w": null,
        "avg_w": null,
        "kj": 200,
        "hr_avg": 138,
        "hr_max": 153,
        "tss": 59,
        "distance_m": 44108,
        "cadence": 92,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 1h30 Zwift (lendemain du test)"
    },
    {
      "id": "2026-12-18-run-easy-i224310253",
      "date": "2026-12-18",
      "week_id": "2026-W51",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 25' + renfo minimal",
      "intervals_id": "i224310253",
      "intervals_url": "https://intervals.icu/activities/i224310253",
      "planned": null,
      "executed": {
        "duration_min": 32,
        "np_w": null,
        "avg_w": null,
        "kj": 84,
        "hr_avg": 134,
        "hr_max": 157,
        "tss": 22,
        "distance_m": 5582,
        "cadence": 77,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 25' + renfo minimal"
    },
    {
      "id": "2026-12-19-bike-indoor-i224999040",
      "date": "2026-12-19",
      "week_id": "2026-W51",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Sortie qualité 1h45 : SS 3x15'",
      "intervals_id": "i224999040",
      "intervals_url": "https://intervals.icu/activities/i224999040",
      "planned": null,
      "executed": {
        "duration_min": 81,
        "np_w": null,
        "avg_w": null,
        "kj": 223,
        "hr_avg": 158,
        "hr_max": 177,
        "tss": 89,
        "distance_m": 44042,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Sortie qualité 1h45 : SS 3x15'"
    },
    {
      "id": "2026-12-20-bike-endurance-i225227232",
      "date": "2026-12-20",
      "week_id": "2026-W51",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i225227232",
      "intervals_url": "https://intervals.icu/activities/i225227232",
      "planned": null,
      "executed": {
        "duration_min": 130,
        "np_w": null,
        "avg_w": null,
        "kj": 385,
        "hr_avg": 148,
        "hr_max": 168,
        "tss": 64,
        "distance_m": 60255,
        "cadence": 75,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-12-23-run-easy-i226695607",
      "date": "2026-12-23",
      "week_id": "2026-W52",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 30' avec lignes droites +",
      "intervals_id": "i226695607",
      "intervals_url": "https://intervals.icu/activities/i226695607",
      "planned": null,
      "executed": {
        "duration_min": 34,
        "np_w": null,
        "avg_w": null,
        "kj": 92,
        "hr_avg": 142,
        "hr_max": 171,
        "tss": 28,
        "distance_m": 6149,
        "cadence": 80,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 30' avec lignes droites +"
    },
    {
      "id": "2026-12-24-bike-indoor-i227121726",
      "date": "2026-12-24",
      "week_id": "2026-W52",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Z2 + cadence 70'",
      "intervals_id": "i227121726",
      "intervals_url": "https://intervals.icu/activities/i227121726",
      "planned": null,
      "executed": {
        "duration_min": 71,
        "np_w": null,
        "avg_w": null,
        "kj": 167,
        "hr_avg": 137,
        "hr_max": 153,
        "tss": 53,
        "distance_m": 34500,
        "cadence": 91,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Z2 + cadence 70'"
    },
    {
      "id": "2026-12-26-bike-indoor-i227939672",
      "date": "2026-12-26",
      "week_id": "2026-W52",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Sortie qualité 1h20 : seuil 3x10'",
      "intervals_id": "i227939672",
      "intervals_url": "https://intervals.icu/activities/i227939672",
      "planned": null,
      "executed": {
        "duration_min": 73,
        "np_w": null,
        "avg_w": null,
        "kj": 197,
        "hr_avg": 157,
        "hr_max": 182,
        "tss": 81,
        "distance_m": 36380,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Sortie qualité 1h20 : seuil 3x10'"
    },
    {
      "id": "2026-12-27-bike-endurance-i228511796",
      "date": "2026-12-27",
      "week_id": "2026-W52",
      "sport": "bike",
      "type": "endurance",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Cyclisme",
      "intervals_id": "i228511796",
      "intervals_url": "https://intervals.icu/activities/i228511796",
      "planned": null,
      "executed": {
        "duration_min": 164,
        "np_w": null,
        "avg_w": null,
        "kj": 534,
        "hr_avg": 146,
        "hr_max": 172,
        "tss": 133,
        "distance_m": 74753,
        "cadence": 8,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Cyclisme"
    },
    {
      "id": "2026-12-28-run-easy-i228709478",
      "date": "2026-12-28",
      "week_id": "2026-W53",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course facile 32' + renfo minima",
      "intervals_id": "i228709478",
      "intervals_url": "https://intervals.icu/activities/i228709478",
      "planned": null,
      "executed": {
        "duration_min": 35,
        "np_w": null,
        "avg_w": null,
        "kj": 94,
        "hr_avg": 141,
        "hr_max": 160,
        "tss": 28,
        "distance_m": 6128,
        "cadence": 79,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course facile 32' + renfo minima"
    },
    {
      "id": "2026-12-30-bike-indoor-i229733284",
      "date": "2026-12-30",
      "week_id": "2026-W53",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Qualité Zwift 75' : seuil 3x8'",
      "intervals_id": "i229733284",
      "intervals_url": "https://intervals.icu/activities/i229733284",
      "planned": null,
      "executed": {
        "duration_min": 75,
        "np_w": null,
        "avg_w": null,
        "kj": 197,
        "hr_avg": 146,
        "hr_max": 170,
        "tss": 78,
        "distance_m": 39064,
        "cadence": 90,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Qualité Zwift 75' : seuil 3x8'"
    },
    {
      "id": "2027-01-01-run-easy-i230727059",
      "date": "2027-01-01",
      "week_id": "2026-W53",
      "sport": "run",
      "type": "easy",
      "type_log": "Course a pied",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Vorst - Course 28' avec lignes droites +",
      "intervals_id": "i230727059",
      "intervals_url": "https://intervals.icu/activities/i230727059",
      "planned": null,
      "executed": {
        "duration_min": 35,
        "np_w": null,
        "avg_w": null,
        "kj": 101,
        "hr_avg": 147,
        "hr_max": 172,
        "tss": 33,
        "distance_m": 6691,
        "cadence": 83,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Vorst - Course 28' avec lignes droites +"
    },
    {
      "id": "2027-01-02-bike-indoor-i231220764",
      "date": "2027-01-02",
      "week_id": "2026-W53",
      "sport": "bike",
      "type": "indoor",
      "type_log": "Velo",
      "status": "done",
      "source": "intervals_icu",
      "strava_activity_name": "Zwift - Intervals icu: Sortie qualité Zwift 1h25 : SS 2x20'",
      "intervals_id": "i231220764",
      "intervals_url": "https://intervals.icu/activities/i231220764",
      "planned": null,
      "executed": {
        "duration_min": 85,
        "np_w": null,
        "avg_w": null,
        "kj": 229,
        "hr_avg": 155,
        "hr_max": 177,
        "tss": 90,
        "distance_m": 40792,
        "cadence": 92,
        "subjective": {
          "rpe": null,
          "feel": null,
          "legs": null,
          "mental": null,
          "knee_0_3": null,
          "ankle_0_3": null
        },
        "recovery": {
          "sleep_raw": null,
          "hrv_ms": null,
          "body_battery": null
        },
        "nutrition": {
          "carbs_g": null
        }
      },
      "notes": "Importe depuis Intervals.icu -- Zwift - Intervals icu: Sortie qualité Zwift 1h25 : SS 2x20'"
    }
  ],
  "wellness": {
    "2026-05-28": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 2471,
      "hrv_ms": null,
      "ctl": 17.5,
      "atl": 0.7,
      "tsb": 16.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-29": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 28140,
      "sleep_h": 7.8,
      "sleep_score": null,
      "steps": 11413,
      "hrv_ms": null,
      "ctl": 17.0,
      "atl": 0.6,
      "tsb": 16.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-30": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": 16260,
      "sleep_h": 4.5,
      "sleep_score": null,
      "steps": 12124,
      "hrv_ms": null,
      "ctl": 16.6,
      "atl": 0.5,
      "tsb": 16.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-31": {
      "weight": null,
      "resting_hr": 63,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 8390,
      "hrv_ms": null,
      "ctl": 16.3,
      "atl": 0.4,
      "tsb": 15.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-01": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 33420,
      "sleep_h": 9.3,
      "sleep_score": null,
      "steps": 5731,
      "hrv_ms": null,
      "ctl": 15.9,
      "atl": 0.4,
      "tsb": 15.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-02": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 26940,
      "sleep_h": 7.5,
      "sleep_score": null,
      "steps": 4856,
      "hrv_ms": null,
      "ctl": 16.0,
      "atl": 3.0,
      "tsb": 13.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-03": {
      "weight": null,
      "resting_hr": 60,
      "sleep_secs": 26220,
      "sleep_h": 7.3,
      "sleep_score": null,
      "steps": 2280,
      "hrv_ms": null,
      "ctl": 15.6,
      "atl": 2.6,
      "tsb": 13.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-04": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 24480,
      "sleep_h": 6.8,
      "sleep_score": null,
      "steps": 18826,
      "hrv_ms": null,
      "ctl": 16.5,
      "atl": 9.7,
      "tsb": 6.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-05": {
      "weight": null,
      "resting_hr": 65,
      "sleep_secs": 27240,
      "sleep_h": 7.6,
      "sleep_score": null,
      "steps": 4061,
      "hrv_ms": null,
      "ctl": 16.2,
      "atl": 8.8,
      "tsb": 7.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-06": {
      "weight": null,
      "resting_hr": 64,
      "sleep_secs": 22860,
      "sleep_h": 6.3,
      "sleep_score": null,
      "steps": 2476,
      "hrv_ms": null,
      "ctl": 17.3,
      "atl": 16.0,
      "tsb": 1.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-07": {
      "weight": null,
      "resting_hr": 65,
      "sleep_secs": 22320,
      "sleep_h": 6.2,
      "sleep_score": null,
      "steps": 11471,
      "hrv_ms": null,
      "ctl": 17.2,
      "atl": 15.6,
      "tsb": 1.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-08": {
      "weight": null,
      "resting_hr": 63,
      "sleep_secs": 24420,
      "sleep_h": 6.8,
      "sleep_score": null,
      "steps": 6809,
      "hrv_ms": null,
      "ctl": 16.8,
      "atl": 13.5,
      "tsb": 3.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-09": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 29280,
      "sleep_h": 8.1,
      "sleep_score": null,
      "steps": 2569,
      "hrv_ms": null,
      "ctl": 19.0,
      "atl": 26.1,
      "tsb": -7.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-10": {
      "weight": null,
      "resting_hr": 65,
      "sleep_secs": 28740,
      "sleep_h": 8.0,
      "sleep_score": null,
      "steps": 3076,
      "hrv_ms": null,
      "ctl": 18.8,
      "atl": 24.0,
      "tsb": -5.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-11": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 27000,
      "sleep_h": 7.5,
      "sleep_score": null,
      "steps": 5575,
      "hrv_ms": null,
      "ctl": 18.6,
      "atl": 22.2,
      "tsb": -3.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-12": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 19080,
      "sleep_h": 5.3,
      "sleep_score": null,
      "steps": 5769,
      "hrv_ms": null,
      "ctl": 20.2,
      "atl": 31.0,
      "tsb": -10.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-13": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 26880,
      "sleep_h": 7.5,
      "sleep_score": null,
      "steps": 6454,
      "hrv_ms": null,
      "ctl": 21.6,
      "atl": 37.5,
      "tsb": -15.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-14": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 25020,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 10524,
      "hrv_ms": null,
      "ctl": 23.2,
      "atl": 44.4,
      "tsb": -21.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-15": {
      "weight": null,
      "resting_hr": 63,
      "sleep_secs": 26580,
      "sleep_h": 7.4,
      "sleep_score": null,
      "steps": 2564,
      "hrv_ms": null,
      "ctl": 23.0,
      "atl": 40.2,
      "tsb": -17.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-16": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 4594,
      "hrv_ms": null,
      "ctl": 22.4,
      "atl": 34.8,
      "tsb": -12.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-17": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 26640,
      "sleep_h": 7.4,
      "sleep_score": null,
      "steps": 4240,
      "hrv_ms": null,
      "ctl": 23.8,
      "atl": 41.1,
      "tsb": -17.3,
      "soreness": 1,
      "fatigue": 1,
      "mood": 2
    },
    "2026-03-19": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 40.2,
      "atl": 34.5,
      "tsb": 5.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-20": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 39.7,
      "atl": 32.3,
      "tsb": 7.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-21": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 38.8,
      "atl": 28.0,
      "tsb": 10.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-22": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 39.6,
      "atl": 34.2,
      "tsb": 5.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-23": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 38.9,
      "atl": 30.9,
      "tsb": 8.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-24": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 39.2,
      "atl": 33.7,
      "tsb": 5.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-25": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 38.6,
      "atl": 31.4,
      "tsb": 7.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-26": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 38.0,
      "atl": 28.7,
      "tsb": 9.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-27": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 38.0,
      "atl": 30.0,
      "tsb": 8.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-28": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 37.1,
      "atl": 26.0,
      "tsb": 11.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-29": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 37.7,
      "atl": 31.0,
      "tsb": 6.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-30": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 37.1,
      "atl": 28.0,
      "tsb": 9.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-03-31": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 36.2,
      "atl": 24.3,
      "tsb": 11.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-01": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.5,
      "atl": 22.0,
      "tsb": 13.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-02": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.8,
      "atl": 19.6,
      "tsb": 15.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-03": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.2,
      "atl": 18.5,
      "tsb": 15.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-04": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.5,
      "atl": 22.0,
      "tsb": 12.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-05": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 33.6,
      "atl": 19.1,
      "tsb": 14.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-06": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 33.4,
      "atl": 19.5,
      "tsb": 13.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-07": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.7,
      "atl": 17.4,
      "tsb": 15.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-08": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.1,
      "atl": 16.0,
      "tsb": 16.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-09": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.7,
      "atl": 21.7,
      "tsb": 11.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-10": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.2,
      "atl": 20.4,
      "tsb": 11.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-11": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.1,
      "atl": 38.1,
      "tsb": -3.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-12": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.8,
      "atl": 36.3,
      "tsb": -1.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-13": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.0,
      "atl": 31.5,
      "tsb": 2.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-14": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 33.3,
      "atl": 28.0,
      "tsb": 5.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-15": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.5,
      "atl": 24.3,
      "tsb": 8.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-16": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.0,
      "atl": 22.2,
      "tsb": 9.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-17": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 31.4,
      "atl": 20.5,
      "tsb": 11.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-18": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 36.9,
      "atl": 52.7,
      "tsb": -15.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-19": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 36.0,
      "atl": 45.7,
      "tsb": -9.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-20": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.2,
      "atl": 39.6,
      "tsb": -4.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-21": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 36.1,
      "atl": 44.2,
      "tsb": -8.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-22": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.9,
      "atl": 42.2,
      "tsb": -6.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-23": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.1,
      "atl": 36.6,
      "tsb": -1.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-24": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.0,
      "atl": 36.0,
      "tsb": -1.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-25": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.2,
      "atl": 31.2,
      "tsb": 3.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-26": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 35.2,
      "atl": 37.1,
      "tsb": -2.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-27": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.7,
      "atl": 34.1,
      "tsb": 0.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-28": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 34.7,
      "atl": 34.5,
      "tsb": 0.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-29": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 33.9,
      "atl": 29.9,
      "tsb": 4.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-04-30": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 33.1,
      "atl": 25.9,
      "tsb": 7.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-01": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 32.3,
      "atl": 22.4,
      "tsb": 9.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-02": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 31.6,
      "atl": 19.5,
      "tsb": 12.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-03": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 30.8,
      "atl": 16.9,
      "tsb": 14.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-04": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 30.1,
      "atl": 14.6,
      "tsb": 15.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-05": {
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 29.4,
      "atl": 12.7,
      "tsb": 16.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-06": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 29.5,
      "atl": 15.4,
      "tsb": 14.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-07": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 28.8,
      "atl": 13.3,
      "tsb": 15.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-08": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 28.1,
      "atl": 11.6,
      "tsb": 16.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-09": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 27.4,
      "atl": 10.0,
      "tsb": 17.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-10": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 26.8,
      "atl": 8.7,
      "tsb": 18.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-11": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 26.2,
      "atl": 7.5,
      "tsb": 18.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-12": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 25.6,
      "atl": 6.5,
      "tsb": 19.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-13": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 25.0,
      "atl": 5.7,
      "tsb": 19.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-14": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 24.4,
      "atl": 4.9,
      "tsb": 19.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-15": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 23.8,
      "atl": 4.3,
      "tsb": 19.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-16": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 23.2,
      "atl": 3.7,
      "tsb": 19.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-17": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 22.7,
      "atl": 3.2,
      "tsb": 19.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-18": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 22.2,
      "atl": 2.8,
      "tsb": 19.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-19": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 21.6,
      "atl": 2.4,
      "tsb": 19.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-20": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 21.1,
      "atl": 2.1,
      "tsb": 19.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-21": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 20.6,
      "atl": 1.8,
      "tsb": 18.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-22": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 20.1,
      "atl": 1.6,
      "tsb": 18.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-23": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 19.7,
      "atl": 1.4,
      "tsb": 18.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-24": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 19.2,
      "atl": 1.2,
      "tsb": 18.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-25": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.8,
      "atl": 1.0,
      "tsb": 17.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-26": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.3,
      "atl": 0.9,
      "tsb": 17.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-05-27": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 17.9,
      "atl": 0.8,
      "tsb": 17.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-18": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 25320,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 2556,
      "hrv_ms": null,
      "ctl": 25.1,
      "atl": 45.9,
      "tsb": -20.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-19": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": 28740,
      "sleep_h": 8.0,
      "sleep_score": null,
      "steps": 6688,
      "hrv_ms": null,
      "ctl": 26.0,
      "atl": 48.3,
      "tsb": -22.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-20": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 25260,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 8224,
      "hrv_ms": null,
      "ctl": 25.4,
      "atl": 41.9,
      "tsb": -16.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-21": {
      "weight": null,
      "resting_hr": 64,
      "sleep_secs": 24960,
      "sleep_h": 6.9,
      "sleep_score": null,
      "steps": 9753,
      "hrv_ms": null,
      "ctl": 29.1,
      "atl": 60.7,
      "tsb": -31.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-22": {
      "weight": null,
      "resting_hr": 60,
      "sleep_secs": 27120,
      "sleep_h": 7.5,
      "sleep_score": null,
      "steps": 3634,
      "hrv_ms": null,
      "ctl": 29.5,
      "atl": 58.8,
      "tsb": -29.3,
      "soreness": 1,
      "fatigue": 1,
      "mood": 2
    },
    "2026-06-23": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 29160,
      "sleep_h": 8.1,
      "sleep_score": null,
      "steps": 5115,
      "hrv_ms": null,
      "ctl": 28.8,
      "atl": 51.0,
      "tsb": -22.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-24": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 25860,
      "sleep_h": 7.2,
      "sleep_score": null,
      "steps": 4186,
      "hrv_ms": null,
      "ctl": 28.1,
      "atl": 44.2,
      "tsb": -16.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-25": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 30540,
      "sleep_h": 8.5,
      "sleep_score": null,
      "steps": 6138,
      "hrv_ms": null,
      "ctl": 27.5,
      "atl": 38.3,
      "tsb": -10.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-26": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 20580,
      "sleep_h": 5.7,
      "sleep_score": null,
      "steps": 4832,
      "hrv_ms": null,
      "ctl": 28.4,
      "atl": 42.0,
      "tsb": -13.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-27": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 16320,
      "sleep_h": 4.5,
      "sleep_score": null,
      "steps": 3837,
      "hrv_ms": null,
      "ctl": 27.7,
      "atl": 36.4,
      "tsb": -8.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-28": {
      "weight": null,
      "resting_hr": 52,
      "sleep_secs": 30480,
      "sleep_h": 8.5,
      "sleep_score": null,
      "steps": 6575,
      "hrv_ms": null,
      "ctl": 27.1,
      "atl": 31.6,
      "tsb": -4.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-29": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 26640,
      "sleep_h": 7.4,
      "sleep_score": null,
      "steps": 8691,
      "hrv_ms": null,
      "ctl": 26.4,
      "atl": 27.4,
      "tsb": -1.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-06-30": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 24360,
      "sleep_h": 6.8,
      "sleep_score": null,
      "steps": 13001,
      "hrv_ms": null,
      "ctl": 25.8,
      "atl": 23.7,
      "tsb": 2.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-01": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 22560,
      "sleep_h": 6.3,
      "sleep_score": null,
      "steps": 10088,
      "hrv_ms": null,
      "ctl": 25.2,
      "atl": 20.6,
      "tsb": 4.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-02": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 24240,
      "sleep_h": 6.7,
      "sleep_score": null,
      "steps": 10026,
      "hrv_ms": null,
      "ctl": 24.6,
      "atl": 17.8,
      "tsb": 6.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-03": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 22920,
      "sleep_h": 6.4,
      "sleep_score": null,
      "steps": 10260,
      "hrv_ms": null,
      "ctl": 24.0,
      "atl": 15.5,
      "tsb": 8.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-04": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 23.5,
      "atl": 13.4,
      "tsb": 10.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-05": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 7537,
      "hrv_ms": null,
      "ctl": 22.9,
      "atl": 11.6,
      "tsb": 11.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-06": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": 18660,
      "sleep_h": 5.2,
      "sleep_score": null,
      "steps": 11638,
      "hrv_ms": null,
      "ctl": 22.4,
      "atl": 10.1,
      "tsb": 12.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-07": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 21240,
      "sleep_h": 5.9,
      "sleep_score": null,
      "steps": 9376,
      "hrv_ms": null,
      "ctl": 21.8,
      "atl": 8.7,
      "tsb": 13.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-08": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 25320,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 1214,
      "hrv_ms": null,
      "ctl": 21.3,
      "atl": 7.6,
      "tsb": 13.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-09": {
      "weight": null,
      "resting_hr": 67,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 1689,
      "hrv_ms": null,
      "ctl": 20.8,
      "atl": 6.6,
      "tsb": 14.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-10": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 20.1,
      "atl": 5.4,
      "tsb": 14.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-11": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 1574,
      "hrv_ms": null,
      "ctl": 19.6,
      "atl": 4.7,
      "tsb": 14.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-12": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 32160,
      "sleep_h": 8.9,
      "sleep_score": null,
      "steps": 4861,
      "hrv_ms": null,
      "ctl": 19.4,
      "atl": 4.3,
      "tsb": 15.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-13": {
      "weight": null,
      "resting_hr": 60,
      "sleep_secs": 23880,
      "sleep_h": 6.6,
      "sleep_score": null,
      "steps": 9351,
      "hrv_ms": null,
      "ctl": 18.7,
      "atl": 3.5,
      "tsb": 15.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-14": {
      "weight": null,
      "resting_hr": 67,
      "sleep_secs": 24120,
      "sleep_h": 6.7,
      "sleep_score": null,
      "steps": 9578,
      "hrv_ms": null,
      "ctl": 18.3,
      "atl": 3.1,
      "tsb": 15.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-15": {
      "weight": null,
      "resting_hr": 72,
      "sleep_secs": 22200,
      "sleep_h": 6.2,
      "sleep_score": null,
      "steps": 11440,
      "hrv_ms": null,
      "ctl": 18.1,
      "atl": 2.8,
      "tsb": 15.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-16": {
      "weight": null,
      "resting_hr": 66,
      "sleep_secs": 25260,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 7070,
      "hrv_ms": null,
      "ctl": 17.6,
      "atl": 2.4,
      "tsb": 15.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-17": {
      "weight": null,
      "resting_hr": 72,
      "sleep_secs": 25020,
      "sleep_h": 7.0,
      "sleep_score": null,
      "steps": 183,
      "hrv_ms": null,
      "ctl": 17.2,
      "atl": 2.1,
      "tsb": 15.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-18": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.6,
      "atl": 1.7,
      "tsb": 14.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-19": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.4,
      "atl": 1.6,
      "tsb": 14.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-20": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.0,
      "atl": 1.4,
      "tsb": 14.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-21": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.6,
      "atl": 1.2,
      "tsb": 14.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-22": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.3,
      "atl": 1.0,
      "tsb": 14.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-23": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 14.9,
      "atl": 0.9,
      "tsb": 14.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-24": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 14.6,
      "atl": 0.8,
      "tsb": 13.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-25": {
      "weight": null,
      "resting_hr": 68,
      "sleep_secs": 23220,
      "sleep_h": 6.5,
      "sleep_score": null,
      "steps": 4898,
      "hrv_ms": null,
      "ctl": 14.2,
      "atl": 0.7,
      "tsb": 13.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-26": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 13119,
      "hrv_ms": null,
      "ctl": 13.9,
      "atl": 0.6,
      "tsb": 13.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-27": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 31500,
      "sleep_h": 8.8,
      "sleep_score": null,
      "steps": 1108,
      "hrv_ms": null,
      "ctl": 13.6,
      "atl": 0.5,
      "tsb": 13.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-28": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.2,
      "atl": 0.4,
      "tsb": 12.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-29": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.9,
      "atl": 0.4,
      "tsb": 12.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-30": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.6,
      "atl": 0.3,
      "tsb": 12.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-07-31": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.3,
      "atl": 0.3,
      "tsb": 12.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-01": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.0,
      "atl": 0.2,
      "tsb": 11.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-02": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 11.8,
      "atl": 0.2,
      "tsb": 11.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-03": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 11.5,
      "atl": 0.2,
      "tsb": 11.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-04": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.4,
      "atl": 6.8,
      "tsb": 5.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-05": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.1,
      "atl": 5.9,
      "tsb": 6.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-06": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.7,
      "atl": 15.8,
      "tsb": -2.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-07": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.4,
      "atl": 13.7,
      "tsb": -0.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-08": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.1,
      "atl": 11.9,
      "tsb": 1.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-09": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.6,
      "atl": 26.4,
      "tsb": -10.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-10": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.2,
      "atl": 22.9,
      "tsb": -7.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-11": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 17.0,
      "atl": 31.7,
      "tsb": -14.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-12": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.6,
      "atl": 27.5,
      "tsb": -10.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-13": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.1,
      "atl": 34.9,
      "tsb": -16.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-14": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 17.7,
      "atl": 30.2,
      "tsb": -12.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-15": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 19.5,
      "atl": 39.0,
      "tsb": -19.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-16": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 21.8,
      "atl": 49.4,
      "tsb": -27.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-17": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 21.3,
      "atl": 42.8,
      "tsb": -21.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-18": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 20.8,
      "atl": 37.1,
      "tsb": -16.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-19": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 20.3,
      "atl": 32.2,
      "tsb": -11.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-20": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 19.9,
      "atl": 27.9,
      "tsb": -8.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-21": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 19.4,
      "atl": 24.2,
      "tsb": -4.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-22": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.9,
      "atl": 20.9,
      "tsb": -2.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-23": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.5,
      "atl": 18.2,
      "tsb": 0.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-24": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 18.1,
      "atl": 15.7,
      "tsb": 2.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-25": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 17.6,
      "atl": 13.6,
      "tsb": 4.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-26": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 17.2,
      "atl": 11.8,
      "tsb": 5.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-27": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.8,
      "atl": 10.3,
      "tsb": 6.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-28": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.4,
      "atl": 8.9,
      "tsb": 7.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-29": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 16.0,
      "atl": 7.7,
      "tsb": 8.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-30": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.6,
      "atl": 6.7,
      "tsb": 9.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-08-31": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 15.3,
      "atl": 5.8,
      "tsb": 9.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-01": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 14.9,
      "atl": 5.0,
      "tsb": 9.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-02": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 14.6,
      "atl": 4.4,
      "tsb": 10.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-03": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 14.2,
      "atl": 3.8,
      "tsb": 10.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-04": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.9,
      "atl": 3.3,
      "tsb": 10.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-05": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.6,
      "atl": 2.8,
      "tsb": 10.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-06": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 13.2,
      "atl": 2.5,
      "tsb": 10.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-07": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.9,
      "atl": 2.1,
      "tsb": 10.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-08": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.6,
      "atl": 1.8,
      "tsb": 10.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-09": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.3,
      "atl": 1.6,
      "tsb": 10.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-10": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 12.0,
      "atl": 1.4,
      "tsb": 10.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-11": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 11.8,
      "atl": 1.2,
      "tsb": 10.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-12": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 11.5,
      "atl": 1.0,
      "tsb": 10.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-13": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 11.2,
      "atl": 0.9,
      "tsb": 10.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-14": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 10.9,
      "atl": 0.8,
      "tsb": 10.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-15": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 10.7,
      "atl": 0.7,
      "tsb": 10.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-16": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 10.4,
      "atl": 0.6,
      "tsb": 9.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-17": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 10.2,
      "atl": 0.5,
      "tsb": 9.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-18": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 10.0,
      "atl": 0.4,
      "tsb": 9.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-19": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 9.7,
      "atl": 0.4,
      "tsb": 9.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-20": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 9.5,
      "atl": 0.3,
      "tsb": 9.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-21": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 9.3,
      "atl": 0.3,
      "tsb": 9.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-22": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 9.0,
      "atl": 0.2,
      "tsb": 8.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-23": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.8,
      "atl": 0.2,
      "tsb": 8.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-24": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.6,
      "atl": 0.2,
      "tsb": 8.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-25": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.4,
      "atl": 0.2,
      "tsb": 8.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-26": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.2,
      "atl": 0.1,
      "tsb": 8.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-27": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.0,
      "atl": 0.1,
      "tsb": 7.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-28": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.8,
      "atl": 0.1,
      "tsb": 7.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-29": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.7,
      "atl": 0.1,
      "tsb": 7.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-09-30": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.5,
      "atl": 0.1,
      "tsb": 7.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-01": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.3,
      "atl": 0.1,
      "tsb": 7.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-02": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.1,
      "atl": 0.1,
      "tsb": 7.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-03": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 7.0,
      "atl": 0.1,
      "tsb": 6.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-04": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 6.8,
      "atl": 0.0,
      "tsb": 6.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-05": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 6.6,
      "atl": 0.0,
      "tsb": 6.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-06": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 6.5,
      "atl": 0.0,
      "tsb": 6.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-07": {
      "weight": 70.0,
      "resting_hr": 70,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 1963,
      "hrv_ms": null,
      "ctl": 8.0,
      "atl": 9.7,
      "tsb": -1.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-08": {
      "weight": null,
      "resting_hr": 67,
      "sleep_secs": 21840,
      "sleep_h": 6.1,
      "sleep_score": 76.0,
      "steps": 2827,
      "hrv_ms": null,
      "ctl": 8.5,
      "atl": 11.9,
      "tsb": -3.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-09": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 23820,
      "sleep_h": 6.6,
      "sleep_score": 80.0,
      "steps": 5676,
      "hrv_ms": null,
      "ctl": 8.3,
      "atl": 10.3,
      "tsb": -2.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-10": {
      "weight": null,
      "resting_hr": null,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": null,
      "hrv_ms": null,
      "ctl": 8.1,
      "atl": 9.0,
      "tsb": -0.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-11": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 2549,
      "hrv_ms": null,
      "ctl": 7.9,
      "atl": 7.8,
      "tsb": 0.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-12": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 22740,
      "sleep_h": 6.3,
      "sleep_score": 78.0,
      "steps": 6452,
      "hrv_ms": null,
      "ctl": 7.7,
      "atl": 6.7,
      "tsb": 1.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-13": {
      "weight": null,
      "resting_hr": 52,
      "sleep_secs": 27360,
      "sleep_h": 7.6,
      "sleep_score": 86.0,
      "steps": 4249,
      "hrv_ms": null,
      "ctl": 8.8,
      "atl": 13.3,
      "tsb": -4.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-14": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 28320,
      "sleep_h": 7.9,
      "sleep_score": 88.0,
      "steps": 5606,
      "hrv_ms": null,
      "ctl": 8.6,
      "atl": 11.5,
      "tsb": -2.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-15": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 29940,
      "sleep_h": 8.3,
      "sleep_score": 91.0,
      "steps": 2066,
      "hrv_ms": null,
      "ctl": 8.4,
      "atl": 10.0,
      "tsb": -1.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-16": {
      "weight": null,
      "resting_hr": 72,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 91,
      "hrv_ms": null,
      "ctl": 8.2,
      "atl": 8.7,
      "tsb": -0.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-17": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 5681,
      "hrv_ms": null,
      "ctl": 12.7,
      "atl": 34.1,
      "tsb": -21.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-18": {
      "weight": 74.0,
      "resting_hr": 57,
      "sleep_secs": 33420,
      "sleep_h": 9.3,
      "sleep_score": 78.0,
      "steps": 9881,
      "hrv_ms": null,
      "ctl": 13.9,
      "atl": 37.6,
      "tsb": -23.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-19": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 26340,
      "sleep_h": 7.3,
      "sleep_score": 83.0,
      "steps": 9298,
      "hrv_ms": null,
      "ctl": 13.5,
      "atl": 32.6,
      "tsb": -19.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-20": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 26100,
      "sleep_h": 7.2,
      "sleep_score": 86.0,
      "steps": 8089,
      "hrv_ms": null,
      "ctl": 14.3,
      "atl": 34.2,
      "tsb": -20.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-21": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 23820,
      "sleep_h": 6.6,
      "sleep_score": 76.0,
      "steps": 4409,
      "hrv_ms": null,
      "ctl": 14.2,
      "atl": 31.1,
      "tsb": -16.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-22": {
      "weight": 74.4,
      "resting_hr": 57,
      "sleep_secs": 25920,
      "sleep_h": 7.2,
      "sleep_score": 83.0,
      "steps": 4105,
      "hrv_ms": null,
      "ctl": 14.9,
      "atl": 32.8,
      "tsb": -18.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-23": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 21420,
      "sleep_h": 6.0,
      "sleep_score": 77.0,
      "steps": 7424,
      "hrv_ms": null,
      "ctl": 14.5,
      "atl": 28.5,
      "tsb": -13.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-24": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 31140,
      "sleep_h": 8.7,
      "sleep_score": 81.0,
      "steps": 6539,
      "hrv_ms": null,
      "ctl": 16.2,
      "atl": 36.0,
      "tsb": -19.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-25": {
      "weight": 73.7,
      "resting_hr": 57,
      "sleep_secs": 34920,
      "sleep_h": 9.7,
      "sleep_score": 79.0,
      "steps": 6191,
      "hrv_ms": null,
      "ctl": 18.0,
      "atl": 43.7,
      "tsb": -25.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-26": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 25860,
      "sleep_h": 7.2,
      "sleep_score": 78.0,
      "steps": 7738,
      "hrv_ms": null,
      "ctl": 17.6,
      "atl": 37.9,
      "tsb": -20.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-27": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 26400,
      "sleep_h": 7.3,
      "sleep_score": 82.0,
      "steps": 7608,
      "hrv_ms": null,
      "ctl": 18.3,
      "atl": 39.0,
      "tsb": -20.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-28": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 28200,
      "sleep_h": 7.8,
      "sleep_score": 80.0,
      "steps": 9180,
      "hrv_ms": null,
      "ctl": 18.2,
      "atl": 35.8,
      "tsb": -17.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-29": {
      "weight": 73.7,
      "resting_hr": 54,
      "sleep_secs": 25074,
      "sleep_h": 7.0,
      "sleep_score": 74.0,
      "steps": 3083,
      "hrv_ms": null,
      "ctl": 18.9,
      "atl": 37.3,
      "tsb": -18.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-30": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 23880,
      "sleep_h": 6.6,
      "sleep_score": 76.0,
      "steps": 5737,
      "hrv_ms": null,
      "ctl": 18.8,
      "atl": 34.3,
      "tsb": -15.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-10-31": {
      "weight": null,
      "resting_hr": 50,
      "sleep_secs": 27180,
      "sleep_h": 7.5,
      "sleep_score": 85.0,
      "steps": 10182,
      "hrv_ms": null,
      "ctl": 20.3,
      "atl": 40.9,
      "tsb": -20.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-01": {
      "weight": null,
      "resting_hr": 62,
      "sleep_secs": 19320,
      "sleep_h": 5.4,
      "sleep_score": 38.0,
      "steps": 4708,
      "hrv_ms": null,
      "ctl": 22.0,
      "atl": 47.7,
      "tsb": -25.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-02": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 26040,
      "sleep_h": 7.2,
      "sleep_score": 83.0,
      "steps": 1745,
      "hrv_ms": null,
      "ctl": 21.5,
      "atl": 41.4,
      "tsb": -19.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-03": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 20220,
      "sleep_h": 5.6,
      "sleep_score": 71.0,
      "steps": 5963,
      "hrv_ms": null,
      "ctl": 22.1,
      "atl": 42.3,
      "tsb": -20.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-04": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 22680,
      "sleep_h": 6.3,
      "sleep_score": 78.0,
      "steps": 8517,
      "hrv_ms": null,
      "ctl": 22.0,
      "atl": 38.9,
      "tsb": -16.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-05": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 19020,
      "sleep_h": 5.3,
      "sleep_score": 67.0,
      "steps": 6479,
      "hrv_ms": null,
      "ctl": 21.5,
      "atl": 33.7,
      "tsb": -12.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-06": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 29400,
      "sleep_h": 8.2,
      "sleep_score": 86.0,
      "steps": 10577,
      "hrv_ms": null,
      "ctl": 21.0,
      "atl": 29.2,
      "tsb": -8.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-07": {
      "weight": null,
      "resting_hr": 64,
      "sleep_secs": 27120,
      "sleep_h": 7.5,
      "sleep_score": 59.0,
      "steps": 8165,
      "hrv_ms": null,
      "ctl": 20.5,
      "atl": 25.3,
      "tsb": -4.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-08": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 29640,
      "sleep_h": 8.2,
      "sleep_score": 85.0,
      "steps": 5742,
      "hrv_ms": null,
      "ctl": 22.5,
      "atl": 35.9,
      "tsb": -13.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-09": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 28380,
      "sleep_h": 7.9,
      "sleep_score": 84.0,
      "steps": 3644,
      "hrv_ms": null,
      "ctl": 21.9,
      "atl": 31.2,
      "tsb": -9.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-10": {
      "weight": null,
      "resting_hr": 63,
      "sleep_secs": 17160,
      "sleep_h": 4.8,
      "sleep_score": 34.0,
      "steps": 5458,
      "hrv_ms": null,
      "ctl": 21.4,
      "atl": 27.0,
      "tsb": -5.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-11": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 25380,
      "sleep_h": 7.0,
      "sleep_score": 79.0,
      "steps": 10589,
      "hrv_ms": null,
      "ctl": 21.3,
      "atl": 25.4,
      "tsb": -4.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-12": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 30660,
      "sleep_h": 8.5,
      "sleep_score": 86.0,
      "steps": 5009,
      "hrv_ms": null,
      "ctl": 20.8,
      "atl": 22.0,
      "tsb": -1.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-13": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 23640,
      "sleep_h": 6.6,
      "sleep_score": 75.0,
      "steps": 9092,
      "hrv_ms": null,
      "ctl": 20.7,
      "atl": 21.2,
      "tsb": -0.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-14": {
      "weight": null,
      "resting_hr": 60,
      "sleep_secs": 31200,
      "sleep_h": 8.7,
      "sleep_score": 88.0,
      "steps": 10541,
      "hrv_ms": null,
      "ctl": 21.9,
      "atl": 28.0,
      "tsb": -6.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-15": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 26868,
      "sleep_h": 7.5,
      "sleep_score": 80.0,
      "steps": 4985,
      "hrv_ms": null,
      "ctl": 23.3,
      "atl": 35.6,
      "tsb": -12.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-16": {
      "weight": 75.4,
      "resting_hr": 60,
      "sleep_secs": 28680,
      "sleep_h": 8.0,
      "sleep_score": 80.0,
      "steps": 5955,
      "hrv_ms": null,
      "ctl": 22.8,
      "atl": 30.8,
      "tsb": -8.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-17": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 24480,
      "sleep_h": 6.8,
      "sleep_score": 79.0,
      "steps": 5711,
      "hrv_ms": null,
      "ctl": 23.4,
      "atl": 33.3,
      "tsb": -9.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-18": {
      "weight": 74.4,
      "resting_hr": 57,
      "sleep_secs": 23940,
      "sleep_h": 6.7,
      "sleep_score": 77.0,
      "steps": 10935,
      "hrv_ms": null,
      "ctl": 23.4,
      "atl": 31.8,
      "tsb": -8.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-19": {
      "weight": 75.1,
      "resting_hr": 58,
      "sleep_secs": 28020,
      "sleep_h": 7.8,
      "sleep_score": 84.0,
      "steps": 4804,
      "hrv_ms": null,
      "ctl": 22.8,
      "atl": 27.5,
      "tsb": -4.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-20": {
      "weight": 74.7,
      "resting_hr": 59,
      "sleep_secs": 25440,
      "sleep_h": 7.1,
      "sleep_score": 84.0,
      "steps": 8467,
      "hrv_ms": null,
      "ctl": 22.8,
      "atl": 26.8,
      "tsb": -4.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-21": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 26220,
      "sleep_h": 7.3,
      "sleep_score": 77.0,
      "steps": 10579,
      "hrv_ms": null,
      "ctl": 24.5,
      "atl": 35.9,
      "tsb": -11.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-22": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 26580,
      "sleep_h": 7.4,
      "sleep_score": 83.0,
      "steps": 1134,
      "hrv_ms": null,
      "ctl": 26.7,
      "atl": 46.7,
      "tsb": -20.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-23": {
      "weight": null,
      "resting_hr": 48,
      "sleep_secs": 23520,
      "sleep_h": 6.5,
      "sleep_score": 82.0,
      "steps": 4909,
      "hrv_ms": null,
      "ctl": 26.1,
      "atl": 40.5,
      "tsb": -14.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-24": {
      "weight": null,
      "resting_hr": 49,
      "sleep_secs": 26760,
      "sleep_h": 7.4,
      "sleep_score": 90.0,
      "steps": 6986,
      "hrv_ms": null,
      "ctl": 26.4,
      "atl": 40.4,
      "tsb": -14.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-25": {
      "weight": 75.0,
      "resting_hr": 50,
      "sleep_secs": 27000,
      "sleep_h": 7.5,
      "sleep_score": 94.0,
      "steps": 7562,
      "hrv_ms": null,
      "ctl": 26.3,
      "atl": 38.1,
      "tsb": -11.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-26": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 25440,
      "sleep_h": 7.1,
      "sleep_score": 88.0,
      "steps": 5193,
      "hrv_ms": null,
      "ctl": 26.6,
      "atl": 38.3,
      "tsb": -11.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-27": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 16020,
      "sleep_h": 4.5,
      "sleep_score": 37.0,
      "steps": 5897,
      "hrv_ms": null,
      "ctl": 26.5,
      "atl": 35.9,
      "tsb": -9.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-28": {
      "weight": null,
      "resting_hr": 52,
      "sleep_secs": 35760,
      "sleep_h": 9.9,
      "sleep_score": 97.0,
      "steps": 6461,
      "hrv_ms": null,
      "ctl": 28.2,
      "atl": 44.4,
      "tsb": -16.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-29": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 25020,
      "sleep_h": 7.0,
      "sleep_score": 72.0,
      "steps": 5513,
      "hrv_ms": null,
      "ctl": 29.4,
      "atl": 49.0,
      "tsb": -19.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-11-30": {
      "weight": null,
      "resting_hr": 52,
      "sleep_secs": 27240,
      "sleep_h": 7.6,
      "sleep_score": 87.0,
      "steps": 5067,
      "hrv_ms": null,
      "ctl": 28.7,
      "atl": 42.5,
      "tsb": -13.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-01": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 27540,
      "sleep_h": 7.7,
      "sleep_score": 94.0,
      "steps": 4450,
      "hrv_ms": null,
      "ctl": 29.0,
      "atl": 42.3,
      "tsb": -13.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-02": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 25920,
      "sleep_h": 7.2,
      "sleep_score": 82.0,
      "steps": 10329,
      "hrv_ms": null,
      "ctl": 28.9,
      "atl": 40.1,
      "tsb": -11.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-03": {
      "weight": 73.5,
      "resting_hr": 56,
      "sleep_secs": 24840,
      "sleep_h": 6.9,
      "sleep_score": 83.0,
      "steps": 4659,
      "hrv_ms": null,
      "ctl": 29.2,
      "atl": 40.2,
      "tsb": -11.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-04": {
      "weight": 74.0,
      "resting_hr": 51,
      "sleep_secs": 29040,
      "sleep_h": 8.1,
      "sleep_score": 85.0,
      "steps": 6119,
      "hrv_ms": null,
      "ctl": 28.5,
      "atl": 34.9,
      "tsb": -6.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-05": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 31380,
      "sleep_h": 8.7,
      "sleep_score": 83.0,
      "steps": 4315,
      "hrv_ms": null,
      "ctl": 30.1,
      "atl": 43.0,
      "tsb": -12.9,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-06": {
      "weight": 73.5,
      "resting_hr": 56,
      "sleep_secs": 25920,
      "sleep_h": 7.2,
      "sleep_score": 85.0,
      "steps": 12774,
      "hrv_ms": null,
      "ctl": 32.4,
      "atl": 54.2,
      "tsb": -21.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-07": {
      "weight": null,
      "resting_hr": 52,
      "sleep_secs": 25500,
      "sleep_h": 7.1,
      "sleep_score": 72.0,
      "steps": 6706,
      "hrv_ms": null,
      "ctl": 31.6,
      "atl": 47.0,
      "tsb": -15.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-08": {
      "weight": 73.7,
      "resting_hr": 52,
      "sleep_secs": 25800,
      "sleep_h": 7.2,
      "sleep_score": 87.0,
      "steps": 10857,
      "hrv_ms": null,
      "ctl": 31.6,
      "atl": 44.6,
      "tsb": -13.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-09": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 27360,
      "sleep_h": 7.6,
      "sleep_score": 82.0,
      "steps": 2425,
      "hrv_ms": null,
      "ctl": 30.8,
      "atl": 38.7,
      "tsb": -7.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-10": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 29760,
      "sleep_h": 8.3,
      "sleep_score": 94.0,
      "steps": 3607,
      "hrv_ms": null,
      "ctl": 30.1,
      "atl": 33.5,
      "tsb": -3.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-11": {
      "weight": null,
      "resting_hr": 51,
      "sleep_secs": 30660,
      "sleep_h": 8.5,
      "sleep_score": 93.0,
      "steps": 2295,
      "hrv_ms": null,
      "ctl": 29.4,
      "atl": 29.1,
      "tsb": 0.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-12": {
      "weight": 73.2,
      "resting_hr": 52,
      "sleep_secs": 29280,
      "sleep_h": 8.1,
      "sleep_score": 94.0,
      "steps": 6365,
      "hrv_ms": null,
      "ctl": 31.2,
      "atl": 39.6,
      "tsb": -8.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-13": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 23400,
      "sleep_h": 6.5,
      "sleep_score": 49.0,
      "steps": 7500,
      "hrv_ms": null,
      "ctl": 31.9,
      "atl": 42.1,
      "tsb": -10.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-14": {
      "weight": 73.3,
      "resting_hr": 54,
      "sleep_secs": 27840,
      "sleep_h": 7.7,
      "sleep_score": 89.0,
      "steps": 2141,
      "hrv_ms": null,
      "ctl": 31.1,
      "atl": 36.5,
      "tsb": -5.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-15": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 4982,
      "hrv_ms": null,
      "ctl": 30.4,
      "atl": 31.7,
      "tsb": -1.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-16": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 22620,
      "sleep_h": 6.3,
      "sleep_score": 77.0,
      "steps": 6691,
      "hrv_ms": null,
      "ctl": 29.7,
      "atl": 27.5,
      "tsb": 2.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-17": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 18360,
      "sleep_h": 5.1,
      "sleep_score": 37.0,
      "steps": 6208,
      "hrv_ms": null,
      "ctl": 29.0,
      "atl": 23.8,
      "tsb": 5.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-18": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 28800,
      "sleep_h": 8.0,
      "sleep_score": 84.0,
      "steps": 10943,
      "hrv_ms": null,
      "ctl": 28.8,
      "atl": 23.6,
      "tsb": 5.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-19": {
      "weight": null,
      "resting_hr": 57,
      "sleep_secs": 33660,
      "sleep_h": 9.3,
      "sleep_score": 79.0,
      "steps": 10806,
      "hrv_ms": null,
      "ctl": 30.2,
      "atl": 32.3,
      "tsb": -2.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-20": {
      "weight": null,
      "resting_hr": 59,
      "sleep_secs": 25440,
      "sleep_h": 7.1,
      "sleep_score": 53.0,
      "steps": 12274,
      "hrv_ms": null,
      "ctl": 31.0,
      "atl": 36.5,
      "tsb": -5.5,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-21": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 19800,
      "sleep_h": 5.5,
      "sleep_score": 29.0,
      "steps": 1943,
      "hrv_ms": null,
      "ctl": 30.3,
      "atl": 31.6,
      "tsb": -1.3,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-22": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 30492,
      "sleep_h": 8.5,
      "sleep_score": 89.0,
      "steps": 5522,
      "hrv_ms": null,
      "ctl": 29.6,
      "atl": 27.4,
      "tsb": 2.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-23": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 22260,
      "sleep_h": 6.2,
      "sleep_score": 72.0,
      "steps": 10350,
      "hrv_ms": null,
      "ctl": 29.6,
      "atl": 27.5,
      "tsb": 2.1,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-24": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 24240,
      "sleep_h": 6.7,
      "sleep_score": 79.0,
      "steps": 4513,
      "hrv_ms": null,
      "ctl": 30.1,
      "atl": 30.9,
      "tsb": -0.8,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-25": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 2827,
      "hrv_ms": null,
      "ctl": 29.4,
      "atl": 26.8,
      "tsb": 2.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-26": {
      "weight": null,
      "resting_hr": 54,
      "sleep_secs": 27900,
      "sleep_h": 7.8,
      "sleep_score": 80.0,
      "steps": 9666,
      "hrv_ms": null,
      "ctl": 30.6,
      "atl": 34.0,
      "tsb": -3.4,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-27": {
      "weight": null,
      "resting_hr": 61,
      "sleep_secs": 24300,
      "sleep_h": 6.8,
      "sleep_score": 57.0,
      "steps": 2370,
      "hrv_ms": null,
      "ctl": 33.0,
      "atl": 47.2,
      "tsb": -14.2,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-28": {
      "weight": null,
      "resting_hr": 56,
      "sleep_secs": 31260,
      "sleep_h": 8.7,
      "sleep_score": 87.0,
      "steps": 14075,
      "hrv_ms": null,
      "ctl": 32.9,
      "atl": 44.6,
      "tsb": -11.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-29": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": 21000,
      "sleep_h": 5.8,
      "sleep_score": 69.0,
      "steps": 11298,
      "hrv_ms": null,
      "ctl": 32.1,
      "atl": 38.7,
      "tsb": -6.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-30": {
      "weight": null,
      "resting_hr": 53,
      "sleep_secs": 25620,
      "sleep_h": 7.1,
      "sleep_score": 78.0,
      "steps": 7972,
      "hrv_ms": null,
      "ctl": 33.2,
      "atl": 43.9,
      "tsb": -10.7,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2026-12-31": {
      "weight": null,
      "resting_hr": 58,
      "sleep_secs": 24300,
      "sleep_h": 6.8,
      "sleep_score": 48.0,
      "steps": 46,
      "hrv_ms": null,
      "ctl": 32.4,
      "atl": 38.1,
      "tsb": -5.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2027-01-01": {
      "weight": null,
      "resting_hr": 55,
      "sleep_secs": null,
      "sleep_h": null,
      "sleep_score": null,
      "steps": 5957,
      "hrv_ms": null,
      "ctl": 32.4,
      "atl": 37.4,
      "tsb": -5.0,
      "soreness": null,
      "fatigue": null,
      "mood": null
    },
    "2027-01-02": {
      "weight": 72.3,
      "resting_hr": 57,
      "sleep_secs": 30960,
      "sleep_h": 8.6,
      "sleep_score": 89.0,
      "steps": 3660,
      "hrv_ms": null,
      "ctl": 33.8,
      "atl": 44.4,
      "tsb": -10.6,
      "soreness": null,
      "fatigue": null,
      "mood": null
    }
  }
};
