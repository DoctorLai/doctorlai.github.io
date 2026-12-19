---
slug: teaching-kids-day-227-roman-to-integer
title: "Roman to Integer"
description: "Why does a smaller Roman numeral sometimes subtract instead of add?"
date: 2021-07-04
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 227
  titleZh: "罗马数字转换到阿拉伯数"
  seconds: 689
  youtube: "pMFtfS-5MPQ"
  bilibili: https://www.bilibili.com/video/BV1ro4y1Q78Y/
  helloacm: https://helloacm.com/teaching-kids-programming-convert-romans-to-integers/
  practice: https://leetcode.com/problems/roman-to-integer/
---

Why does a smaller Roman numeral sometimes subtract instead of add?

In `XIV`, X contributes 10, I comes before a larger V and contributes -1, then V contributes 5. The result is 14.

Look one symbol ahead when deciding the sign, treating the last symbol as positive. This evaluates a valid numeral; checking whether a spelling is legal is a separate task.
