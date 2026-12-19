---
slug: teaching-kids-day-264-anagram-substrings-via-sliding-window
title: "Anagram Substrings via Sliding Window"
description: "Anagrams can overlap, so each possible window start matters."
date: 2021-08-21
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 264
  titleZh: "滑动窗口数字谜子串"
  seconds: 953
  youtube: "_BrOybtl4gI"
  bilibili: https://www.bilibili.com/video/BV1F64y1v7VB/
  helloacm: https://helloacm.com/teaching-kids-programming-anagram-substrings-via-sliding-window/
  practice: https://leetcode.com/problems/find-all-anagrams-in-a-string/
---

Anagrams can overlap, so each possible window start matters.

For pattern `abc` in `bcabxabc`, the windows `bca`, `cab` and the last `abc` all match. Each step removes one outgoing character and includes one arriving character.

Maintain counts only for a window of the pattern's length. Comparing distinct letters alone would fail on patterns such as `aab`.
