---
title: "Seeing collapsed buildings through the clouds"
kind: explainer
date: 2026-12-20
line: risk
dek: "Why we paired radar and optical images from the 2023 Türkiye–Syria earthquakes into one open dataset, and what it lets others test."
paper: { label: "Sun, Wang and Eineder, IEEE GRSL 2024", href: "https://ieeexplore.ieee.org/document/10542156" }
cover: ../../assets/projects/quickquake-patches.jpg
coverAlt: "Image patches of the same buildings after the earthquake: SAR on top, optical below"
coverCaption: "The same buildings in SAR (top) and optical (bottom) imagery, from the dataset."
---

On 6 February 2023, two earthquakes struck southern Türkiye and northern Syria. In the days after, one question mattered more than any other for responders: which buildings have collapsed, and where?

## The question

Satellites can answer that question, but each kind answers it differently. Optical images look like photographs: easy to read, but useless at night or under cloud. Radar (SAR) images can be taken in any weather, day or night, but a collapsed building in a SAR image does not look like a collapsed building. Can the two be combined, and how much does each contribute?

## What we did

Together with Yi Wang and Michael Eineder, I built **QuickQuakeBuildings**, a dataset that puts both views of the same buildings side by side:

- a **SAR image** from Capella Space's open data, acquired three days after the earthquake;
- **optical imagery** from Maxar's open data programme;
- **building footprints and damage labels** from OpenStreetMap, mapped by the Humanitarian OpenStreetMap Team community.

That gives more than four thousand buildings, each labelled damaged or intact. Damaged buildings are a small minority, as they are in every real disaster, which makes the task harder and more honest.

## What we provide

Baselines for three settings: SAR and optical together, SAR alone, and optical alone. The point is not one winning number, but a fair way to measure what radar adds when optical images are late or cloudy.

## What we found

Averaged over five folds, the best model reaches an F1 score of **0.28 with SAR alone**, **0.61 with optical alone** and **0.67 with both**. SAR on its own is hard, which is exactly why the dataset is useful: it measures how far radar-only methods still have to go, and shows that radar adds to optical even when both are available.

## Why it matters

When clouds or darkness block optical satellites, a radar image may be the only one available. Methods that work on SAR alone can shorten the time between the event and the first damage map.

## Try it yourself

Code and data are on [GitHub](https://github.com/ya0-sun/PostEQ-SARopt-BuildingDamage). The code is MIT-licensed; the imagery is CC BY 4.0 and the labels ODbL.
