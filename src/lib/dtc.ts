import { SOURCES, type Source } from "./sources";

export type Severity = "low" | "moderate" | "high" | "critical";
export type Confidence = "generic-obd2" | "vehicle-verify" | "unverified";
export type Likelihood = "common" | "possible" | "less common";

export interface DtcEntry {
  code: string;
  title: string;
  system: string;
  severity: Severity;
  confidence: Confidence;
  summary: string;
  causes: { cause: string; likelihood: Likelihood }[];
  firstChecks: string[];
  confirmTests: string[];
  stopDriving: string;
  vehicleNotes?: string;
  sources: Source[];
}

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  "generic-obd2": "Generic OBD-II definition",
  "vehicle-verify": "Vehicle-specific — verify in TIS",
  unverified: "Unverified",
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  low: "Low — monitor",
  moderate: "Moderate — diagnose soon",
  high: "High — limit driving",
  critical: "Critical — stop safely",
};

const DTC_RE = /^[PBCU][0-3][0-9A-F]{3}$/;

/** Normalise a single token like "p0301", "P0301-pending" -> "P0301" or null. */
export function normalizeCode(raw: string): string | null {
  const t = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = t.match(/^([PBCU][0-3][0-9A-F]{3})/);
  if (!m || !m[1]) return null;
  return DTC_RE.test(m[1]) ? m[1] : null;
}

/** Parse pasted text into unique valid codes plus the tokens that were not valid DTCs. */
export function parseDtcs(text: string): { valid: string[]; invalid: string[] } {
  const tokens = text.split(/[\s,;|]+/).map((t) => t.trim()).filter(Boolean);
  const valid: string[] = [];
  const invalid: string[] = [];
  for (const tok of tokens) {
    const upper = tok.toUpperCase();
    if (/^(PENDING|CURRENT|CONFIRMED|PERMANENT|STORED|HISTORY|-)$/.test(upper)) continue;
    const code = /^[PBCU][0-3][0-9A-F]{3}$/.test(upper) ? upper : null;
    if (code) {
      if (!valid.includes(code)) valid.push(code);
    } else invalid.push(tok);
  }
  return { valid, invalid };
}

export function describeStructure(code: string) {
  const sys = { P: "Powertrain", B: "Body", C: "Chassis", U: "Network/communication" }[code[0] as "P"] ?? "Unknown";
  const d = code[1];
  let scope = "Unknown";
  if (code[0] === "P") scope = d === "0" || d === "2" ? "Generic (SAE-defined)" : d === "1" ? "Manufacturer-specific" : "Mixed (generic/manufacturer)";
  else scope = d === "0" || d === "3" ? "Generic (SAE-defined)" : "Manufacturer-specific";
  return { system: sys, scope };
}

const GEN = [SOURCES.j2012, SOURCES.tis];
const FF = "Record all codes and freeze-frame data before clearing anything.";

function misfire(cyl: number): DtcEntry {
  return {
    code: `P030${cyl}`,
    title: `Cylinder ${cyl} misfire detected`,
    system: "Ignition / combustion",
    severity: "high",
    confidence: "generic-obd2",
    summary: `The engine computer counted misfires on cylinder ${cyl}. A misfire localised to one cylinder usually points to that cylinder's ignition, injection, or mechanical sealing — but this is a hypothesis until tested.`,
    causes: [
      { cause: `Ignition coil or spark plug on cylinder ${cyl}`, likelihood: "common" },
      { cause: `Fuel injector on cylinder ${cyl} (direct and/or port injector on this engine — verify system layout in TIS)`, likelihood: "possible" },
      { cause: "Wiring/connector fault to the coil or injector", likelihood: "possible" },
      { cause: "Low compression or valve issue on that cylinder", likelihood: "less common" },
    ],
    firstChecks: [
      FF,
      "With the engine OFF and cool, visually inspect coil connector and harness for damage.",
      "Note whether the MIL was flashing; if so, avoid driving.",
    ],
    confirmTests: [
      "Swap the coil with a neighbouring cylinder (engine off) and see whether the misfire follows it.",
      "Inspect spark plug condition and gap against the TIS specification.",
      "Review misfire counters per cylinder with a capable scan tool.",
      "Compression or cylinder leak-down test if ignition/fuel checks pass.",
    ],
    stopDriving: "If the check-engine light is flashing, stop safely — an active misfire can overheat and damage the catalytic converters.",
    vehicleNotes: "Cylinder numbering and bank layout for the 2GR-FSE must be confirmed in the TIS repair manual before swapping parts.",
    sources: GEN,
  };
}

const SEED: DtcEntry[] = [
  {
    code: "P0300",
    title: "Random / multiple cylinder misfire detected",
    system: "Ignition / combustion",
    severity: "high",
    confidence: "generic-obd2",
    summary: "Misfires were detected on more than one cylinder or could not be attributed to a single cylinder. Shared causes (fuel delivery, air leaks, sensor input) are worth considering before individual parts.",
    causes: [
      { cause: "Vacuum/intake air leak causing lean running", likelihood: "common" },
      { cause: "Fuel delivery problem (low pressure, contaminated fuel)", likelihood: "possible" },
      { cause: "Multiple worn spark plugs or coils", likelihood: "possible" },
      { cause: "Carbon deposits on intake valves (a known topic on direct-injection engines — unverified for this vehicle)", likelihood: "less common" },
      { cause: "Mechanical issue (timing, compression)", likelihood: "less common" },
    ],
    firstChecks: [FF, "Check for any accompanying lean codes (P0171/P0174).", "Listen for hissing vacuum leaks with engine idling — keep hands clear of belts and fans."],
    confirmTests: ["Compare per-cylinder misfire counts.", "Review short/long fuel trims at idle and 2500 rpm.", "Smoke test intake for leaks.", "Fuel pressure test with proper equipment, per TIS."],
    stopDriving: "Flashing MIL = stop safely and avoid driving. Steady MIL with noticeable roughness = minimise driving until diagnosed.",
    sources: GEN,
  },
  ...[1, 2, 3, 4, 5, 6].map(misfire),
  {
    code: "P0171",
    title: "System too lean (Bank 1)",
    system: "Fuel / air metering",
    severity: "moderate",
    confidence: "generic-obd2",
    summary: "The engine computer is adding more fuel than expected on Bank 1 to maintain the target mixture. It indicates a lean condition, not a specific failed part.",
    causes: [
      { cause: "Unmetered air leak (intake boot, PCV hose, gaskets)", likelihood: "common" },
      { cause: "Contaminated or faulty MAF sensor reading low", likelihood: "possible" },
      { cause: "Low fuel pressure / restricted delivery", likelihood: "possible" },
      { cause: "Exhaust leak ahead of the upstream sensor", likelihood: "less common" },
    ],
    firstChecks: [FF, "Inspect the intake duct between the MAF and throttle body for cracks or loose clamps.", "Check whether P0174 is also present (both banks suggests a shared cause)."],
    confirmTests: ["Compare long-term fuel trim at idle vs. 2500 rpm — trims that improve with rpm often suggest a vacuum leak.", "Smoke test the intake.", "Check MAF reading against expected values in TIS."],
    stopDriving: "Usually drivable short-term, but get it diagnosed; severe lean running can cause misfires.",
    sources: GEN,
  },
  {
    code: "P0174",
    title: "System too lean (Bank 2)",
    system: "Fuel / air metering",
    severity: "moderate",
    confidence: "generic-obd2",
    summary: "Same as P0171 but for Bank 2. With both codes present, a shared cause such as an intake leak, MAF or fuel supply is more plausible than a bank-specific fault.",
    causes: [
      { cause: "Unmetered air leak", likelihood: "common" },
      { cause: "MAF sensor contamination or fault", likelihood: "possible" },
      { cause: "Fuel delivery problem", likelihood: "possible" },
      { cause: "Bank 2 exhaust leak before the upstream sensor", likelihood: "less common" },
    ],
    firstChecks: [FF, "Inspect intake ducting and vacuum hoses."],
    confirmTests: ["Fuel trim comparison bank-to-bank.", "Smoke test.", "Fuel pressure test per TIS."],
    stopDriving: "Usually drivable short-term; diagnose soon.",
    sources: GEN,
  },
  {
    code: "P0420",
    title: "Catalyst system efficiency below threshold (Bank 1)",
    system: "Emissions / catalyst",
    severity: "moderate",
    confidence: "generic-obd2",
    summary: "The downstream oxygen sensor signal suggests the Bank 1 catalyst is storing less oxygen than expected. Sensor, exhaust leak, or engine running problems can produce this code without the converter itself having failed.",
    causes: [
      { cause: "Degraded catalytic converter", likelihood: "common" },
      { cause: "Exhaust leak near the sensors", likelihood: "possible" },
      { cause: "Downstream O2 sensor fault", likelihood: "possible" },
      { cause: "Prior misfire or rich running damaged the catalyst", likelihood: "possible" },
    ],
    firstChecks: [FF, "Address any misfire or fuel-trim codes first.", "Do not touch exhaust components when hot."],
    confirmTests: ["Compare upstream vs downstream sensor activity on a capable scan tool.", "Inspect for exhaust leaks (cold engine).", "Confirm with TIS procedure before replacing a converter."],
    stopDriving: "Generally drivable; rotten-egg smell, rattling, or loss of power warrants prompt inspection.",
    sources: GEN,
  },
  {
    code: "P0430",
    title: "Catalyst system efficiency below threshold (Bank 2)",
    system: "Emissions / catalyst",
    severity: "moderate",
    confidence: "generic-obd2",
    summary: "Bank 2 counterpart of P0420. Treat as a lead for testing rather than a converter replacement order.",
    causes: [
      { cause: "Degraded Bank 2 catalytic converter", likelihood: "common" },
      { cause: "Exhaust leak", likelihood: "possible" },
      { cause: "Downstream O2 sensor fault", likelihood: "possible" },
    ],
    firstChecks: [FF, "Fix any misfire/fuel codes first."],
    confirmTests: ["Sensor signal comparison.", "Exhaust leak inspection (cold).", "TIS-guided catalyst test."],
    stopDriving: "Generally drivable; diagnose before inspection deadlines.",
    sources: GEN,
  },
  {
    code: "P0441",
    title: "Evaporative emission system incorrect purge flow",
    system: "EVAP",
    severity: "low",
    confidence: "generic-obd2",
    summary: "The computer did not see the expected effect when commanding EVAP purge. Purge valve, hoses or the system's leak-check hardware may be involved.",
    causes: [
      { cause: "Purge valve (VSV) stuck or not operating", likelihood: "common" },
      { cause: "Disconnected/cracked EVAP hose", likelihood: "possible" },
      { cause: "Canister-side component fault (vehicle-specific — verify in TIS)", likelihood: "less common" },
    ],
    firstChecks: [FF, "Inspect visible EVAP hoses for disconnection."],
    confirmTests: ["Toyota procedures typically use Techstream active tests to command the purge valve — not available in this app."],
    stopDriving: "Not usually urgent. Fuel smell is a different matter — stop and seek help.",
    sources: [...GEN, SOURCES.p0456],
  },
  {
    code: "P0455",
    title: "Evaporative emission system leak detected (large leak)",
    system: "EVAP",
    severity: "low",
    confidence: "generic-obd2",
    summary: "The EVAP system failed to hold vacuum or pressure, consistent with a large leak. A loose fuel cap is a frequent and simple first check.",
    causes: [
      { cause: "Fuel cap loose, missing, or seal damaged", likelihood: "common" },
      { cause: "Disconnected or cracked EVAP hose", likelihood: "possible" },
      { cause: "Canister or valve fault", likelihood: "less common" },
    ],
    firstChecks: [FF, "Check the fuel cap is present and clicks tight; inspect the seal.", "Do not clear the code until data is saved."],
    confirmTests: ["EVAP smoke test.", "Manufacturer leak-check procedure (Techstream) per TIS."],
    stopDriving: "Not usually urgent. If you smell raw fuel or see a leak, stop safely and do not drive.",
    sources: [...GEN, SOURCES.p0456],
  },
  {
    code: "P0456",
    title: "Evaporative emission system leak detected (very small leak)",
    system: "EVAP",
    severity: "low",
    confidence: "vehicle-verify",
    summary: "A very small leak was detected. The 2008 IS 350 service manual procedure for this code relies on Techstream and freeze-frame review; this app can only help you record data and plan checks.",
    causes: [
      { cause: "Fuel cap seal", likelihood: "common" },
      { cause: "Small hose or connection leak", likelihood: "possible" },
      { cause: "Canister/pump module component (verify in TIS)", likelihood: "less common" },
    ],
    firstChecks: [FF, "Inspect fuel cap seal and filler neck."],
    confirmTests: ["Follow the TIS P0456 procedure (requires Techstream).", "Smoke test."],
    stopDriving: "Not usually urgent.",
    sources: [SOURCES.p0456, ...GEN],
  },
  {
    code: "P0128",
    title: "Coolant temperature below thermostat regulating temperature",
    system: "Cooling",
    severity: "low",
    confidence: "generic-obd2",
    summary: "The engine took too long to reach expected operating temperature. Commonly linked to a thermostat staying open, but a sensor reading problem is also possible.",
    causes: [
      { cause: "Thermostat stuck open or opening early", likelihood: "common" },
      { cause: "Coolant temperature sensor reading inaccurately", likelihood: "possible" },
      { cause: "Low coolant level", likelihood: "possible" },
    ],
    firstChecks: [FF, "Check coolant level only when the engine is fully cold — never open a hot cooling system."],
    confirmTests: ["Log coolant temperature during warm-up in the worksheet.", "Compare sensor reading with an independent thermometer reading at the thermostat housing (cold start)."],
    stopDriving: "Usually drivable. If the gauge reads high or you see steam, stop safely.",
    sources: GEN,
  },
  ...(
    [
      ["P0130", "O2 sensor circuit malfunction (Bank 1 Sensor 1)"],
      ["P0133", "O2 sensor circuit slow response (Bank 1 Sensor 1)"],
      ["P0136", "O2 sensor circuit malfunction (Bank 1 Sensor 2)"],
      ["P0137", "O2 sensor circuit low voltage (Bank 1 Sensor 2)"],
      ["P0138", "O2 sensor circuit high voltage (Bank 1 Sensor 2)"],
    ] as const
  ).map(([code, title]): DtcEntry => ({
    code,
    title,
    system: "Oxygen / A/F sensors",
    severity: "moderate",
    confidence: "unverified",
    summary: "Generic definition for an oxygen sensor circuit or response problem. Many Toyota/Lexus engines use air-fuel ratio (A/F) sensors upstream and may report upstream sensor faults under different codes — whether this code is set on the 2008 IS 350 must be verified in TIS.",
    causes: [
      { cause: "Sensor element degraded or heater fault", likelihood: "common" },
      { cause: "Wiring/connector damage near the exhaust", likelihood: "possible" },
      { cause: "Exhaust leak affecting the reading", likelihood: "possible" },
      { cause: "Engine running condition (fuel trim/misfire) affecting the sensor", likelihood: "less common" },
    ],
    firstChecks: [FF, "With exhaust cold, inspect sensor wiring for heat damage or chafing."],
    confirmTests: ["Observe sensor voltage/current behaviour in the worksheet against TIS data-list guidance.", "Check heater circuit per TIS wiring diagram."],
    stopDriving: "Generally drivable short-term; may affect fuel economy and emissions.",
    vehicleNotes: "Confidence: unverified for this vehicle. Do not order parts based on this entry alone.",
    sources: GEN,
  })),
];

export const DTC_DB: Record<string, DtcEntry> = Object.fromEntries(SEED.map((e) => [e.code, e]));

export function lookupDtc(code: string): DtcEntry | undefined {
  const n = normalizeCode(code);
  return n ? DTC_DB[n] : undefined;
}

export function searchDtcs(q: string): DtcEntry[] {
  const s = q.trim().toLowerCase();
  if (!s) return SEED;
  return SEED.filter((e) => e.code.toLowerCase().includes(s) || e.title.toLowerCase().includes(s) || e.system.toLowerCase().includes(s));
}
