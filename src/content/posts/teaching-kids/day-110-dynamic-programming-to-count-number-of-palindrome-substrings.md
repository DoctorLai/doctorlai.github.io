---
slug: teaching-kids-day-110-dynamic-programming-to-count-number-of-palindrome-substrings
title: "Dynamic Programming to Count Number of Palindrome Substrings"
description: "How many palindromes are in aaa if different positions count separately?"
date: 2021-03-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Palindromes, Substrings, Interval DP]
lesson:
  day: 110
  titleZh: "动态规划算法数回文子字符串"
  seconds: 1483
  youtube: "0sKovGCqDTc"
  bilibili: https://www.bilibili.com/video/BV15h411Q74g/
  helloacm: https://helloacm.com/teaching-kids-programming-using-dynamic-programming-to-count-the-number-of-palindrome-substrings/
  leetcode: https://leetcode.com/problems/palindromic-substrings/
  related: [291, 455, 102]
---

How many palindromes are in `aaa` if different positions count separately?

There are three single letters, two length-two intervals and the whole string. All six occurrences count even though only three different strings appear.

Mark an interval when its ends match and its interior is already palindromic. Fill shorter intervals first, treating lengths one and two as special starting cases.

For a short word we can use slicing to check the table result. Two identical slices at different positions are still counted twice.

```python
word = "aaa"
pieces = [word[i:j] for i in range(3) for j in range(i + 1, 4)]
print(sum(s == s[::-1] for s in pieces))  # 6
```

[Expanding outwards](/posts/teaching-kids-day-456-longest-palindromic-substring-expand-around-center) gives a second way to count. In `abba` there are four single letters, the pair `bb` and the whole word. A search centred only on letters would miss both longer answers.
