export interface Symptom {
  id: string;
  label: string;
  system: string;
  safety?: string;
  questions: { id: string; q: string; options: string[] }[];
  plan: string[];
  relatedCodes: string[];
}

const YN = ["Yes", "No", "Not sure"];

export const SYMPTOMS: Symptom[] = [
  {
    id: "cel", label: "Check-engine light", system: "Engine management",
    safety: "If the light is FLASHING, stop safely and avoid continued driving — a severe misfire can damage the catalytic converters.",
    questions: [
      { id: "mode", q: "Is the light steady or flashing?", options: ["Steady", "Flashing", "Comes and goes"] },
      { id: "drive", q: "Does the car drive differently?", options: YN },
      { id: "cap", q: "Was the car refuelled recently?", options: YN },
    ],
    plan: ["Read and record all codes plus freeze-frame data before anything is cleared.", "Look up each code here and note whether it's generic or manufacturer-specific.", "Check fuel cap seating if EVAP codes appear.", "Plan confirmation tests per code; consult TIS for vehicle-specific procedures."],
    relatedCodes: ["P0300", "P0171", "P0420", "P0455"],
  },
  {
    id: "rough-idle", label: "Rough idle", system: "Engine",
    questions: [
      { id: "when", q: "When is it worst?", options: ["Cold start", "Warm idle", "With A/C on", "All the time"] },
      { id: "cel", q: "Is the check-engine light on?", options: ["Off", "Steady", "Flashing"] },
      { id: "noise", q: "Any hissing sound from the engine bay?", options: YN },
    ],
    plan: ["Scan for stored/pending codes.", "Log idle RPM, fuel trims and MAF in the worksheet (cold and warm).", "Visual check of intake ducting and vacuum hoses with engine off.", "Compare per-cylinder misfire data with a capable scan tool."],
    relatedCodes: ["P0300", "P0171", "P0174"],
  },
  {
    id: "misfire", label: "Misfire / stumbling", system: "Ignition / fuel",
    safety: "With a flashing check-engine light, stop safely and do not keep driving.",
    questions: [
      { id: "load", q: "Does it happen under acceleration or load?", options: YN },
      { id: "wet", q: "Worse in wet weather?", options: YN },
      { id: "cel", q: "Check-engine light?", options: ["Off", "Steady", "Flashing"] },
    ],
    plan: ["Record codes and freeze frame (note RPM/load at the time).", "Identify cylinder-specific vs random misfire codes.", "Coil swap test (engine off) for single-cylinder codes.", "Inspect plugs; compression test if ignition checks pass."],
    relatedCodes: ["P0300", "P0301", "P0302", "P0303", "P0304", "P0305", "P0306"],
  },
  {
    id: "stalling", label: "Stalling", system: "Engine",
    safety: "Stalling in traffic can cause loss of power assist for steering and brakes. Avoid driving until diagnosed.",
    questions: [
      { id: "when", q: "When does it stall?", options: ["Coming to a stop", "At idle", "While driving", "Right after starting"] },
      { id: "restart", q: "Does it restart immediately?", options: YN },
    ],
    plan: ["Scan for codes and freeze frame.", "Log idle RPM, MAF and throttle position.", "Check battery voltage and terminals.", "Inspect intake for leaks; consult TIS for idle-control guidance."],
    relatedCodes: ["P0171", "P0174"],
  },
  {
    id: "hard-start", label: "Hard start", system: "Starting / fuel",
    questions: [
      { id: "temp", q: "Cold engine, warm engine, or both?", options: ["Cold", "Warm", "Both"] },
      { id: "crank", q: "Does it crank normally?", options: ["Normal speed", "Slow crank", "No crank"] },
    ],
    plan: ["Slow crank: test battery and charging first.", "Normal crank but long start: record codes, coolant temp reading, and consider fuel pressure testing with proper equipment.", "Check coolant temperature reading plausibility at cold start."],
    relatedCodes: ["P0128"],
  },
  {
    id: "overheating", label: "Overheating", system: "Cooling",
    safety: "Stop safely and switch off. NEVER open the radiator or reservoir cap on a hot engine — scalding coolant can spray out. Seek professional help.",
    questions: [
      { id: "gauge", q: "Is the temperature gauge high now?", options: YN },
      { id: "steam", q: "Steam or sweet smell?", options: YN },
      { id: "when", q: "When does it rise?", options: ["Idle / traffic", "Highway", "Both"] },
    ],
    plan: ["Let the engine cool completely before any inspection.", "Check coolant level (cold) and look for leaks.", "Verify cooling fan operation from a safe distance.", "Professional cooling-system pressure test."],
    relatedCodes: ["P0128"],
  },
  {
    id: "fuel-economy", label: "Poor fuel economy", system: "Fuel / emissions",
    questions: [
      { id: "change", q: "Sudden drop or gradual?", options: ["Sudden", "Gradual"] },
      { id: "tyres", q: "Tyre pressures checked?", options: YN },
    ],
    plan: ["Check tyre pressure and brake drag.", "Record codes and log warm-idle fuel trims.", "Check air filter condition.", "Compare sensor data against TIS data-list guidance."],
    relatedCodes: ["P0171", "P0420", "P0133"],
  },
  {
    id: "transmission", label: "Transmission symptoms", system: "Drivetrain",
    questions: [
      { id: "type", q: "What do you notice?", options: ["Harsh shift", "Slipping", "Delayed engagement", "Warning light"] },
      { id: "temp", q: "Worse when hot or cold?", options: ["Hot", "Cold", "No difference"] },
    ],
    plan: ["Record any codes — note that transmission codes may require manufacturer-enhanced tooling to read.", "Note driving conditions when it happens.", "Fluid checks on this vehicle may require a specific procedure — consult TIS or a professional."],
    relatedCodes: [],
  },
  {
    id: "battery", label: "Battery / charging", system: "Electrical",
    questions: [
      { id: "light", q: "Charge warning light on?", options: YN },
      { id: "age", q: "Battery older than ~4 years?", options: YN },
    ],
    plan: ["Measure battery resting voltage (engine off).", "Measure voltage with engine running (stay clear of belts/fan).", "Inspect terminals for corrosion (engine off).", "Professional load test."],
    relatedCodes: [],
  },
  {
    id: "abs", label: "ABS / traction warnings", system: "Chassis",
    safety: "If braking feels abnormal, stop safely and do not drive. Seek professional help.",
    questions: [
      { id: "brake", q: "Does braking feel normal?", options: YN },
      { id: "lights", q: "Which lights?", options: ["ABS", "Traction/VSC", "Brake", "Several"] },
    ],
    plan: ["Chassis (C) codes generally need manufacturer-enhanced scan tools to read.", "Visual check of wheel-speed sensor wiring (vehicle safely supported, engine off).", "Check brake fluid level."],
    relatedCodes: [],
  },
  {
    id: "steering", label: "Steering issues", system: "Chassis",
    safety: "Heavy, erratic or failed steering is a stop-driving condition. Seek professional help.",
    questions: [
      { id: "feel", q: "What do you notice?", options: ["Heavy", "Pulling", "Vibration", "Noise"] },
      { id: "light", q: "Any steering warning light?", options: YN },
    ],
    plan: ["Check tyre pressure and condition.", "Note speed and conditions when it happens.", "Professional inspection of steering and suspension components."],
    relatedCodes: [],
  },
  {
    id: "ac", label: "Air-conditioning", system: "HVAC",
    questions: [
      { id: "cold", q: "Blowing warm, weak, or not at all?", options: ["Warm", "Weak airflow", "No airflow"] },
      { id: "noise", q: "Unusual noise when A/C engages?", options: YN },
    ],
    plan: ["Check cabin air filter.", "Observe whether the compressor engages (from a safe distance).", "Refrigerant service requires certified equipment — professional only."],
    relatedCodes: [],
  },
];

export const STOP_NOW = [
  "Flashing check-engine light (possible catalyst-damaging misfire)",
  "Oil-pressure warning",
  "Overheating / temperature gauge high",
  "Brake or steering failure",
  "Fuel smell or visible leak",
  "Severe abnormal noise",
];
