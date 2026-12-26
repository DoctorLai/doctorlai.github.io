---
slug: teaching-kids-day-642-recursive-algorithms-to-compute-the-k-th-symbol-in-grammar
title: "Recursive Algorithms to Compute the K-th Symbol in Grammar"
description: "A symbol in the grammar can be found by following its ancestors instead of building a whole row."
date: 2023-10-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Binary grammar, Parent-child relations, Parity]
lesson:
  day: 642
  titleZh: "计算语法中第 K 个符号的递归算法"
  seconds: 1124
  youtube: "E5nduS4CAQ8"
  bilibili: https://www.bilibili.com/video/BV1WQ4y187tA/
  xigua: https://www.ixigua.com/7300256491494179391
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithms-to-compute-the-k-th-symbol-in-grammar/
  leetcode: https://leetcode.com/problems/k-th-symbol-in-grammar/
  related: [465, 621]
---

A symbol in the grammar can be found by following its ancestors instead of building a whole row.

Each 0 expands to `01` and each 1 to `10`. In one-based indexing an odd child copies its parent and an even child flips it. The parent index is `(k + 1) // 2`.

Row four begins `01101001`. Trace position 6 back to the single starting zero and count the flips.

Position 6 is the second child of position 3, itself the first child of position 2. That position is the second child of the original 0. Two flips bring the answer back to 0.

Write `k - 1` in binary. Each one records a turn towards a second child and therefore one flip. For position 6 the [binary digits of 5](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) are `101`, with two flips that cancel.
