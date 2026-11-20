import { z } from "zod";

export const READING_FIELDS = [
  { key: "rpm", label: "Engine RPM", unit: "rpm" },
  { key: "ect", label: "Coolant temp", unit: "°C" },
  { key: "speed", label: "Vehicle speed", unit: "km/h" },
  { key: "load", label: "Calculated load", unit: "%" },
  { key: "stft1", label: "Short fuel trim B1", unit: "%" },
  { key: "ltft1", label: "Long fuel trim B1", unit: "%" },
  { key: "stft2", label: "Short fuel trim B2", unit: "%" },
  { key: "ltft2", label: "Long fuel trim B2", unit: "%" },
  { key: "maf", label: "MAF", unit: "g/s" },
  { key: "tps", label: "Throttle position", unit: "%" },
  { key: "afs1", label: "Upstream A/F or O2 B1S1", unit: "V / mA / λ" },
  { key: "afs2", label: "Upstream A/F or O2 B2S1", unit: "V / mA / λ" },
  { key: "o2s12", label: "Downstream O2 B1S2", unit: "V" },
  { key: "o2s22", label: "Downstream O2 B2S2", unit: "V" },
  { key: "fuelp", label: "Fuel pressure (only if actually available)", unit: "kPa" },
] as const;
export type ReadingKey = (typeof READING_FIELDS)[number]["key"];

const vehicleSchema = z.object({
  year: z.string(), make: z.string(), model: z.string(), engine: z.string(),
  transmission: z.string(), market: z.string(), vin: z.string(), mileage: z.string(),
});
export type Vehicle = z.infer<typeof vehicleSchema>;

export const DEFAULT_VEHICLE: Vehicle = {
  year: "2008", make: "Lexus", model: "IS 350", engine: "2GR-FSE 3.5L V6",
  transmission: "", market: "", vin: "", mileage: "",
};

const codeSchema = z.object({
  code: z.string(),
  status: z.enum(["current", "pending", "permanent", "history", "unknown"]),
  notes: z.string(),
});
const readingSchema = z.object({
  id: z.string(),
  label: z.string(),
  kind: z.enum(["freeze-frame", "live"]),
  isDemo: z.boolean(),
  takenAt: z.string(),
  values: z.record(z.string()),
});
const symptomSchema = z.object({ id: z.string(), answers: z.record(z.string()) });

export const sessionSchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  vehicle: vehicleSchema,
  engineState: z.string(),
  milState: z.enum(["off", "steady", "flashing", "unknown"]),
  codes: z.array(codeSchema),
  symptoms: z.array(symptomSchema),
  readings: z.array(readingSchema),
  notes: z.string(),
  findings: z.string(),
  nextSteps: z.string(),
});
export type Session = z.infer<typeof sessionSchema>;
export type SessionCode = z.infer<typeof codeSchema>;
export type Reading = z.infer<typeof readingSchema>;

export function newId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function createSession(vehicle: Vehicle, now = new Date()): Session {
  const iso = now.toISOString();
  return {
    id: newId(), title: `Session ${iso.slice(0, 10)}`, createdAt: iso, updatedAt: iso,
    vehicle: { ...vehicle }, engineState: "", milState: "unknown",
    codes: [], symptoms: [], readings: [], notes: "", findings: "", nextSteps: "",
  };
}

/* ---------- persistence (storage injectable for tests) ---------- */
export const SESSIONS_KEY = "is350.sessions.v1";
export const VEHICLE_KEY = "is350.vehicle.v1";
export const ACTIVE_KEY = "is350.active.v1";

type KV = Pick<Storage, "getItem" | "setItem">;

export function loadSessions(storage: KV): Session[] {
  const raw = storage.getItem(SESSIONS_KEY);
  if (!raw) return [];
  try {
    const parsed = z.array(sessionSchema).safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}
export function saveSessions(storage: KV, sessions: Session[]) {
  storage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}
export function upsertSession(list: Session[], s: Session): Session[] {
  const next = { ...s, updatedAt: new Date().toISOString() };
  const i = list.findIndex((x) => x.id === s.id);
  if (i === -1) return [next, ...list];
  const copy = list.slice();
  copy[i] = next;
  return copy;
}

/* ---------- export / import ---------- */
export function exportSessionsJson(sessions: Session[]): string {
  return JSON.stringify({ app: "IS350 Diagnostic Desk", version: 1, exportedAt: new Date().toISOString(), sessions }, null, 2);
}

export function importSessionsJson(text: string): { sessions: Session[]; error?: string } {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { sessions: [], error: "File is not valid JSON." };
  }
  const arr = Array.isArray(data) ? data : (data as { sessions?: unknown })?.sessions;
  const parsed = z.array(sessionSchema).safeParse(arr);
  if (!parsed.success) return { sessions: [], error: "File does not contain valid IS350 Diagnostic Desk sessions." };
  return { sessions: parsed.data };
}

export function mergeSessions(existing: Session[], incoming: Session[]): Session[] {
  const map = new Map(existing.map((s) => [s.id, s]));
  for (const s of incoming) map.set(s.id, s);
  return [...map.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function csvCell(v: string) {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
export function readingsToCsv(readings: Reading[]): string {
  const header = ["label", "kind", "demo", "taken_at", ...READING_FIELDS.map((f) => `${f.key} (${f.unit})`)];
  const rows = readings.map((r) => [r.label, r.kind, r.isDemo ? "DEMO" : "", r.takenAt, ...READING_FIELDS.map((f) => r.values[f.key] ?? "")]);
  return [header, ...rows].map((row) => row.map((c) => csvCell(String(c))).join(",")).join("\n");
}

export function demoReadings(): Reading[] {
  const now = new Date().toISOString();
  const base = (label: string, v: Partial<Record<ReadingKey, string>>): Reading => ({
    id: newId(), label: `DEMO — ${label}`, kind: "live", isDemo: true, takenAt: now, values: v as Record<string, string>,
  });
  return [
    base("cold idle", { rpm: "1150", ect: "20", speed: "0", load: "24", stft1: "2", ltft1: "4", stft2: "1", ltft2: "3", maf: "4.1", tps: "13" }),
    base("warm idle", { rpm: "680", ect: "88", speed: "0", load: "19", stft1: "6", ltft1: "11", stft2: "5", ltft2: "10", maf: "3.0", tps: "12" }),
    base("2500 rpm", { rpm: "2500", ect: "90", speed: "0", load: "21", stft1: "1", ltft1: "4", stft2: "0", ltft2: "3", maf: "11.2", tps: "17" }),
  ];
}

export function download(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
