export type Source = { id: string; label: string; url: string; kind: "manufacturer" | "manual-mirror" | "standard" };

const CHARM = "https://charm.li/Lexus/2008/IS%20350%20V6-3.5L%20(2GR-FSE)/Repair%20and%20Diagnosis";

export const SOURCES = {
  tis: { id: "tis", label: "Toyota/Lexus Technical Information System (TIS)", url: "https://techinfo.toyota.com/", kind: "manufacturer" },
  dtcClear: {
    id: "dtcClear",
    label: "2008 IS 350 — DTC Check / Clear (service manual reference)",
    url: `${CHARM}/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Reading%20and%20Clearing%20Diagnostic%20Trouble%20Codes/DTC%20Check%20%2F%20Clear/`,
    kind: "manual-mirror",
  },
  dataList: {
    id: "dataList",
    label: "2008 IS 350 — Data List / Active Test (service manual reference)",
    url: `${CHARM}/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Scan%20Tool%20Testing%20and%20Procedures/Data%20List%20%2F%20Active%20Test/`,
    kind: "manual-mirror",
  },
  monitors: {
    id: "monitors",
    label: "2008 IS 350 — Monitors, Trips, Drive Cycles and Readiness Codes",
    url: `${CHARM}/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Monitors%2C%20Trips%2C%20Drive%20Cycles%20and%20Readiness%20Codes/`,
    kind: "manual-mirror",
  },
  p0456: {
    id: "p0456",
    label: "2008 IS 350 — P0456 procedure (example requiring Techstream + freeze frame)",
    url: `${CHARM}/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0456/Part%201/`,
    kind: "manual-mirror",
  },
  j2012: {
    id: "j2012",
    label: "SAE J2012 — standardized DTC definitions (generic code titles)",
    url: "https://www.sae.org/standards/content/j2012_201610/",
    kind: "standard",
  },
} satisfies Record<string, Source>;
