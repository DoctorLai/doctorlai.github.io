---
slug: teaching-kids-day-134-reverse-bits-of-a-32-bit-integer
title: "Reverse Bits of a 32-bit Integer"
description: "Reversing bits depends on the width of the representation."
date: 2021-04-02
tags: [Teaching Kids Programming, Bit manipulation]
lesson:
  day: 134
  titleZh: "反转32位整数位"
  seconds: 1180
  youtube: "AfMh1q00-zM"
  bilibili: https://www.bilibili.com/video/BV1jU4y1h7M4/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-bits-of-a-32-bit-integer/
  leetcode: https://leetcode.com/problems/reverse-bits/
---

Reversing bits depends on the width of the representation.

On eight bits, 6 is `00000110`, whose reversal is `01100000`, or 96. Reversing only the visible digits of `110` gives a very different answer.

For the 32-bit version take exactly 32 steps. Each step shifts the result left, appends the input's lowest bit and shifts the input right.
