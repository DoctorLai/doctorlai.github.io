---
slug: teaching-kids-day-647-algorithms-to-find-the-lexicographically-smallest-palindrome
title: "Algorithms to Find the Lexicographically Smallest Palindrome"
description: "How do we choose the smallest palindrome among all minimum-change repairs?"
date: 2023-11-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Palindromes, Lexicographic order, Greedy algorithms]
lesson:
  day: 647
  titleZh: "查找字典顺序最小回文字符串的算法"
  seconds: 899
  youtube: "rWwN3xPUcJk"
  bilibili: https://www.bilibili.com/video/BV1rc411q7Hb/
  xigua: https://www.ixigua.com/7308032786085413414
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-lexicographically-smallest-palindrome/
  leetcode: https://leetcode.com/problems/lexicographically-smallest-palindrome/
  related: [8, 45]
---

How do we choose the smallest palindrome among all minimum-change repairs?

In `egcfe`, the outer e's already agree. The inner g and f require one replacement. Changing g to f gives `efcfe`, which is smaller than changing f to g.

For each mismatched pair one edit is unavoidable. Copy the [smaller character](/posts/teaching-kids-day-72-introduction-to-ascii) to both positions, leaving matching pairs and any middle character untouched.

A central character in an odd-length word never needs to move. Visiting just half the indices lets us update both ends of each pair together.

```python
letters = list("egcfe")
for i in range(len(letters) // 2):
    j = -1 - i
    letters[i] = letters[j] = min(letters[i], letters[j])
print("".join(letters))  # efcfe
```

Count the mismatched pairs first. Each such pair needs at least one edit, and changing its larger letter to its smaller one uses exactly that many edits. An already matching pair gets no share of the budget.
