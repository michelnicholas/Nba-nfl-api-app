import { NextResponse } from "next/server";

export async function GET() {
  // For now, return mock NFL teams data
  const nflTeams = [
    {
      id: 1,
      name: "Buffalo Bills",
      city: "Buffalo",
      division: "AFC East",
      conference: "AFC",
      logo: "/nfl/bills.png",
    },
    {
      id: 2,
      name: "Miami Dolphins",
      city: "Miami",
      division: "AFC East",
      conference: "AFC",
      logo: "/nfl/dolphins.png",
    },
    {
      id: 3,
      name: "New England Patriots",
      city: "New England",
      division: "AFC East",
      conference: "AFC",
      logo: "/nfl/patriots.png",
    },
    // Add more teams later...
  ];

  return NextResponse.json({
    status: 200,
    response: nflTeams,
  });
}
