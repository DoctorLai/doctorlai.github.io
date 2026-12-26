---
slug: teaching-kids-day-327-high-accuracy-multiplication-algorithm-multiply-strings
title: "High Accuracy Multiplication Algorithm (Multiply Strings)"
description: "Pencil-and-paper multiplication works even when neither input fits in a machine integer."
date: 2021-11-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Big integers, Multiplication, Carry propagation]
lesson:
  day: 327
  titleZh: "高精度乘法运算(两大数相乘算法)"
  seconds: 1377
  youtube: "qxRKi8aYhbs"
  bilibili: https://www.bilibili.com/video/BV1cQ4y1D761/
  xigua: https://www.ixigua.com/7027813406459560462
  helloacm: https://helloacm.com/teaching-kids-programming-high-accuracy-multiplication-algorithm-multiply-strings/
  leetcode: https://leetcode.com/problems/multiply-strings/
  related: [257, 106]
---

Pencil-and-paper multiplication works even when neither input fits in a machine integer.

For `23 × 14`, collect products by place value: 12 units, 11 tens and 2 hundreds. [Carry one from the units](/posts/teaching-kids-day-73-add-one-to-list) and another from the tens to get 322.

Reserve at most the sum of the input lengths in digits. After carrying, remove leading zeroes but leave one digit when the product is zero.

The units column is `3 × 4`, and the tens column is `2 × 4 + 3 × 1`. Each product goes into the column given by the sum of its two positions counted from the right.

Multiplying two two-digit numbers cannot need more than four places: even `99 × 99` is 9801. Reserve four slots and remove unused leading zeroes, keeping one zero for a zero product.
