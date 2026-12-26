---
slug: teaching-kids-day-485-longest-substring-without-repeating-characters-two-pointer-sliding-window-algorithm
title: "Longest Substring Without Repeating Characters (Two Pointer / Sliding Window Algorithm)"
description: "What has to leave a window when a repeated letter arrives?"
date: 2022-06-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Substrings, Distinct characters, Two pointers]
lesson:
  day: 485
  titleZh: "不重复字符的最长子串(双指针/滑动窗口算法)"
  seconds: 788
  youtube: "jP5AuQ-e7Lk"
  bilibili: https://www.bilibili.com/video/BV1AN4y137Bn/
  xigua: https://www.ixigua.com/7109220389498126855
  helloacm: https://helloacm.com/teaching-kids-programming-longest-substring-without-repeating-characters-two-pointer-sliding-window-algorithm/
  leetcode: https://leetcode.com/problems/longest-substring-without-repeating-characters/
  related: [487, 281]
---

What has to leave a window when a repeated letter arrives?

Read `abcba`. The first three letters are distinct. On the second b, remove a and then the earlier b before admitting the new one. The surviving `cb` can grow to `cba`.

A set records the current characters. Each end of the window moves only forwards, even though one new letter may trigger several removals.

The start may need to move more than once for a single new letter. Removing just one character on every duplicate would leave a repeated b in the middle of the example.

```python
s = "abcba"
seen = set()
left = best = 0
for right, c in enumerate(s):
    while c in seen:
        seen.remove(s[left])
        left += 1
    seen.add(c)
    best = max(best, right - left + 1)
print(best)  # 3
```

The left edge can move several places in one step, yet over the entire scan it can pass each character only once. With the right edge also moving forwards, there are at most [two full walks along the string](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity).
