---
slug: teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer
title: "Is Subsequence Algorithm via Two Pointer"
description: "A subsequence check can commit to the earliest available match."
date: 2021-03-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Subsequences, Strings, Greedy algorithms]
lesson:
  day: 105
  titleZh: "子序列的双指针算法"
  seconds: 642
  youtube: "j1DJZaRkWqM"
  bilibili: https://www.bilibili.com/video/BV1ky4y1a7Mx/
  helloacm: https://helloacm.com/teaching-kids-programming-is-subsequence-algorithm-via-two-pointer/
  leetcode: https://leetcode.com/problems/is-subsequence/
  related: [419, 189]
---

A subsequence check can commit to the earliest available match.

To find `ace` in `abcde`, move through the longer word once. Advance the shorter-word pointer only at a, c and e. Matching early leaves the largest possible suffix for the remaining letters.

Try `aec` in the same word. All three letters occur, but their order prevents a match.

[Python iterators](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield) remember where a successful membership test finished. Reusing the same iterator makes the next search start after the previous match.

```python
def follows(pattern, text):
    letters = iter(text)
    return all(c in letters for c in pattern)


print(follows("ace", "abcde"), follows("aec", "abcde"))  # True False
```

Try looking for `aa` in `cat`. A fresh search for each a would find the same position twice. Starting the second search after the first match correctly reports that another a is missing.
