---
slug: teaching-kids-day-548-finding-3-digit-even-numbers-recursive-depth-first-search-algorithm
title: "Finding 3-Digit Even Numbers (Recursive Depth First Search Algorithm)"
description: "A search for three-digit even numbers can discard invalid prefixes immediately."
date: 2022-12-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Digit permutations, Even numbers, Depth-first search]
lesson:
  day: 548
  titleZh: "查找3位偶数的算法(递归深度优先搜索算法)"
  seconds: 1044
  youtube: "SP6OXIKYWR8"
  bilibili: https://www.bilibili.com/video/BV16G4y1J7FC/
  xigua: https://www.ixigua.com/7180341741671842360
  helloacm: https://helloacm.com/teaching-kids-programming-finding-3-digit-even-numbers-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/finding-3-digit-even-numbers/
  related: [549, 547]
---

A search for three-digit even numbers can discard invalid prefixes immediately.

Build the number left to right. Reject zero in the hundreds place and [odd digits in the units place](/posts/teaching-kids-day-225-largest-odd-number-in-string). After choosing a digit, decrement its count before recursing and [restore it on return](/posts/teaching-kids-day-111-recursive-permutation-algorithm).

With `[2, 2, 8]` the distinct results are 228, 282 and 822. Branching by digit value avoids duplicating the two identical twos.

Try replacing one of the twos with zero. Now `028` would use the tiles exactly once but fails the first-position rule. A zero is still perfectly legal in either of the other places.

Skip a repeated digit only among choices for the **same** position. With tiles 2, 2 and 8, using a 2 for the hundreds place still leaves another 2 for the tens place. Otherwise 228 would disappear.
