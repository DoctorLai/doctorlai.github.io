---
slug: teaching-kids-day-582-find-the-longest-balanced-substring-of-a-binary-string
title: "Find the Longest Balanced Substring of a Binary String"
description: "A balanced binary substring here must have all its zeroes before all its ones."
date: 2023-04-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Binary strings, Balanced substrings, Run lengths]
lesson:
  day: 582
  titleZh: "查找二进制字符串的最长平衡子串"
  seconds: 1084
  youtube: "uqds2Su9fuk"
  bilibili: https://www.bilibili.com/video/BV1Yk4y1e7PU/
  xigua: https://www.ixigua.com/7221203099061649960
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-longest-balanced-substring-of-a-binary-string/
  leetcode: https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/
  related: [640, 240]
---

A balanced binary substring here must have all its zeroes before all its ones.

For `00011`, the [two runs](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string) have lengths three and two. Use two characters from each side of the boundary to obtain `0011`, length four.

Each zero-to-one boundary is a candidate. Twice the shorter neighbouring run gives the best length at that boundary, even if the entire string has equal counts in a different order.

A long run of ones before a run of zeroes does not help. The [order is part of the condition](/posts/teaching-kids-day-376-check-if-all-as-appears-before-all-bs-itertools-groupby). Compare `111000` with `000111`: the counts match in both, but only the second forms a balanced block of length six.

In `001110001`, the first run of zeroes can pair with two of the next three ones to form `0011`. The second run has only a single `1` after it, so the best we can form there is `01`.
