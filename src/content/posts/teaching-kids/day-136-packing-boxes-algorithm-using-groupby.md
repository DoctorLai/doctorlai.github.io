---
slug: teaching-kids-day-136-packing-boxes-algorithm-using-groupby
title: "Packing Boxes Algorithm using GroupBy"
description: "Packing equal neighbours into boxes is different from grouping every copy of a value."
date: 2021-04-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, itertools.groupby, Run lengths, Lists]
lesson:
  day: 136
  titleZh: "GroupBy算法"
  seconds: 891
  youtube: "nzjKqIYaLYs"
  bilibili: https://www.bilibili.com/video/BV1JK411w7r8/
  helloacm: https://helloacm.com/teaching-kids-programming-packing-boxes-algorithm-using-groupby/
  practice: https://leetcode.com/problems/consecutive-characters/
  related: [154, 376]
---

Packing equal neighbours into boxes is different from grouping every copy of a value.

For `[2, 2, 5, 2]`, the desired boxes are `[2, 2]`, `[5]` and `[2]`. Sorting first would join the [two runs of 2](/posts/teaching-kids-day-318-run-length-encoding-compression-algorithm) and lose their positions.

Python's `groupby` supplies an iterator per run. Materialise each box before advancing the shared input iterator.

The grouping iterator yields the key as well as the run. We only need the second part here, so the underscore stands for the unused key.

```python
from itertools import groupby
values = [2, 2, 5, 2]
print([list(run) for _, run in groupby(values)])  # [[2, 2], [5], [2]]
```

For the [longest run of a letter](/posts/teaching-kids-day-640-longer-contiguous-segments-of-ones-than-zeros-in-a-binary-string-three-algorithms) in `aabbbbaa`, the two groups of a's have length two each. The four b's win even though the two letters occur equally often overall.
