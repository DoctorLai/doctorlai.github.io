---
slug: teaching-kids-day-324-linear-equation-with-two-unknowns-chicken-and-rabbit-problem
title: "Linear Equation with Two Unknowns (Chicken and Rabbit Problem)"
description: "Can head and leg counts tell chickens and rabbits apart?"
date: 2021-11-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Linear equations, Elimination, Word problems]
lesson:
  day: 324
  titleZh: "穷举算法或二元一次方程解鸡兔同笼问题"
  seconds: 1817
  youtube: "sUlo8qZWMFk"
  bilibili: https://www.bilibili.com/video/BV1v44y1i7tj/
  xigua: https://www.ixigua.com/7026862069878096398
  helloacm: https://helloacm.com/teaching-kids-programming-linear-equation-with-two-unknowns-chicken-and-rabbit-problem/
  practice: https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/
  related: [655]
---

Can head and leg counts tell chickens and rabbits apart?

For ten heads and 28 legs, imagine first that all ten animals are chickens. That accounts for 20 legs. Each rabbit replacing a chicken adds two, so the eight extra legs mean four rabbits and six chickens.

Try 29 legs, then 42. Check both divisibility and whether the computed animal counts are nonnegative.

With ten heads the smallest possible leg count is 20 and the largest is 40. A count of 29 fails the parity test, whereas 42 is even but lies outside that range.

Start instead with ten rabbits. Their forty legs exceed 28 by twelve. Each replacement with a chicken removes two legs, so six replacements give the same answer from the other direction.
