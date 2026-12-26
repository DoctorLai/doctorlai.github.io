---
slug: teaching-kids-day-281-longest-substring-with-2-distinct-characters-by-sliding-window
title: "Longest Substring with 2 Distinct Characters by Sliding Window"
description: "How far can a window grow if it may contain only two different letters?"
date: 2021-09-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Substrings, Distinct characters, Frequency counting]
lesson:
  day: 281
  titleZh: "通过滑动窗口算法求具有最多2个不同字符的最长子串"
  seconds: 900
  youtube: "0bz-j4PY1dk"
  bilibili: https://www.bilibili.com/video/BV1Gf4y1P7fF/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-substring-with-2-distinct-characters-by-sliding-window-algorithm/
  practice: https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/
  related: [485, 194, 375]
---

How far can a window grow if it may contain only two different letters?

In `abccb`, adding c to `ab` creates a third letter. Remove the a and continue growing. The suffix `bccb` has length four and uses only b and c.

Count occurrences within the window. Removing one c does not remove c from the [set of active letters](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) until its count reaches zero.

In the window `bccb`, losing the first b still leaves both letters present. We remove b from the [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) only after the second b leaves. Counting keys that have fallen to zero would keep the window too small.

When a third letter arrives, one removal may not be enough. In `aabc`, removing the first a still leaves `abc`. Removing the second finally gives a legal window again.
