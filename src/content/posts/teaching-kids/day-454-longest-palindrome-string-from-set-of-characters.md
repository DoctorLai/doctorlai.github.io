---
slug: teaching-kids-day-454-longest-palindrome-string-from-set-of-characters
title: "Longest Palindrome String From Set of Characters"
description: "A palindrome can use every available pair of identical letters."
date: 2022-04-23
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 454
  titleZh: "从给定字符集中构建最长回文字符串"
  seconds: 781
  youtube: "x2jsjPLr1bY"
  bilibili: https://www.bilibili.com/video/BV18u411k7ph/
  xigua: https://www.ixigua.com/7089907432381481485
  helloacm: https://helloacm.com/teaching-kids-programming-longest-palindrome-string-from-set-of-characters/
  leetcode: https://leetcode.com/problems/longest-palindrome/
---

A palindrome can use every available pair of identical letters.

For `aaabbc`, the pairs aa and bb fill two mirrored positions apiece. Either the spare a or the c can occupy the centre, making the maximum length five.

Add the largest even contribution from each count, then add just one if any count is odd. More than one spare letter cannot fit in the middle.
