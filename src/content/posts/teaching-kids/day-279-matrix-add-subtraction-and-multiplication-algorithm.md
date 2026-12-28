---
slug: teaching-kids-day-279-matrix-add-subtraction-and-multiplication-algorithm
title: "Matrix Add - Subtraction and Multiplication Algorithm"
description: "Matrix addition and multiplication use different compatibility tests."
date: 2021-09-06
updated: 2026-12-28
tags: [Teaching Kids Programming, Matrices, Linear algebra, Matrix multiplication, Dot product]
lesson:
  day: 279
  titleZh: "矩阵的加减相乘算法"
  seconds: 1644
  youtube: "lBXNRLVyU7Q"
  bilibili: https://www.bilibili.com/video/BV1U64y1Y7q8/
  helloacm: https://helloacm.com/teaching-kids-programming-matrix-add-subtraction-and-multiplication-algorithm/
  practice: https://leetcode.com/problems/sparse-matrix-multiplication/
  related: [278, 280, 655]
---

Matrix addition and multiplication use different compatibility tests.

Two matrices of the same shape can be added entry by entry. To multiply, the length of each row on the left must equal the length of each column on the right.

Multiply row `[2, 3]` by column `[4, 5]` to get 23. Predict the output shape for a two-by-three matrix times a three-by-four matrix.

Each of the two rows on the left [meets each of the four columns](/posts/teaching-kids-day-499-introduction-to-cartesian-product-math) on the right. That gives eight answers arranged in a two-by-four matrix, with three multiplications in each dot product.

A zero at position `k` of the left row contributes nothing to any entry in that output row. We can skip the whole corresponding row of the right matrix for that step.

In a large matrix product, every number gets used many times. That's one reason [GPUs are so good at it](/posts/2026/introduction-to-amd-rocm#why-is-the-gpu-waiting).
