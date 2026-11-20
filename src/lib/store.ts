import { useCallback, useSyncExternalStore } from "react";
import {
  ACTIVE_KEY, DEFAULT_VEHICLE, VEHICLE_KEY, createSession, loadSessions, saveSessions, upsertSession,
  type Session, type Vehicle,
} from "./session";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = () => l();
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

let cache: { raw: string | null; sessions: Session[] } = { raw: null, sessions: [] };
const EMPTY: Session[] = [];
function getSessions() {
  const raw = localStorage.getItem("is350.sessions.v1");
  if (raw !== cache.raw) cache = { raw, sessions: loadSessions(localStorage) };
  return cache.sessions;
}

export function useSessions() {
  const sessions = useSyncExternalStore(subscribe, getSessions, () => EMPTY);
  const setAll = useCallback((next: Session[]) => { saveSessions(localStorage, next); emit(); }, []);
  const save = useCallback((s: Session) => { saveSessions(localStorage, upsertSession(getSessions(), s)); emit(); }, []);
  const remove = useCallback((id: string) => { saveSessions(localStorage, getSessions().filter((s) => s.id !== id)); emit(); }, []);
  return { sessions, save, remove, setAll };
}

let vCache: { raw: string | null; v: Vehicle } = { raw: null, v: DEFAULT_VEHICLE };
function getVehicle() {
  const raw = localStorage.getItem(VEHICLE_KEY);
  if (raw !== vCache.raw) {
    let v = DEFAULT_VEHICLE;
    try { if (raw) v = { ...DEFAULT_VEHICLE, ...JSON.parse(raw) }; } catch { /* keep default */ }
    vCache = { raw, v };
  }
  return vCache.v;
}
export function useVehicle() {
  const vehicle = useSyncExternalStore(subscribe, getVehicle, () => DEFAULT_VEHICLE);
  const setVehicle = useCallback((v: Vehicle) => { localStorage.setItem(VEHICLE_KEY, JSON.stringify(v)); emit(); }, []);
  return { vehicle, setVehicle };
}

const getActive = () => localStorage.getItem(ACTIVE_KEY) ?? "";
/** The session currently being worked on across scan / symptoms / worksheet pages. */
export function useActiveSession() {
  const { sessions, save } = useSessions();
  const { vehicle } = useVehicle();
  const activeId = useSyncExternalStore(subscribe, getActive, () => "");
  const active = sessions.find((s) => s.id === activeId);
  const setActive = useCallback((id: string) => { localStorage.setItem(ACTIVE_KEY, id); emit(); }, []);
  const ensure = useCallback((): Session => {
    const existing = getSessions().find((s) => s.id === getActive());
    if (existing) return existing;
    const s = createSession(getVehicle());
    save(s);
    setActive(s.id);
    return s;
  }, [save, setActive]);
  const update = useCallback((fn: (s: Session) => Session) => { save(fn(ensure())); }, [ensure, save]);
  const startNew = useCallback(() => { const s = createSession(vehicle); save(s); setActive(s.id); return s; }, [save, setActive, vehicle]);
  return { active, update, startNew, setActive };
}
