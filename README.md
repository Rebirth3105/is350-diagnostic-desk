# IS350 Diagnostic Desk

Build a polished, usable MVP web app called "IS350 Diagnostic Desk" for diagnosing a 2008 Lexus IS 350 (2GR-FSE 3.5L V6), with the vehicle profile clearly marked as a configurable starting profile because market/trim/production differences must be confirmed by the user.

PURPOSE
A practical owner/mechanic diagnostic assistant. It must not claim to replace Toyota/Lexus Techstream or a qualified technician, and must never present a probable cause as a confirmed failed part. Distinguish observed data, diagnostic hypotheses, and tests needed to confirm.

RESEARCH / TECHNICAL BASIS
Use manufacturer documentation as the primary source: Toyota/Lexus Technical Information System (TIS) https://techinfo.toyota.com/ (2008 Lexus repair manuals, wiring diagrams, service bulletins, Techstream information). Toyota TIS explains its library includes repair manuals, wiring diagrams and service bulletins, and that Techstream scan-tool software/ECU calibration access is a separate professional-level capability. Relevant publicly viewable 2008 IS 350 service-manual references include:
- DTC check/clear and warning about recording codes and freeze-frame data before clearing: https://charm.li/Lexus/2008/IS%20350%20V6-3.5L%20(2GR-FSE)/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Reading%20and%20Clearing%20Diagnostic%20Trouble%20Codes/DTC%20Check%20%2F%20Clear/
- Engine data list / active test overview: https://charm.li/Lexus/2008/IS%20350%20V6-3.5L%20(2GR-FSE)/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Scan%20Tool%20Testing%20and%20Procedures/Data%20List%20%2F%20Active%20Test/
- Readiness monitors: https://charm.li/Lexus/2008/IS%20350%20V6-3.5L%20(2GR-FSE)/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Monitors%2C%20Trips%2C%20Drive%20Cycles%20and%20Readiness%20Codes/
- Example DTC procedure requiring Techstream and freeze-frame review: https://charm.li/Lexus/2008/IS%20350%20V6-3.5L%20(2GR-FSE)/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0456/Part%201/
Do not scrape or reproduce copyrighted manual text. Link to references and write original summaries. Where exact 2008 IS 350-specific evidence is unavailable, label the information generic OBD-II or unverified rather than inventing specifications.

MVP FEATURES
1. Dashboard with vehicle profile: 2008 Lexus IS 350, engine 2GR-FSE 3.5L V6, transmission/market/VIN optional and user-editable. Display connection status as "Manual mode — no adapter connected" by default.
2. Guided scan workflow: ignition/engine state prompts; user can manually enter or paste DTC codes; record current/pending/permanent status where known; never fabricate a live scan.
3. DTC lookup for common generic OBD-II codes with explanations, system/category, severity/urgency, likely causes ranked as hypotheses, safe first checks, tests to confirm, and when to stop driving/seek professional help. Seed a modest set of well-known generic codes (e.g. P0300-P0306, P0171/P0174, P0420/P0430, P0441/P0455/P0456, P0128, P013x) with careful caveats. Unknown codes should show "not in local database" and allow adding notes, not guess.
4. Symptom-based guided intake: check-engine light (steady/flashing), rough idle, misfire, stalling, hard start, overheating, poor fuel economy, transmission symptoms, battery/charging, ABS/traction, steering, air-conditioning. Ask relevant follow-up questions and show a structured inspection plan; do not make a definitive diagnosis from symptoms alone.
5. Freeze-frame and live-data worksheet: fields for RPM, coolant temperature, vehicle speed, calculated load, short/long fuel trims, MAF, throttle position, O2/A/F sensor values, fuel pressure if actually available. Support manual entry and CSV/JSON export. Clearly mark sample/demo data.
6. Diagnostic session history saved locally in browser with export/import and print-friendly report. Include date, vehicle profile, codes, symptoms, readings, notes, findings, and next steps.
7. Educational pages: OBD-II basics, where to find DLC3/OBD connector (say verify location in owner's manual), what an adapter does, generic vs manufacturer-enhanced diagnostics, readiness monitors.
8. A future hardware connection panel that is honest: generic OBD-II requires a compatible adapter and supported transport. Do not pretend browser app is connected. Show adapter status unavailable/not implemented. Explain that full Lexus module scans and bidirectional active tests generally need Toyota/Lexus-compatible tooling such as Techstream and compatible interface. Never send active-test commands, clear codes, program ECUs, or change vehicle settings in this MVP.

DESIGN
Premium dark automotive diagnostic workstation aesthetic, clean high-contrast layout, responsive desktop/tablet/mobile, accessible labels, clear status colors, restrained Lexus-inspired styling without using protected logos. Use realistic charts only for actual or explicitly labeled demo data. Include global search and clear navigation.

SAFETY / DATA INTEGRITY
Prominent disclaimer: informational aid, not a substitute for professional diagnosis. If MIL/check-engine light flashes, advise stopping safely and avoiding continued driving due to possible catalyst-damaging misfire; if oil-pressure warning, overheating, brake/steering failure, fuel smell/leak, or severe abnormal noise, stop safely and seek professional help. Never advise touching high-voltage or moving/hot components. Do not clear DTCs before saving codes and freeze-frame data. No AI-generated code definitions without source/verification. Store user data locally by default; do not request unnecessary personal data.

ENGINEERING
Implement functional navigation, forms, search, code lookup, session persistence, export/import, report print view, and useful empty states. Seed content with transparent source links and confidence labels. Add tests for DTC parsing, unknown-code handling, session save/load, and export. Make it a strong front-end MVP; clearly separate future OBD adapter integration from current implemented capabilities.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6ada4036-0255-4e75-9e92-42ac5729f67a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
