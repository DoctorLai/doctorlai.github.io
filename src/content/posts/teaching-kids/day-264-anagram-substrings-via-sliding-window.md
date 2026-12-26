---
slug: teaching-kids-day-264-anagram-substrings-via-sliding-window
title: "Anagram Substrings via Sliding Window"
description: "Anagrams can overlap, so each possible window start matters."
date: 2021-08-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Anagrams, Substrings, Frequency counting]
lesson:
  day: 264
  titleZh: "滑动窗口数字谜子串"
  seconds: 953
  youtube: "_BrOybtl4gI"
  bilibili: https://www.bilibili.com/video/BV1F64y1v7VB/
  helloacm: https://helloacm.com/teaching-kids-programming-anagram-substrings-via-sliding-window/
  practice: https://leetcode.com/problems/find-all-anagrams-in-a-string/
  related: [12, 341, 485]
---

Anagrams can overlap, so each possible window start matters.

For pattern `abc` in `bcabxabc`, the windows `bca`, `cab` and the last `abc` all match. Each step removes one outgoing character and includes one arriving character.

Maintain counts only for a window of the pattern's length. [Comparing distinct letters alone](/posts/teaching-kids-day-464-two-algorithms-to-group-anagrams) would fail on patterns such as `aab`.

The same pattern can start just one position after an earlier match. [Counting the characters](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) of each slice gives a small reference solution before we try updating the count incrementally.

```python
from collections import Counter
text, key = "bcabxabc", Counter("abc")
print([i for i in range(len(text) - 2) if Counter(text[i:i + 3]) == key])  # [0, 1, 5]
```

`ab` and `ba` are both matches in `aba`. Sliding between them removes one a and adds one a. The counts stay the same but we still have to record a new starting position.
