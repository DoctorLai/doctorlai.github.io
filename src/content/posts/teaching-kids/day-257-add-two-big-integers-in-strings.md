---
slug: teaching-kids-day-257-add-two-big-integers-in-strings
title: "Add Two Big Integers in Strings"
description: "Adding long decimal strings is the same column-by-column calculation we use on paper."
date: 2021-08-10
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 257
  titleZh: "高精度加法算法"
  seconds: 729
  youtube: "DoBmrITwKN0"
  bilibili: https://www.bilibili.com/video/BV1rq4y1n7g9/
  helloacm: https://helloacm.com/teaching-kids-programming-add-two-big-integers-in-strings/
  leetcode: https://leetcode.com/problems/add-strings/
---

Adding long decimal strings is the same column-by-column calculation we use on paper.

For `995 + 27`, the units give 12, the tens give 12 including the carry, and the hundreds give 10. Reading the recorded digits in reverse gives `1022`.

Move both indices left independently and supply zero when one string runs out. Keep looping while a carry remains.
