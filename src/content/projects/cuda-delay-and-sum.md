---
title: GPU image reconstruction
summary: 3D photoacoustic tomography on the GPU, written in CUDA C.
image: ../../assets/projects/cuda.png
imageAlt: Diagram of transducer elements sending rays to voxels of a 2×2×2 image, each ray handled by a CUDA thread.
links:
  - label: Code
    url: https://github.com/amir-refaee/past-projects/blob/main/PAT.py
order: 4
---

Delay-and-sum beamforming, with one thread per transducer–voxel pair.
