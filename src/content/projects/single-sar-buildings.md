---
title: "Building height from a single SAR image"
line: cities
years: "2016–2021"
role: "PhD research, TUM and DLR"
summary: "Large-scale LoD1 building models from one SAR image and existing GIS footprints, instead of costly stacks of images or airborne surveys."
order: 6
links: []
cover: ../../assets/projects/sar-height-steps.jpg
coverAlt: "Four panels: a SAR image, building footprints, predicted bounding boxes and the resulting LoD1 building models."
coverCaption: "From one SAR image to 3D: (a) TerraSAR-X image, (b) GIS building footprints, (c) predicted bounding boxes, (d) LoD1 building models (ISPRS J. 2021, Fig. 1)."
---

SAR satellites see through clouds and at night, which makes them the most reliable eye on a city after a disaster. But a single SAR image is hard to read: buildings lean, overlap and cast shadows in ways that optical images do not.

My PhD asked whether one SAR image is enough to reconstruct the 3D shape of every building in a city. The work came in three steps:

1. **Registration.** Align a single SAR image with GIS building footprints in dense urban areas, so that each building in the image knows which footprint it belongs to.
2. **Segmentation.** CG-Net, a GIS-aware network that segments individual buildings in very-high-resolution SAR images.

   ![Individual buildings segmented by CG-Net across a TerraSAR-X image of central Berlin, each in its own colour.](../../assets/projects/cgnet-berlin.jpg)
   *CG-Net results over central Berlin. Each colour is one building; the overlaps are layover, where tall buildings lean onto their neighbours in the radar view (IEEE TGRS, Fig. 17).*
3. **Height.** A bounding-box regression network that retrieves building heights at city scale.

Together they produce LoD1 building models from one image. The dissertation is *Large-scale LoD1 Building Model Reconstruction from a Single SAR Image* (TUM, 2021).

![LoD1 building models of Berlin, coloured by height, laid over the SAR image.](../../assets/projects/cgnet-lod1.jpg)
*LoD1 models of Berlin reconstructed from one SAR image, coloured by height from 0 to 80 m (IEEE TGRS, Fig. 18).*

## BerlinBuildingSAR

The PhD left one gap: there was no open benchmark for reading buildings in a single SAR image. **BerlinBuildingSAR (BBS)** fills it. It pairs a TerraSAR-X image of all 12 Berlin districts with labels derived automatically from the city's LoD2 building models, and supports three tasks: building segmentation, individual building segmentation and height estimation. The paper is in preparation.

![The 3D building models of Berlin used to derive the labels.](../../assets/projects/bbs-berlin-lod2.jpg)
*The LoD2 models behind the labels. Building models: Berlin 3D-Download Portal.*

![Building footprints of the 12 Berlin districts, each in its own colour, over the SAR image.](../../assets/projects/bbs-districts.jpg)
*Footprints of the 12 Berlin districts on the SAR image.*
