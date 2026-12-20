---
title: "How many floors? Counting storeys from street photos"
kind: explainer
date: 2026-12-20
line: street
dek: "A building's floor count matters for population estimates, evacuation and energy models, and it is missing from most maps. Street-level photos can fill the gap."
paper: { label: "Sun, Chen, Tian and Zhu, arXiv 2025", href: "https://arxiv.org/abs/2505.18021" }
cover: ../../assets/writing/munich-lod2.jpg
coverAlt: "A 3D view of Munich's LoD2 building models, with roofs in orange"
coverCaption: "Munich in LoD2: 3D building models know the shape of every roof, but not how many floors are inside. A figure from the paper. 3D building data: Bayerische Vermessungsverwaltung, geodaten.bayern.de (modified), CC BY 4.0."
---

Ask a city how many floors each of its buildings has, and most cities cannot tell you. The number rarely sits in cadastral data or 3D city models. Yet it decides how many people live in a block, how long an evacuation takes and how much energy a building uses.

## The question

Anyone walking down a street can count floors. Can a model do the same, at the scale of a whole city, from photos that people already share?

## What we did

With Sining Chen, Yifan Tian and Xiao Xiang Zhu, we built the **Munich Building Floor Dataset**: more than 6,800 geo-tagged street-level images from Mapillary and targeted field photos, each with a verified floor count. The work grew out of Yifan Tian's master's thesis and a first version at EuroCarto 2024.

![A map of Munich with black dots marking the locations of the dataset's street-level images.](../../assets/writing/munich-floor-dataset.jpg)
*Where the images were taken: the dataset covers the whole city, not a few streets.*

The baseline is an end-to-end network that combines classification and regression. It needs no hand-crafted features and works across very different façade styles.

## What we found

- **81.2%** of buildings get exactly the right floor count.
- **97.9%** are within one floor.

## Why it matters

Floor counts turn a 2D footprint into an estimate of floor area, and floor area into people and exposure. That is the link between a map and a disaster risk model.

## Try it yourself

Code and data will be released under an open licence at [github.com/ya0-sun/Munich-SVI-Floor-Benchmark](https://github.com/ya0-sun/Munich-SVI-Floor-Benchmark).
