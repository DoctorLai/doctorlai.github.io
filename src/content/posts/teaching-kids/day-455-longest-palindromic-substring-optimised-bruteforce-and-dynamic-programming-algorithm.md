---
slug: teaching-kids-day-455-longest-palindromic-substring-optimised-bruteforce-and-dynamic-programming-algorithm
title: "Longest Palindromic Substring (Optimised Bruteforce and Dynamic Programming Algorithm)"
description: "Testing every substring for symmetry repeats the same interior comparisons."
date: 2022-04-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Palindromes, Substrings, Interval DP]
lesson:
  day: 455
  titleZh: "最长回文子串(优化的暴力搜索和动态规划算法)"
  seconds: 1147
  youtube: "ATI6LlnYPjI"
  bilibili: https://www.bilibili.com/video/BV16u411k7fW/
  xigua: https://www.ixigua.com/7090440510019797511
  helloacm: https://helloacm.com/teaching-kids-programming-longest-palindromic-substring-optimised-bruteforce-and-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/longest-palindromic-substring/
  related: [456, 102, 110]
---

Testing every substring for symmetry repeats the same interior comparisons.

In `babad`, both `bab` and `aba` are palindromes of length three. An interval is palindromic when its endpoints agree and the shorter interval between them is palindromic.

Fill the table from short intervals to long ones. Save the start and length of a best interval instead of copying the substring every time.

A tie such as `bab` versus `aba` is a good reason to test more than one property. Check that the answer occurs in the input, [reads the same backwards](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome) and has length three. Requiring a particular spelling might reject another correct solution.

In `abca` the two a's match but the inside `bc` does not. We can skip a letter to get `aba` as a [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer). For a substring the gap is forbidden, so the longest answer has length one.
