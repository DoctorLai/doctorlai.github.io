---
slug: teaching-kids-day-531-minimum-split-into-subarrays-with-gcd-greater-than-one-greedy-algorithm
title: "Minimum Split Into Subarrays With GCD Greater Than One (Greedy Algorithm)"
description: "A running greatest common divisor can stay the same or decrease, but never increase."
date: 2022-10-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Greatest common divisor, Subarrays, Partitioning]
lesson:
  day: 531
  titleZh: "最小分割最大公约数GCD大于一的子数组(贪心算法)"
  seconds: 650
  youtube: "hkh-m5sEq8s"
  bilibili: https://www.bilibili.com/video/BV1Zt4y1u7VN/
  xigua: https://www.ixigua.com/7158195620803510796
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-split-into-subarrays-with-gcd-greater-than-one-greedy-algorithm/
  leetcode: https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/
  related: [13, 529]
---

A running greatest common divisor can stay the same or decrease, but never increase.

For `[6, 10, 15]`, the first two values share factor 2. Including 15 reduces the common divisor to 1. End the first segment before 15 and start a new one there.

Once the divisor reaches one, no later value can repair that segment. Taking the longest valid prefix leaves the shortest remaining suffix.

A one-element segment has the element itself as its greatest common divisor. If the input contains 1, no segment covering it can satisfy the rule. That provides a quick impossibility check.

Why can we move the cut farther right? Any part left over from the next valid segment still shares that segment's common factor. Shortening it at the front cannot invalidate the remaining entries.
