---
slug: teaching-kids-day-106-multipy-two-integers-without-multipy-division-and-bit-shifting
title: "Multiply Two Integers Without Multiply - Division & Bit Shifting"
description: "Can we multiply using addition and subtraction alone?"
date: 2021-03-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Multiplication, Bit shifts, Doubling]
lesson:
  day: 106
  titleZh: "不用乘号除号和比特移位来计算两整数乘法"
  seconds: 852
  youtube: "Tw05IDsebr0"
  bilibili: https://www.bilibili.com/video/BV1My4y1a7yA/
  helloacm: https://helloacm.com/teaching-kids-programming-multipy-two-integers-without-multiplication-division-and-bit-shifting/
  practice: https://leetcode.com/problems/divide-two-integers/
  related: [54, 327]
---

Can we multiply using addition and subtraction alone?

Think of `7 × 13` as thirteen groups of seven. Double both the group count and the accumulated value by addition: one group gives 7, two give 14, four give 28 and eight give 56.

Take [eight, four and one groups](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) to reach thirteen. [Handle the sign separately](/posts/teaching-kids-day-199-sign-of-the-product-of-an-array) and check what happens when either input is zero.

For a first version, adding seven thirteen times is easy to check. Doubling groups improves the number of additions because a single addition can now combine two groups of eight, sixteen or more.

In the division exercise, reverse the job. To divide 43 by 7, take a block of four sevens and then a block of two sevens. The quotient is `4 + 2 = 6`, with 1 left over.
