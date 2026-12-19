---
slug: teaching-kids-day-252-greatest-common-divisor-of-strings
title: "Greatest Common Divisor of Strings"
description: "What does it mean for one string to divide two others?"
date: 2021-08-04
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 252
  titleZh: "最大公约字符串算法"
  seconds: 1110
  youtube: "bAV00Ch24wM"
  bilibili: https://www.bilibili.com/video/BV1pQ4y1f78k/
  helloacm: https://helloacm.com/teaching-kids-programming-greatest-common-divisor-of-strings/
  leetcode: https://leetcode.com/problems/greatest-common-divisor-of-strings/
---

What does it mean for one string to divide two others?

Both `ABABAB` and `ABAB` are built by repeating `AB`. Any shared repeating block must have a length that divides both 6 and 4, so the longest candidate has length 2.

First compare the concatenations in both orders. If they differ, a common block cannot generate both strings, whatever their lengths suggest.
