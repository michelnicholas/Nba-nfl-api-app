"use client";

import { useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import Image from "next/image";

interface NFLTeam {
  id: number;
  name: string;
  city: string;
  division: string;
  conference: string;
  logo: string;
}

export default function NFLTeams() {
  const [teams, setTeams] = useState<NFLTeam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await fetch("/api/nfl/teams");
        const data = await response.json();
        if (data.response) {
          setTeams(data.response);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching NFL teams:", error);
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  const TeamCard = ({ team }: { team: NFLTeam }) => (
    <div className="bg-white rounded-lg shadow-md p-4 border">
      <div className="text-center">
        {team.logo && (
          <Image
            src={team.logo}
            alt={team.name}
            width={64}
            height={64}
            className="mx-auto mb-2"
          />
        )}
        <h3 className="font-semibold">{team.name}</h3>
        <p className="text-sm text-gray-600">{team.city}</p>
        <p className="text-xs text-gray-500">{team.division}</p>
      </div>
    </div>
  );

  if (loading)
    return <div className="text-center py-8">Loading NFL teams...</div>;

  return (
    <>
      <NavBar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold text-center mb-8">NFL Teams</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
