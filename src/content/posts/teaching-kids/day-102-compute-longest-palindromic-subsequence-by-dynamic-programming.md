---
slug: teaching-kids-day-102-compute-longest-palindromic-subsequence-by-dynamic-programming
title: "Compute Longest Palindromic Subsequence by Dynamic Programming"
description: "A subsequence may skip letters, but it must preserve their order."
date: 2021-03-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Palindromes, Subsequences, Interval DP]
lesson:
  day: 102
  titleZh: "动态规划算法求解最长回文字符子序列"
  seconds: 1624
  youtube: "KOuRYKf2des"
  bilibili: https://www.bilibili.com/video/BV1xX4y1V7wt/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-longest-palindromic-subsequence-via-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/longest-palindromic-subsequence/
  related: [455, 108, 650]
---

A subsequence may skip letters, but it must preserve their order.

In `bbbab`, skipping the a leaves four b's. For matching endpoints, put both around a best palindrome from the interior. For unequal endpoints, try dropping each end separately and keep the better length.

A one-letter interval has length one. What length should an empty interval contribute when two adjacent letters match?

The empty interval should contribute zero, so equal neighbours give `2 + 0 = 2`. A negative starting value would spoil even the smallest two-letter palindrome.

In `abca`, we can keep `aba` or `aca` by dropping one letter. Neither appears as a continuous slice. This is a quick test for an accidental solution to the [substring problem](/posts/teaching-kids-day-456-longest-palindromic-substring-expand-around-center).
