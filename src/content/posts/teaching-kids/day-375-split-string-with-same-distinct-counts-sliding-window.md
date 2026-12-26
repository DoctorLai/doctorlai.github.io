---
slug: teaching-kids-day-375-split-string-with-same-distinct-counts-sliding-window
title: "Split String with Same Distinct Counts (Sliding Window)"
description: "How many cuts leave the same number of distinct letters on both sides?"
date: 2022-01-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Strings, Distinct characters, Frequency counting]
lesson:
  day: 375
  titleZh: "拆分具有相同不同计数的字符串(滑动窗口)"
  seconds: 1035
  youtube: "mM09lEdJF3w"
  bilibili: https://www.bilibili.com/video/BV1f3411v7aS/
  xigua: https://www.ixigua.com/7048349968045703717
  helloacm: https://helloacm.com/teaching-kids-programming-split-string-with-same-distinct-counts-sliding-window/
  practice: https://leetcode.com/problems/number-of-good-ways-to-split-a-string/
  related: [281, 485]
---

How many cuts leave the same number of distinct letters on both sides?

For `aacaba`, the cut `aac` and `aba` gives two distinct letters on each side. Moving one more a across also works, leaving `aaca` and `ba`.

Start with every count on the right. Transfer one character per step and remove a key when its last copy crosses the boundary.

On a short word, constructing [two new sets](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) at every cut gives a readable reference calculation. Compare its positions with those found by the moving boundary.

```python
s = "aacaba"
cuts = range(1, len(s))
print([i for i in cuts if len(set(s[:i])) == len(set(s[i:]))])  # [3, 4]
```

In `aaaa` every internal cut leaves one distinct letter on each side. The three answers have different lengths on the left. Equal distinct counts do not require the two pieces to be equally long.
