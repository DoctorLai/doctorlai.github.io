---
slug: teaching-kids-day-341-repeated-k-length-substrings-sliding-window
title: "Repeated K-Length Substrings (Sliding Window)"
description: "Overlapping windows can reveal a repeated pattern that disjoint chunks miss."
date: 2021-11-27
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 341
  titleZh: "数重复出现的K长度的子串(滑动窗口算法)"
  seconds: 795
  youtube: "gDXIF8S671k"
  bilibili: https://www.bilibili.com/video/BV1y3411t7Wg/
  xigua: https://www.ixigua.com/7035344006364004877
  helloacm: https://helloacm.com/teaching-kids-programming-repeated-k-length-substrings-sliding-window/
  practice: https://leetcode.com/problems/repeated-dna-sequences/
---

Overlapping windows can reveal a repeated pattern that disjoint chunks miss.

For `ababa` and length three, the windows are `aba`, `bab` and `aba`. The first and last share a character. Move the start by one each time and store windows already seen.

If a pattern appears three times, a second set can keep it from appearing twice in the answer.
