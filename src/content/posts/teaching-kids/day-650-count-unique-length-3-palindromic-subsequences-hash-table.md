---
slug: teaching-kids-day-650-count-unique-length-3-palindromic-subsequences-hash-table
title: "Count Unique Length-3 Palindromic Subsequences (Hash Table)"
description: "A three-letter palindrome is determined by its outside letter and its centre."
date: 2023-11-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Palindromes, Subsequences, Distinct characters]
lesson:
  day: 650
  titleZh: "数长度为3的唯一回文子序列字符串个数(哈希表)"
  seconds: 1436
  youtube: "Ak34ozy9A9I"
  bilibili: https://www.bilibili.com/video/BV1Gc411o7XV/
  xigua: https://www.ixigua.com/7313978193466098239
  helloacm: https://helloacm.com/teaching-kids-programming-count-unique-length-3-palindromic-subsequences/
  leetcode: https://leetcode.com/problems/unique-length-3-palindromic-subsequences/
  related: [102, 110]
---

A three-letter palindrome is determined by its outside letter and its centre.

In `aabca`, the first and last a enclose a, b and c. These supply `aaa`, `aba` and `aca`. Different choices of the outer positions need not produce different strings.

For each possible outside letter, count distinct characters between its [first and last appearances](/posts/teaching-kids-day-656-largest-substring-between-two-equal-characters-hash-map). Sum those counts to avoid duplicate [subsequences](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer).

There can be several ways to spell `aaa` with different positions in a longer word, but its middle letter contributes only once. In Python the set of the interior slice expresses exactly that rule.

```python
s = "aabca"
left, right = s.index("a"), s.rindex("a")
print(sorted(set(s[left + 1:right])))  # ['a', 'b', 'c']
```

Why use the first and last copies of the outside letter? Every possible middle position lies between those extremes. Moving either end inward can only remove choices, never create a new spelling.
