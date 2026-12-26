---
slug: teaching-kids-day-675-existence-of-a-substring-in-a-string-and-its-reverse
title: "Existence of a Substring in a String and Its Reverse"
description: "What would a two-letter substring look like in the reversed word?"
date: 2024-03-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Substrings, String reversal, Hash sets]
lesson:
  day: 675
  titleZh: "字串中子字串及其逆序的存在性"
  seconds: 941
  youtube: "0PlEX1qjnbE"
  bilibili: https://www.bilibili.com/video/BV1bJ4m1n7aq/
  xigua: https://www.ixigua.com/7362871394197209635
  helloacm: https://helloacm.com/teaching-kids-programming-existence-of-a-substring-in-a-string-and-its-reverse/
  leetcode: https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/
  related: [607, 250]
---

What would a two-letter substring look like in the reversed word?

If `ab` appears in the reverse, then `ba` must appear in the original. Store all original [adjacent pairs](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield) and test for their reversals. In `cabac`, both `ab` and `ba` occur.

A pair such as `ee` is [its own reverse](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome), so even a single occurrence of that pair is enough.

We need only the pairs in the original word. Asking whether the opposite pair is present saves constructing a reversed copy of the whole string.

```python
from itertools import pairwise
pairs = set(pairwise("cabac"))
print(any((b, a) in pairs for a, b in pairs))  # True
```

The matching pair need not repeat at disjoint positions. In `aba`, the pieces `ab` and `ba` share their middle letter. That overlap is legal because the question asks only whether a pair exists.
