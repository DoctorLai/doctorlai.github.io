---
slug: teaching-kids-day-251-implement-the-counter-method-in-python
title: "Implement the Counter method in Python"
description: "A counter turns a stream of items into a table of frequencies."
date: 2021-07-28
tags: [Teaching Kids Programming, Python]
lesson:
  day: 251
  titleZh: "Counter方法的实现"
  seconds: 247
  youtube: "zz1ulzkcB0w"
  bilibili: https://www.bilibili.com/video/BV1MM4y1N7tZ/
  helloacm: https://helloacm.com/teaching-kids-programming-implement-the-counter-method-in-python/
  practice: https://leetcode.com/problems/sum-of-unique-elements/
---

A counter turns a stream of items into a table of frequencies.

Reading `cocoa` gives c twice, o twice and a once. The first occurrence needs an initial count of zero, so `counts[ch] = counts.get(ch, 0) + 1` handles both new and repeated keys.

Compare the result with Python's `Counter`. How should a lookup for a letter that never appeared behave?

A plain dictionary raises `KeyError` if we ask for a missing key with square brackets. A counter treats that missing count as zero without needing to insert the key.

```python
from collections import Counter
counts = Counter("cocoa")
print(counts["o"], counts["z"], "z" in counts)  # 2 0 False
```
