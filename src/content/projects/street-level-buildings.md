---
title: "What satellites cannot see"
line: street
years: "2022–"
role: "Lead, with master's students at TUM and DLR"
summary: "Floor numbers, building age and structural type from street-level and crowdsourced imagery, now with vision-language models."
order: 1
links:
  - { label: "EGU26 abstract", href: "https://meetingorganizer.copernicus.org/EGU26/EGU26-23030.html" }
  - { label: "EGU26 poster (PDF)", href: "/slides/EGU26-Poster-Sun.pdf" }
  - { label: "Munich floor-number dataset", href: "https://arxiv.org/abs/2505.18021" }
cover: ../../assets/projects/santiago-vlm.jpg
coverAlt: "Map of Santiago de Chile covered with points for annotated buildings"
coverCaption: "More than 29,000 annotated building façades across Santiago de Chile, used to test vision-language models (EGU26)."
---

Exposure and vulnerability models need to know more about a building than its footprint and height: how many floors it has, how old it is, what it is made of. These attributes are visible from the street, not from orbit.

This line of work uses street-level imagery, much of it crowdsourced on Mapillary, to fill in those attributes at scale:

- **Floor numbers.** Over 6,800 Munich street-level images with verified floor counts, and a baseline that gets 97.9% of buildings within one floor (EuroCarto 2024, arXiv 2025). It grew out of Yifan Tian's master's thesis.
- **Structural exposure with vision-language models.** Can a VLM infer engineering-relevant attributes directly from street-level imagery? On more than 29,000 annotated façade images from Santiago de Chile, fine-tuned VLMs come close to a dedicated CNN across five structural attributes. First results at EGU26, from Ahmed Abdelsalam's master's thesis, show promise for scalable, low-cost exposure modelling, and show where domain adaptation is still needed.
- **Windows** from street-view images (Sumeer Koirala, master's thesis), and a **workflow for curating and annotating street-view imagery** (Valerio Costa, master's thesis, ongoing).
