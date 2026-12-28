---
slug: teaching-kids-day-18-introduction-to-algorithmic-complexity
title: "Introduction to Algorithmic Complexity"
description: "Counting comparisons makes growth rates visible without a stopwatch."
date: 2020-12-08
updated: 2026-12-28
tags: [Teaching Kids Programming, Binary search, Time complexity, Big O notation, Linear search]
lesson:
  day: 18
  titleZh: "算法复杂度初探"
  seconds: 1262
  youtube: "Kcy37ktk2Rg"
  bilibili: https://www.bilibili.com/video/BV1zV41187VC/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithmic-runtime-and-space-complexity/
  practice: https://leetcode.com/problems/search-insert-position/
  related: [2, 3, 314]
---

Counting comparisons makes growth rates visible without a stopwatch.

On a sorted list of 16 entries, a scan might inspect all 16. A binary search that keeps halving its range needs at most five probes. Double the length: the scan budget doubles, but the binary search budget goes up by one.

Draw both counts for sizes 8, 16, 32 and 64. What assumption about the input pays for each halving?

In the worst case the scan counts are 8, 16, 32 and 64. The corresponding binary searches take at most 4, 5, 6 and 7 probes, provided the input is already sorted and we can jump straight to its middle.

Inserting a value is a separate cost. Binary search can find the first slot of a sorted array quickly, but making room there might still mean [moving every existing entry](/posts/teaching-kids-day-348-insertion-sort-in-python-simple-sorting-algorithm) one place to the right.

The same kind of counting works for [testing whether a number is prime](/posts/2026/optimising-prime-testing#counting-the-divisions). For 1,000,003, a better method cuts 1,000,001 divisions to 334.
