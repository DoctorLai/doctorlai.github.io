---
slug: teaching-kids-day-234-count-square-sum-pythagorean-triples
title: "Count Square Sum (Pythagorean) Triples"
description: "How many ordered right-triangle triples fit below a given limit?"
date: 2021-07-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Pythagorean triples, Perfect squares, Counting]
lesson:
  day: 234
  titleZh: "数勾股定理三元组"
  seconds: 1525
  youtube: "Nf7c2QKVkBM"
  bilibili: https://www.bilibili.com/video/BV1Cb4y1r7dx/
  helloacm: https://helloacm.com/teaching-kids-programming-count-square-sum-pythagorean-triples/
  leetcode: https://leetcode.com/problems/count-square-sum-triples/
  related: [50, 70]
---

How many ordered right-triangle triples fit below a given limit?

With a limit of 5, both `(3, 4, 5)` and `(4, 3, 5)` count. An [unordered enumeration](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) of the legs needs to double each successful pair.

Precompute the squares of all allowed hypotenuses. A single membership test now replaces a third loop over potential side lengths.

Increasing the limit from 5 to 10 adds the scaled triple with legs 6 and 8. Each triangle still contributes both orientations, so the total becomes four.

We can check a candidate without taking a square root. Put the [squares up to the limit in a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). The legs 5 and 12 give 169, which first enters that set when the limit reaches 13.
