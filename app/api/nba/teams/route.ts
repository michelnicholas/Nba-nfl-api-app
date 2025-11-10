/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  const API_KEY = process.env.NBA_API_KEY;

  if (!API_KEY) {
    return NextResponse.json({ error: "API key missing" }, { status: 500 });
  }

  try {
    const response = await axios.get(
      "https://v1.basketball.api-sports.io/teams",
      {
        headers: {
          "x-rapidapi-key": API_KEY,
          "x-rapidapi-host": "v1.basketball.api-sports.io",
        },
        params: {
          league: "12",
          season: "2023-2024",
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("API Error:", error.response?.data || error.message);
    return NextResponse.json(
      { error: "Failed to fetch teams" },
      { status: 500 }
    );
  }
}
