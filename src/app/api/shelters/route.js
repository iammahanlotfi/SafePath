
import { NextResponse } from "next/server";

import { URMIA_BOUNDS } from "@/constants/geographicData";

import {
  fetchUrmiaMedicalCenters,
} from "@/services/overpass/shelterOverpassService";

import {
  processMedicalCenters,
} from "@/services/shelters/shelterService";

/* =========================================
   1. API Cache Configuration
========================================= */

export const revalidate = 86400;

/* =========================================
   2. Get Medical Centers
========================================= */

export async function GET() {
  try {
    const result = await fetchUrmiaMedicalCenters();

    const centers = processMedicalCenters(
      result.elements
    );

    /* =========================================
       3. Build API Response
    ========================================= */

    const summary = {
      total: centers.length,

      hospitals: centers.filter(
        (center) => center.type === "hospital"
      ).length,

      clinics: centers.filter(
        (center) => center.type === "clinic"
      ).length,

      medicalOffices: centers.filter(
        (center) => center.type === "medical_office"
      ).length,
    };

    return NextResponse.json({
      success: true,

      source: "OpenStreetMap",

      attribution: "© OpenStreetMap contributors",

      retrievedAt: new Date().toISOString(),

      osmDataTimestamp:
        result.osm3s?.timestamp_osm_base ?? null,

      bounds: URMIA_BOUNDS,

      summary,

      data: centers,
    });

  } catch (error) {
    console.error(
      "[Shelters API]",
      error
    );

    return NextResponse.json(
      {
        success: false,

        message:
          "دریافت اطلاعات مراکز درمانی ارومیه با خطا مواجه شد.",
      },
      {
        status: 502,
      }
    );
  }
}
