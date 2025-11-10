/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { Team } from "../types/nba";

export default function TeamsList() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTeams() {
      try {
        const response = await fetch("/api/leagues");

        if (!response.ok) {
          throw new Error("Failed to fetch teams");
        }

        const data = await response.json();

        if (data.response && Array.isArray(data.response)) {
          setTeams(data.response);
        } else {
          setError("No teams data found");
        }
      } catch (err) {
        setError("Failed to fetch teams");
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchTeams();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-8">
        <p>Loading NBA teams...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">NBA Teams</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div
            key={team.id}
            className="bg-white rounded-lg shadow-md p-6 border text-center"
          >
            <img
              src={team.logo}
              alt={team.name}
              className="h-20 w-20 mx-auto mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{team.name}</h2>
            <p className="text-gray-600">Code: {team.code}</p>
            <p className="text-gray-600">Founded: {team.founded}</p>
            <p className="text-gray-600">Country: {team.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
