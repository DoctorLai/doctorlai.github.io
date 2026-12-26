---
slug: teaching-kids-day-13-algos-of-greatest-common-divisor-and-least-common-multiples
title: "Algos of Greatest Common Divisor and Least Common Multiples"
description: "Why does Euclid's algorithm keep the remainder?"
date: 2020-12-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Greatest common divisor, Least common multiple, Euclidean algorithm]
lesson:
  day: 13
  titleZh: "求最大公约数和最小公倍数的算法"
  seconds: 387
  youtube: "mmvdrFYu5X0"
  bilibili: https://www.bilibili.com/video/BV1XK41137KA/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-of-greatest-common-divisor-and-least-common-multiples/
  justyy: https://justyy.com/archives/69100
  practice: https://leetcode.com/problems/find-greatest-common-divisor-of-array/
  related: [529, 252, 531]
---

Why does Euclid's algorithm keep the remainder?

A number dividing both 18 and 12 also divides `18 - 12`. Replacing 18 with its remainder 6 preserves every common divisor. The next remainder is zero, so the greatest common divisor is 6.

For positive inputs the least common multiple is `18 / 6 * 12 = 36`. Mark the multiples of each number to check it.

A timetable makes the difference between the two answers easier to see. Bells ringing every 12 and 18 minutes can both be marked on a six-minute grid, but after ringing together they next coincide 36 minutes later.

For the array exercise, find the smallest and largest entries first. On `[6, 7, 15]` the required answer is 3. Including the middle value in the GCD would change it to 1.
