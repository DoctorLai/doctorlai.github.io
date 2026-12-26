---
slug: teaching-kids-day-33-sum-of-first-n-even-numbers-with-mathematic-induction
title: "Sum of First N Even Numbers (with Mathematic Induction)"
description: "The sum of the first few even numbers has a simple rectangular picture."
date: 2020-12-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Even numbers, Arithmetic series, Mathematical induction]
lesson:
  day: 33
  titleZh: "求前N个偶数之和(数学归纳法)"
  seconds: 1096
  youtube: "p72HI0HGW80"
  bilibili: https://www.bilibili.com/video/BV1RK411u7j6/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-first-n-even-numbers-with-mathematic-induction/
  practice: https://leetcode.com/problems/sum-multiples/
  related: [17, 32]
---

The sum of the first few even numbers has a simple rectangular picture.

Pair `2 + 4 + 6 + 8` with twice the sum `1 + 2 + 3 + 4`. Both give 20, the area of a rectangle with sides 4 and 5.

Assume the first `n` even numbers total `n(n+1)`. Add `2(n+1)` and factor the result to obtain the next rectangle.

Factoring out `n + 1` gives `(n + 1)(n + 2)`. For the next rectangle after 4 by 5, the area grows from 20 to 30, exactly ten extra squares.

Pair the terms from opposite ends. In `2 + 4 + 6 + 8 + 10`, each outside pair totals 12 and the unpaired middle term is 6. The [average term](/posts/teaching-kids-day-14-compute-the-average-and-median) is therefore 6.
