---
slug: teaching-kids-day-383-two-pointer-algorithm-to-capitalize-the-title-string
title: "Two Pointer Algorithm to Capitalize the Title String"
description: "Word length determines which letters get capitalised."
date: 2022-01-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Strings, Capitalization, Word length]
lesson:
  day: 383
  titleZh: "标题字符串大写的双指针算法"
  seconds: 1212
  youtube: "QspRPCvb61k"
  bilibili: https://www.bilibili.com/video/BV1zu41127ej/
  xigua: https://www.ixigua.com/7052804942356021773
  helloacm: https://helloacm.com/teaching-kids-programming-two-pointer-algorithm-to-capitalize-the-title-string/
  leetcode: https://leetcode.com/problems/capitalize-the-title/
  related: [351, 85]
---

Word length determines which letters get capitalised.

For `a TALE of TWO`, make one- and two-letter words lowercase. For longer words, capitalise only the initial and lowercase the rest. The result is `a Tale of Two`.

Use two positions to mark the current word's start and end. Remember to process the last word even when the title has no trailing space.

Python's `capitalize` also [lowercases the remaining characters](/posts/teaching-kids-day-72-introduction-to-ascii). That saves a second operation on a long word written entirely in capitals.

```python
words = "a TALE of TWO".split()
fixed = [w.lower() if len(w) <= 2 else w.capitalize() for w in words]
print(" ".join(fixed))  # a Tale of Two
```

The cutoff is based on length. In `GO TO THE UK`, only `THE` has three letters. The required spelling is `go to The uk`, even though a human editor might keep the initials in capitals.
