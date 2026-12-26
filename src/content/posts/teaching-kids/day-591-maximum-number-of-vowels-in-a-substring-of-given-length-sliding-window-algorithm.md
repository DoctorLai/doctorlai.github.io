---
slug: teaching-kids-day-591-maximum-number-of-vowels-in-a-substring-of-given-length-sliding-window-algorithm
title: "Maximum Number of Vowels in a Substring of Given Length (Sliding Window Algorithm)"
description: "Only two letters can change a vowel count when a window moves by one place."
date: 2023-05-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Substrings, Vowels, Fixed-size windows]
lesson:
  day: 591
  titleZh: "给定长度子串中的最大元音数(滑动窗口算法)"
  seconds: 959
  youtube: "PLgcUiGj0tE"
  bilibili: https://www.bilibili.com/video/BV14h41157r3/
  xigua: https://www.ixigua.com/7231662488708710945
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-number-of-vowels-in-a-substring-of-given-length-sliding-window-algorithm/
  leetcode: https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/
  related: [341, 194]
---

Only two letters can change a vowel count when a window moves by one place.

For `abciiidef` with width three, the opening `abc` contains one vowel. Remove the outgoing letter's contribution and add the next letter's contribution at every step. The window `iii` reaches three.

At that point the search can stop. No window can have more vowels than positions.

The comparison with the [vowel set](/posts/teaching-kids-day-157-remove-vowels-from-a-string) produces a boolean, so the outgoing and incoming contributions are each either zero or one. Include the initial window in the best count before sliding.

```python
s, k = "abciiidef", 3
vowels = set("aeiou")
count = best = sum(c in vowels for c in s[:k])
for i in range(k, len(s)):
    count += (s[i] in vowels) - (s[i - k] in vowels)
    best = max(best, count)
print(best)  # 3
```

In `aezz` with a window of length two, the first window already has both vowels. The next two windows have one and zero. A loop that begins scoring only after the first slide misses the winner.
