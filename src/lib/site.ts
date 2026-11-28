export const site = {
  name: "Avantiris",
  url: "https://avantiris.ch",
  shareImage: { file: "og.png", width: 1200, height: 630 },
  profiles: [] as string[],
  seat: "Thun",
  statutes: "Statuten_Avantiris.pdf",
  email: "",
  // The projects page lists every public repository of this GitHub
  // organisation, read at build time. `exclude` leaves some out.
  github: { org: "avantiris", exclude: ["website", ".github"] as string[] },
} as const;
