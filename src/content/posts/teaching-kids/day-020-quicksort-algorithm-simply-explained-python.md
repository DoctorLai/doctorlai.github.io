---
slug: teaching-kids-day-20-quicksort-algorithm-simply-explained-python
title: "QuickSort Algorithm Simply Explained (Python)"
description: "Quicksort makes progress by putting values on the correct side of a pivot."
date: 2020-12-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Quicksort, Partitioning, Divide and conquer]
lesson:
  day: 20
  titleZh: "快排序算法 (Python)"
  seconds: 945
  youtube: "g8WvhdO6TSo"
  bilibili: https://www.bilibili.com/video/BV15f4y1i7Vt/
  helloacm: https://helloacm.com/teaching-kids-programming-quicksort-algorithm-simply-explained/
  leetcode: https://leetcode.com/problems/sort-an-array/
  related: [21, 346]
---

Quicksort makes progress by putting values on the correct side of a pivot.

With pivot 4, split `[4, 1, 6, 4, 2]` into `[1, 2]`, `[4, 4]` and `[6]`. Sort the outer groups recursively and keep the equal group intact.

Try an all-equal input. Sending every equal element back into a [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes) can leave a subproblem exactly as large as the original.

A poor pivot can leave almost the whole input on one side. Choosing the first item of an already sorted list gives a recursion chain of sizes `n`, `n - 1`, `n - 2` and so on, costing [quadratic work](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity).

Shuffle seven distinct cards and compare two choices of pivot. The smallest card leaves six on one side. The fourth smallest leaves three on each side, so the longest remaining pile is half as long.
