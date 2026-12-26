---
slug: teaching-kids-day-534-largest-perimeter-triangle-sorting-plus-greedy-algorithm
title: "Largest Perimeter Triangle (Sorting + Greedy Algorithm)"
description: "Which three side lengths make the largest valid triangle?"
date: 2022-10-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Triangle inequality, Sorting, Perimeter]
lesson:
  day: 534
  titleZh: "最大周长三角形(排序+贪心算法)"
  seconds: 833
  youtube: "raQOIBL28Yc"
  bilibili: https://www.bilibili.com/video/BV1MG411P7iT/
  xigua: https://www.ixigua.com/7162320737577992742
  helloacm: https://helloacm.com/teaching-kids-programming-largest-perimeter-triangle-sorting-greedy-algorithm/
  leetcode: https://leetcode.com/problems/largest-perimeter-triangle/
  related: [570, 295]
---

Which three side lengths make the largest valid triangle?

Sort `[2, 3, 4, 9]`. Even the two biggest remaining values cannot reach 9, so no triangle can use 9. The next triple, 2, 3 and 4, works and has perimeter 9.

Scan triples from the largest end. Equality is insufficient because a flattened triangle has no area.

For a fixed largest side, its two immediate predecessors give the greatest possible sum of the other sides. If that pair fails, [every smaller pair](/posts/teaching-kids-day-623-count-pairs-whose-sum-is-less-than-target-two-pointer-algorithm) fails too. This is what lets the scan move past the largest side permanently.

For lengths 2, 3 and 5, the two short sides add up to the longest exactly. The three pieces can lie along one line but cannot enclose any area, so equality must fail the triangle test.
