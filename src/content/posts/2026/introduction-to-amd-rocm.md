---
title: A Light Introduction to AMD ROCm
description: ROCm is AMD's answer to CUDA. Here's what it is, what the code looks like, and why a very fast GPU can spend most of its time waiting.
date: 2026-12-26
tags: [AMD, ROCm, GPU, Parallel computing, AI, PyTorch]
---

I wanted to understand GPU computing beyond NVIDIA's CUDA, so I've been learning about AMD's ROCm. I'm now an [AMD ROCm Certified Associate](https://www.credly.com/badges/3ceda343-f48b-483e-8230-fcf346e06b82), and here's a light introduction for anyone who's curious.

## What is ROCm?

ROCm is AMD's open-source software for running AI and other heavy computing on its GPUs. It does the job that CUDA does for NVIDIA. The name [used to stand for Radeon Open Compute](https://rocm.blogs.amd.com/ecosystems-and-partners/rocm-revisited-ecosy/README.html), but now it's just a name.

Three more names come up a lot:

- **HIP** is the C++ you write GPU code in. It looks a lot like CUDA.
- **Instinct** is AMD's range of GPUs for data centres.
- **Radeon** is its range for PCs and workstations.

## If you know CUDA

You already know most of this. You just need the new names:

| NVIDIA | AMD | What it is |
| --- | --- | --- |
| Streaming Multiprocessor | Compute Unit | One of the GPU's many cores |
| Warp of 32 | Wavefront of 64 (on Instinct) | Threads that run in step |
| cuBLAS | rocBLAS | Matrix maths |
| cuDNN | MIOpen | Neural network layers |
| NCCL | RCCL | Messages between GPUs |
| `nvidia-smi` | `amd-smi` | Monitoring |

Even the code looks familiar. This HIP kernel adds two arrays:

```cpp
__global__ void vec_add(const float* a, const float* b, float* c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) c[i] = a[i] + b[i];
}
```

What's different from CUDA? Nothing! The same kernel works in both. The changes are in the code around it, where `cudaMalloc()` becomes `hipMalloc()` and so on. AMD's [HIPIFY tools](https://rocm.docs.amd.com/projects/HIPIFY/en/latest/index.html) can do most of that renaming for you.

Just watch out for the 64 in that table. If you launch threads in blocks of 32, each block fills an NVIDIA warp exactly, but only half of a wavefront on an Instinct GPU.

## PyTorch still calls it cuda

You don't have to write any C++, though. PyTorch runs on AMD GPUs too, and [the device is still called `cuda`](https://docs.pytorch.org/docs/stable/notes/hip.html):

```python
import torch

x = torch.ones(3, device="cuda")  # yes, even on an AMD GPU
print(torch.version.hip)          # the HIP version
```

That's deliberate, so existing code runs with few changes or none. There's no NVIDIA software underneath.

## Why is the GPU waiting?

On paper, an [Instinct MI300X](https://www.amd.com/en/products/accelerators/instinct/mi300/mi300x.html) can do 163 trillion 32-bit calculations a second. How many can it do when it runs this line on a very long array?

```cpp
y[i] = a * x[i] + y[i];
```

Fewer than one trillion! Each element only needs two calculations, a multiply and an add. But it also has to move 12 bytes: read `x`, read `y` and write `y`, at four bytes each. The memory can move 5.3 TB a second, which is enough for 0.88 trillion calculations. **That's about 0.5% of what the chip can do.** The rest of the time, it's waiting.

[![Chart of an MI300X's top speed. It climbs with the number of calculations for every byte moved, then goes flat at 163.4 trillion a second. The line of code above is near the bottom of the slope, and multiplying two 1,024 × 1,024 matrices is on the flat part.](../../images/mi300x-roofline.png)](/images/mi300x-roofline)

[Multiplying two big matrices](/posts/teaching-kids-day-279-matrix-add-subtraction-and-multiplication-algorithm) suits a GPU much better, because every number gets used again and again. The more calculations you do with each byte, the faster you can go, until you reach the chip's own limit. This is called the [roofline model](https://en.wikipedia.org/wiki/Roofline_model), and you can see why.

## When 256 + 1 is 256

AI models don't need every number to be exact. [BF16](https://en.wikipedia.org/wiki/Bfloat16_floating-point_format) is a 16-bit format that's popular for training, and it has no way to store 257. Add 1 to 256 and you still get 256!

The reward is speed. With 16-bit numbers, the MI300X can do up to 1,307 trillion calculations a second, eight times as many as with 32-bit ones. To stop the small errors piling up, matrix multiplications usually keep their running totals in 32 bits.

## Want to try it?

Not every AMD GPU works with every version of ROCm, so check the [compatibility matrix](https://rocm.docs.amd.com/en/latest/compatibility/compatibility-matrix.html) before you install anything. If you don't have an AMD GPU, you can rent an MI300X on the [AMD Developer Cloud](https://www.amd.com/en/developer/resources/cloud-access/amd-developer-cloud.html) or apply for some free credit.

What I enjoyed most is how little of this is really about AMD. Slow memory and rounding errors are a problem on anyone's GPU.

_[LinkedIn post](https://www.linkedin.com/posts/doctorlai_amd-rocm-gpucomputing-share-7542643751924465664-CiBY/)_

_AMD ROCm™ is a trademark of Advanced Micro Devices, Inc._
