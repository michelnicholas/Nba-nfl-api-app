/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import NavBar from "@/components/NavBar";

export default function TeamsPage() {
  const [eastTeams, setEastTeams] = useState<any[]>([]);
  const [westTeams, setWestTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/nba/teams")
      .then((res) => res.json())
      .then((data) => {
        console.log("TEAMS API RESPONSE:", data);

        if (data.response && Array.isArray(data.response)) {
          // Hardcoded Conference teams
          const easternTeams = [
            "Atlanta Hawks",
            "Boston Celtics",
            "Brooklyn Nets",
            "Charlotte Hornets",
            "Chicago Bulls",
            "Cleveland Cavaliers",
            "Detroit Pistons",
            "Indiana Pacers",
            "Miami Heat",
            "Milwaukee Bucks",
            "New York Knicks",
            "Orlando Magic",
            "Philadelphia 76ers",
            "Toronto Raptors",
            "Washington Wizards",
          ];

          const westernTeams = [
            "Dallas Mavericks",
            "Denver Nuggets",
            "Golden State Warriors",
            "Houston Rockets",
            "Los Angeles Clippers",
            "Los Angeles Lakers",
            "Memphis Grizzlies",
            "Minnesota Timberwolves",
            "New Orleans Pelicans",
            "Oklahoma City Thunder",
            "Phoenix Suns",
            "Portland Trail Blazers",
            "Sacramento Kings",
            "San Antonio Spurs",
            "Utah Jazz",
          ];

          // Group teams by conference and filter out non-NBA teams
          const east: any[] = [];
          const west: any[] = [];

          data.response.forEach((team: any) => {
            if (easternTeams.includes(team.name)) {
              east.push(team);
            } else if (westernTeams.includes(team.name)) {
              west.push(team);
            }
            // Teams not in either list are ignored
          });

          console.log(
            `Found ${east.length} East teams and ${west.length} West teams`
          );
          setEastTeams(east);
          setWestTeams(west);
        }

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <div className="text-center py-8">Loading NBA teams...</div>;

  const TeamCard = ({ team }: { team: any }) => (
    <div className="bg-white rounded-lg shadow-md p-4 border text-center">
      {team.logo && (
        <img
          src={team.logo}
          alt={team.name}
          className="h-16 w-16 mx-auto mb-2"
        />
      )}
      <h3 className="font-semibold">{team.name}</h3>
      <p className="text-sm text-gray-600">{team.city || team.country?.name}</p>
    </div>
  );

  return (
    <>
      <NavBar />
      <main className="pt-16">
        <div className="max-w-6xl mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold text-center mb-8">
            NBA Teams by Conference
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eastern Conference */}
            <div>
              <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
                Eastern Conference ({eastTeams.length} teams)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {eastTeams.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            </div>

            {/* Western Conference */}
            <div>
              <h2 className="text-2xl font-bold text-red-600 mb-4 text-center">
                Western Conference ({westTeams.length} teams)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {westTeams.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
