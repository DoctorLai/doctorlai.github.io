---
slug: teaching-kids-day-284-divide-and-conquer-longest-substring-with-chr-count-of-at-least-k
title: "Divide&Conquer: Longest Substring with Chr Count of at Least K"
description: "A rare character can split a substring search into independent pieces."
date: 2021-09-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Divide and conquer, Substrings, Frequency counting]
lesson:
  day: 284
  titleZh: "分而治之算法查找每个字符至少出现K次的最长子串"
  seconds: 1339
  youtube: "oUk6vtm5mRg"
  bilibili: https://www.bilibili.com/video/BV1Wv411w769/
  helloacm: https://helloacm.com/teaching-kids-programming-divide-and-conquer-algorithm-to-find-longest-substring-with-character-count-of-at-least-k/
  practice: https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/
  related: [313, 281]
---

A rare character can split a substring search into independent pieces.

For `aaabb` with a minimum frequency of three, b appears only twice in the entire string. No valid substring can include it. Splitting there leaves `aaa` as the best candidate.

Recount letters inside each smaller piece. A letter common enough in the original may become too rare after the split.

With a minimum frequency of three, consider `aabbbccaaa`. Splitting on c leaves two pieces that must be examined separately. The first piece now has too few a's, even though there were five in the original string.

If the current piece is shorter than the required count, even a piece made of one repeated letter would fail. We can return zero immediately without building another [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python).
