---
slug: teaching-kids-day-285-reverse-only-letters-via-two-pointer-algorithm
title: "Reverse Only Letters via Two Pointer Algorithm"
description: "How can we reverse letters without moving the punctuation?"
date: 2021-09-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Strings, String reversal, Character filtering]
lesson:
  day: 285
  titleZh: "双指针算法只反转英文字母"
  seconds: 817
  youtube: "9E5kqES3BKs"
  bilibili: https://www.bilibili.com/video/BV15A411F7mK/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-only-letters-via-two-pointer-algorithm/
  practice: https://leetcode.com/problems/reverse-only-letters/
  related: [161, 619]
---

How can we reverse letters without moving the punctuation?

In `a-bC!`, skip the final exclamation mark, then exchange a and C. Skip the hyphen as [the pointers approach one another](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted). The result is `C-ba!`.

Only swap when both ends point to letters. Try an input containing no letters at all and check that neither pointer walks outside the string.

A second way to check the result is to extract the letters, reverse that sequence and fill only the letter positions. Punctuation never leaves its original slot.

```python
s = "a-bC!"
letters = iter(c for c in reversed(s) if c.isalpha())
print("".join(next(letters) if c.isalpha() else c for c in s))  # C-ba!
```

Two reversals should restore the input. Also compare every non-letter with the character at its original position: reversing the entire string twice would pass the first check while breaking this second rule.
