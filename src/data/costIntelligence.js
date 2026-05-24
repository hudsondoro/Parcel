export const NASHVILLE_COST_INTELLIGENCE = {
  sfr_flip_light: {
    label: "SFR Flip — Light Rehab",
    hardCostPerSqft: { low: 25, mid: 35, high: 50 },
    softCostPct: 0.08,
    typicalSqft: { min: 1000, max: 2500 },
    typicalTimeline: 3,
    notes: "Cosmetic updates, paint, flooring, fixtures. No structural or mechanical.",
  },
  sfr_flip_gut: {
    label: "SFR Flip — Full Gut",
    hardCostPerSqft: { low: 65, mid: 85, high: 115 },
    softCostPct: 0.10,
    typicalSqft: { min: 1000, max: 2500 },
    typicalTimeline: 6,
    notes: "Full interior demo and rebuild. Mechanical, electrical, plumbing updated.",
  },
  str_conversion: {
    label: "STR Conversion",
    hardCostPerSqft: { low: 40, mid: 60, high: 80 },
    softCostPct: 0.10,
    typicalSqft: { min: 800, max: 2000 },
    typicalTimeline: 4,
    notes: "Full rehab plus STR-grade finishes, furnishings budget not included.",
  },
  ground_up_sfr: {
    label: "Ground-Up SFR",
    hardCostPerSqft: { low: 155, mid: 185, high: 220 },
    softCostPct: 0.15,
    typicalSqft: { min: 1500, max: 3500 },
    typicalTimeline: 12,
    notes: "New construction single family. Includes site work, utilities, all systems.",
  },
  multifamily_small: {
    label: "Ground-Up Multifamily (3–4 unit)",
    hardCostPerSqft: { low: 165, mid: 200, high: 235 },
    softCostPct: 0.18,
    typicalSqft: { min: 3000, max: 8000 },
    typicalTimeline: 14,
    notes: "Small multifamily, wood frame. Includes site, utilities, all systems.",
  },
  multifamily_mid: {
    label: "Ground-Up Multifamily (5–20 unit)",
    hardCostPerSqft: { low: 185, mid: 225, high: 270 },
    softCostPct: 0.20,
    typicalSqft: { min: 6000, max: 25000 },
    typicalTimeline: 18,
    notes: "Mid-size multifamily. May trigger structured parking, fire suppression.",
  },
  mixed_use: {
    label: "Mixed-Use Development",
    hardCostPerSqft: { low: 200, mid: 245, high: 295 },
    softCostPct: 0.22,
    typicalSqft: { min: 5000, max: 30000 },
    typicalTimeline: 20,
    notes: "Ground floor commercial + residential above. Complex MEP and egress.",
  },
  adaptive_reuse: {
    label: "Adaptive Reuse",
    hardCostPerSqft: { low: 120, mid: 165, high: 210 },
    softCostPct: 0.18,
    typicalSqft: { min: 2000, max: 20000 },
    typicalTimeline: 14,
    notes: "Conversion of existing non-residential structure. High variance — existing conditions drive cost.",
  },
};

export const PROJECT_TYPES = Object.entries(NASHVILLE_COST_INTELLIGENCE).map(
  ([key, val]) => ({ key, label: val.label })
);
