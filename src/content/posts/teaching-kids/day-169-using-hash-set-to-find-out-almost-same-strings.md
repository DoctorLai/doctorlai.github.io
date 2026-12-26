---
slug: teaching-kids-day-169-using-hash-set-to-find-out-almost-same-strings
title: "Using Hash Set to Find Out Almost Same Strings"
description: "Two words that differ at exactly one location share a useful pattern."
date: 2021-05-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Wildcard matching, Hash sets]
lesson:
  day: 169
  titleZh: "哈希算法找是否相似字符串"
  seconds: 902
  youtube: "8UDZ_c_ABRI"
  bilibili: https://www.bilibili.com/video/BV11Q4y1d7Wv/
  helloacm: https://helloacm.com/teaching-kids-programming-using-hash-set-to-find-out-almost-same-strings/
  practice: https://leetcode.com/problems/strings-differ-by-one-character/
  related: [243, 189]
---

Two words that differ at exactly one location share a useful pattern.

Replace the middle character of `cat` and `cot` with a marker. Both produce `c*t`. Generate each possible masked position and remember which removed letter produced that key.

The removed letters must differ if duplicate input words are allowed. Keeping the marker in the key also prevents mismatches at different positions from being confused.

A pair sharing a mask at two different positions would have to agree everywhere. That observation helps explain why identical words need special treatment when the requirement is [exactly one difference](/posts/teaching-kids-day-352-find-gene-mutation-groups-via-depth-first-search-algorithm) rather than at most one.

For instance, deleting the first letter of `ab` or the last letter of `ba` gives `b`. The originals differ in both positions. The masks `*b` and `b*` keep those two cases apart.
