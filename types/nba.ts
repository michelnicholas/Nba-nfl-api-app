/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Country {
  id: number;
  name: string;
  code: string;
  flag: string;
}

export interface Team {
  id: number;
  name: string;
  nationnal: boolean; // Note: This is spelled "nationnal" in the API!
  logo: string | null;
  country: Country;
}

export interface TeamsResponse {
  get: string;
  parameters: {
    name: string; // This will vary based on your query
  };
  errors: any[];
  results: number;
  paging: {
    current: number;
    total: number;
  };
  response: Team[];
}

export interface ApiError {
  error: string;
}
