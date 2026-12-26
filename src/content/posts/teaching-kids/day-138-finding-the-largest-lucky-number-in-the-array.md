---
slug: teaching-kids-day-138-finding-the-largest-lucky-number-in-the-array
title: "Finding the Largest Lucky Number in the Array"
description: "A lucky integer is a value that describes its own frequency."
date: 2021-04-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Lucky integers, Frequency counting, Arrays]
lesson:
  day: 138
  titleZh: "数组中找幸运数的算法"
  seconds: 1257
  youtube: "m_TomexgaXE"
  bilibili: https://www.bilibili.com/video/BV1HK411w73w/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-the-largest-lucky-number-in-the-array/
  practice: https://leetcode.com/problems/find-lucky-integer-in-an-array/
  related: [437, 340, 356]
---

A lucky integer is a value that describes its own frequency.

For `[2, 2, 3, 3, 3, 4]`, both 2 and 3 pass. Four does not: it appears only once. The largest match is 3.

Count all occurrences before comparing keys with counts. If another 3 is appended, the answer drops to 2 even though the list has grown.

With a [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python), the final step is a maximum over matching keys. An empty candidate list needs a different answer from a list containing one lucky integer.

```python
from collections import Counter
counts = Counter([2, 2, 3, 3, 3, 4])
print(max((v for v, count in counts.items() if v == count), default=-1))  # 3
```

In `[1, 2, 2]` both 1 and 2 describe their own counts. Returning the first match would depend on the order of the keys. The word “largest” means we must still compare the matches.
