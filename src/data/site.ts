export const trustedClients = [
  { name: "Alstom", src: "/trusted/alstom.svg" },
  { name: "Kawasaki", src: "/trusted/kawasaki.svg" },
  { name: "NYC Transit", src: "/trusted/nyc-transit.svg" },
  { name: "Long Island Rail Road", src: "/trusted/lirr.svg" },
  { name: "Chicago Transit Authority", src: "/trusted/chicago-transit-authority.svg" },
] as const;

export const capabilityEngineering = [
  "In-house engineering from concept through production support",
  "Design for manufacturability (DFM)",
  "Reverse engineering",
];

export const capabilityInHouse = [
  "Cutting — water jet, fiber laser",
  "CNC machining and CNC bending",
  "Welding",
  "Powder coating, liquid paint, stainless steel passivation, sand blasting",
  "Mechanical and electrical assembly",
  "QA — CMM, vision",
];

export const capabilityExternal = [
  "Chemical surface treatments — plating, anodizing, galvanizing",
  "Arc spray",
  "Heat treatment",
];

export const companyValues = [
  {
    title: "Creativity",
    body: "Innovative, custom-made equipment tailored to customer needs.",
  },
  {
    title: "Excellence",
    body: "Speed of production and efficiency in products and services.",
  },
  {
    title: "Innovation",
    body: "Projects engineered to exceed expectations.",
  },
  {
    title: "Team spirit",
    body: "Cooperation and shared knowledge across the team.",
  },
] as const;
