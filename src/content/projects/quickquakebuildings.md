---
title: "QuickQuakeBuildings"
line: risk
years: "2023–2025"
role: "First author"
summary: "An open SAR-optical dataset for detecting damaged buildings quickly after an earthquake."
order: 4
links:
  - { label: "Paper, IEEE GRSL 2024", href: "https://ieeexplore.ieee.org/document/10542156" }
  - { label: "Dataset and code", href: "https://github.com/ya0-sun/PostEQ-SARopt-BuildingDamage" }
cover: ../../assets/projects/quickquake-patches.jpg
coverAlt: "SAR image patches above optical patches of the same buildings, intact on the left, damaged on the right"
coverCaption: "The same buildings in SAR (top) and optical (bottom) imagery after the 2023 Türkiye–Syria earthquakes: intact on the left, damaged on the right."
---

After the 2023 Türkiye–Syria earthquakes, responders needed to know which buildings had collapsed, and fast. Optical images are easy to read but need daylight and clear skies; SAR images arrive regardless of weather, but are hard to interpret. QuickQuakeBuildings pairs the two.

- **The data.** A Capella Space SAR image acquired three days after the earthquake, Maxar optical imagery from its open data programme, and building footprints with damage labels from OpenStreetMap via the Humanitarian OpenStreetMap Team. More than four thousand buildings, labelled damaged or intact.
- **The baselines.** Networks trained on SAR and optical together, on SAR alone and on optical alone, so that others can measure how much each source contributes.
- **Open.** Code under MIT; imagery under CC BY 4.0; OSM-derived labels under ODbL.

**Follow-ups.** A benchmark for damage detection from a single post-event VHR SAR image (Gi4DM 2024), and damage-level estimation from very-high-resolution imagery, led by Ridvan Kuzu (Living Planet Symposium 2025). In the TUM seminar, Colin Moldenhauer simulated SAR images of earthquake-damaged buildings and Congyue Ren reviewed remote sensing for earthquake damage.
