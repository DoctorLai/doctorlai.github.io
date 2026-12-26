---
slug: teaching-kids-day-706-two-ways-to-prove-square-root-of-two-is-irrational-proof-by-contradiction-and-geometric-infinite-descent
title: "Two Ways to Prove Square Root of Two is Irrational (proof by contradiction and geometric infinite descent)"
description: "Could a square with integer sides have an integer diagonal?"
date: 2025-05-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Irrational numbers, Proof by contradiction, Infinite descent]
lesson:
  day: 706
  titleZh: "证明根号2是个无理数的两种方法(反正法/几何无限下降法)"
  seconds: 1523
  youtube: "qETGjk_RCLM"
  bilibili: https://www.bilibili.com/video/BV1FU4GzpEcf/
  weibo: https://weibo.com/1858482220/Q8HzqtHpE
  facebook: https://www.facebook.com/reel/1717876042529973
  helloacm: https://helloacm.com/teaching-kids-programming-two-ways-to-prove-square-root-of-two-is-irrational-proof-by-contradiction-and-geometric-infinite-descent/
  justyy: https://justyy.com/archives/70104
  practice: https://leetcode.com/problems/sqrtx/
  related: [49, 50, 701]
---

Could a square with integer sides have an integer diagonal?

Suppose `a² = 2b²` with a and b [sharing no common factor](/posts/teaching-kids-day-403-math-simplified-fractions-where-denominator-is-less-than-or-equal-to-n). The square on the left is even, so a is even. Substituting `a = 2k` makes `b² = 2k²`, so b is even too. This contradicts the starting assumption.

There is also a descent argument. A right isosceles triangle with legs b and hypotenuse a would give a smaller one with legs `a - b` and hypotenuse `2b - a`. Check the squares. Positive integer lengths cannot shrink forever.

The inequalities `b < a < 2b` keep both new lengths positive. Substituting `a² = 2b²` into `(2b - a)²` gives `2(a - b)²`, so the smaller triangle really does satisfy the same equation.

An integer square-root routine answers a narrower question. It can show that 2 lies between `1²` and `2²`. That rules out an integer root, but ruling out **every fraction** needs the extra argument about common factors.
