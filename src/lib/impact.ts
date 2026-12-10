const KEY = 'tsr-impact-v1';

export type Impact = {
  ecoCups: number;
  plasticsAvoided: number;
  history: { date: string; ecoCup?: boolean; plastic?: boolean }[];
};

const empty: Impact = { ecoCups: 0, plasticsAvoided: 0, history: [] };

export function loadImpact(): Impact {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

export function saveImpact(impact: Impact) {
  try {
    localStorage.setItem(KEY, JSON.stringify(impact));
  } catch {
    // storage unavailable (private mode) — tracking is best-effort
  }
}

export function logEcoCup(impact: Impact): Impact {
  const today = new Date().toISOString().slice(0, 10);
  const loggedToday = impact.history.some((h) => h.date === today && h.ecoCup);
  const next: Impact = {
    ecoCups: impact.ecoCups + 1,
    plasticsAvoided: impact.plasticsAvoided + 1,
    history: [...impact.history.slice(-30), { date: today, ecoCup: true }],
  };
  if (loggedToday) return next;
  return next;
}

export function logPlasticAvoided(impact: Impact): Impact {
  const today = new Date().toISOString().slice(0, 10);
  return {
    ecoCups: impact.ecoCups,
    plasticsAvoided: impact.plasticsAvoided + 1,
    history: [...impact.history.slice(-30), { date: today, plastic: true }],
  };
}

export const NT_PER_CUP = 5;

export function impactMessage(impact: Impact): string {
  const saved = impact.ecoCups * NT_PER_CUP;
  return `I've saved NT$${saved} & ${impact.plasticsAvoided} single-use plastics in Taiwan with Taiwan Sort & Reduce!`;
}

export type Milestone = { at: number; label: string };

export const milestones: Milestone[] = [
  { at: 5, label: 'First Sip Sorted' },
  { at: 15, label: 'Cup Counter' },
  { at: 30, label: 'Reuse Regular' },
  { at: 60, label: 'Zero-Waste Local' },
  { at: 100, label: 'Night Market Legend' },
];

export function currentMilestone(impact: Impact): Milestone | null {
  const total = impact.ecoCups + impact.plasticsAvoided;
  let best: Milestone | null = null;
  for (const m of milestones) {
    if (total >= m.at) best = m;
  }
  return best;
}

export function nextMilestone(impact: Impact): Milestone | null {
  const total = impact.ecoCups + impact.plasticsAvoided;
  return milestones.find((m) => m.at > total) ?? null;
}
