---
title: What limits an AMD Instinct MI300X?
image: ./mi300x-roofline.png
alt: Chart of top speed against calculations for every byte moved. It climbs until 31 calculations per byte, then stays flat at 163.4 trillion a second. The code y = a × x + y is near the bottom at 0.88 trillion, and a 1,024 × 1,024 matrix multiply is on the flat part.
date: 2026-12-26
---

How fast an MI300X could go on paper with 32-bit numbers, worked out from [AMD's published figures](https://www.amd.com/en/products/accelerators/instinct/mi300/mi300x.html). Each gridline is ten times the one before. I explain the two examples in [my light introduction to AMD ROCm](/posts/2026/introduction-to-amd-rocm#why-is-the-gpu-waiting).
