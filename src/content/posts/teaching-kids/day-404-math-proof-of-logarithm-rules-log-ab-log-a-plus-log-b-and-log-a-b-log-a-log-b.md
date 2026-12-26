---
slug: teaching-kids-day-404-math-proof-of-logarithm-rules-log-ab-log-a-plus-log-b-and-log-a-b-log-a-log-b
title: "Math Proof of Logarithm Rules: log(ab)=log(a)+log(b) and log(a/b)=log(a)-log(b)"
description: "Why does multiplying two numbers turn into adding their logarithms?"
date: 2022-02-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Logarithms, Exponent rules, Mathematical proof]
lesson:
  day: 404
  titleZh: "数学对数公式证明: log(ab)=log(a)+log(b) 和 log(a/b)=log(a)-log(b)"
  seconds: 874
  youtube: "SehGoyCAc34"
  bilibili: https://www.bilibili.com/video/BV11S4y1G7V6/
  xigua: https://www.ixigua.com/7063199534435795464
  helloacm: https://helloacm.com/teaching-kids-programming-proof-of-logarithm-rules-logablogalogb-and-loga-bloga-logb/
  practice: https://leetcode.com/problems/powx-n/
  related: [442, 46, 538]
---

Why does multiplying two numbers turn into adding their logarithms?

Write positive numbers `a` and `b` as `Bˣ` and `Bʸ` in the same valid base. Their product has exponent `x + y`, while their quotient has exponent `x - y`.

Check with base two, 8 and 4. The logarithms are 3 and 2, and the product 32 has logarithm 5. What happens for the quotient?

The quotient is 2, whose base-two logarithm is 1. Reversing the division gives a half and a logarithm of -1. This is a good place to check the order of subtraction.

Addition does not follow the product rule. In base two, adding the logarithms of 4 and 4 gives 4. The logarithm of their sum, 8, is only 3. The first answer belongs to their product, 16.
