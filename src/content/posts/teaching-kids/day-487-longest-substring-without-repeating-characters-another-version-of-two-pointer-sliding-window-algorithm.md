---
slug: teaching-kids-day-487-longest-substring-without-repeating-characters-another-version-of-two-pointer-sliding-window-algorithm
title: "Longest Substring Without Repeating Characters – Another Version of Two Pointer / Sliding Window Algorithm"
description: "A last-seen table lets the left edge of a window jump over a duplicate."
date: 2022-06-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Substrings, Distinct characters, Hash tables]
lesson:
  day: 487
  titleZh: "不重复字符的最长子串(双指针/滑动窗口算法) - 另一种解法"
  seconds: 829
  youtube: "mAsI58m-tRE"
  bilibili: https://www.bilibili.com/video/BV11g411Q7LG/
  xigua: https://www.ixigua.com/7110559037976281614
  helloacm: https://helloacm.com/teaching-kids-programming-longest-substring-without-repeating-characters-another-version-of-two-pointer-sliding-window-algorithm/
  leetcode: https://leetcode.com/problems/longest-substring-without-repeating-characters/
  related: [485, 281]
---

A last-seen table lets the left edge of a window jump over a duplicate.

In `abba`, the second b moves the left edge to index 2. The final a was seen at index 0, outside the current window. Its old position must not move the boundary backwards.

Use `left = max(left, last[ch] + 1)` for a [previously seen character](/posts/teaching-kids-day-355-find-first-recurring-character-using-hash-table-set). The best length is two.

With a default last position of -1, the first visit to a character proposes a left boundary of zero. The `max` protects the distance already covered by the window.

```python
last = {}
left = best = 0
for i, c in enumerate("abba"):
    left = max(left, last.get(c, -1) + 1)
    last[c] = i
    best = max(best, i - left + 1)
print(best)  # 2
```

If the current window starts at 3 and the new letter last appeared at 5, jump straight to 6. Positions 3, 4 and 5 would all leave both copies inside the window.
