---
slug: teaching-kids-day-341-repeated-k-length-substrings-sliding-window
title: "Repeated K-Length Substrings (Sliding Window)"
description: "Overlapping windows can reveal a repeated pattern that disjoint chunks miss."
date: 2021-11-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Repeated substrings, Fixed-size windows, Hash sets]
lesson:
  day: 341
  titleZh: "数重复出现的K长度的子串(滑动窗口算法)"
  seconds: 795
  youtube: "gDXIF8S671k"
  bilibili: https://www.bilibili.com/video/BV1y3411t7Wg/
  xigua: https://www.ixigua.com/7035344006364004877
  helloacm: https://helloacm.com/teaching-kids-programming-repeated-k-length-substrings-sliding-window/
  practice: https://leetcode.com/problems/repeated-dna-sequences/
  related: [264, 591, 194]
---

Overlapping windows can reveal a repeated pattern that disjoint chunks miss.

For `ababa` and length three, the windows are `aba`, `bab` and `aba`. The first and last share a character. Move the start by one each time and store [windows already seen](/posts/teaching-kids-day-355-find-first-recurring-character-using-hash-table-set).

If a pattern appears three times, a second set can keep it from appearing twice in the answer.

Start positions rather than just counts show where the overlap occurs. In a string of length five, the [last possible start](/posts/teaching-kids-day-250-implement-the-string-find-method-in-python) for a three-letter window is index two.

```python
from collections import defaultdict
starts = defaultdict(list)
s = "ababa"
for i in range(len(s) - 2):
    starts[s[i:i + 3]].append(i)
print(starts["aba"])  # [0, 2]
```

Keep two sets if the output should list each repeated piece only once. The first records every piece seen, and the second records pieces seen again. A third occurrence then leaves the second set unchanged.
