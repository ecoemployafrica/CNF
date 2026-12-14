export type Region = {
  city: string;
  region: string;
  coords: [number, number];
  status: "active" | "expanding";
  impact: string;
};

export const regions: Region[] = [
  {
    city: "Accra",
    region: "Greater Accra",
    coords: [5.6037, -0.187],
    status: "active",
    impact: "Headquarters. Coastal cleanups, household plastic segregation and school environmental clubs.",
  },
  {
    city: "Tema",
    region: "Greater Accra",
    coords: [5.6698, -0.0166],
    status: "active",
    impact: "Corporate and institutional plastic recovery partnerships.",
  },
  {
    city: "Kumasi",
    region: "Ashanti",
    coords: [6.6885, -1.6244],
    status: "active",
    impact: "Inland community cleanups, Enviro Quiz and tree planting in schools.",
  },
  {
    city: "Takoradi",
    region: "Western",
    coords: [4.8845, -1.7554],
    status: "active",
    impact: "Fishing community beach cleanups and plastic collection points.",
  },
  {
    city: "Cape Coast",
    region: "Central",
    coords: [5.1053, -1.2466],
    status: "expanding",
    impact: "Coastal outreach and school club formation underway.",
  },
  {
    city: "Ho",
    region: "Volta",
    coords: [6.6008, 0.4713],
    status: "expanding",
    impact: "Tree-growing pilot with partner communities.",
  },
  {
    city: "Tamale",
    region: "Northern",
    coords: [9.4008, -0.8393],
    status: "expanding",
    impact: "Climate education and tree planting outreach.",
  },
];
