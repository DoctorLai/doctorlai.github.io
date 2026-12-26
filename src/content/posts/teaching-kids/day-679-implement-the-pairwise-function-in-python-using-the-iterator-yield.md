---
slug: teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield
title: "Implement the Pairwise Function in Python using the Iterator/Yield"
description: "How do we produce overlapping pairs from an iterator that we can read only once?"
date: 2024-04-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Iterators, Generators, itertools.pairwise]
lesson:
  day: 679
  titleZh: "Python中实现Pairwise函数(迭代器)"
  seconds: 571
  youtube: "gP3ykiChlio"
  bilibili: https://www.bilibili.com/video/BV1Lz421e7bi/
  xigua: https://www.ixigua.com/7371444604023636520
  helloacm: https://helloacm.com/teaching-kids-programming-implement-the-pairwise-function-in-python-using-the-iterator-yield/
  practice: https://leetcode.com/problems/count-hills-and-valleys-in-an-array/
  related: [60, 232, 218]
---

How do we produce overlapping pairs from an iterator that we can read only once?

Remember the first item as `previous`. For each later item yield `(previous, current)`, then keep the current item for the next round. The values 4, 7 and 9 produce `(4, 7)` and `(7, 9)`.

An empty input or a single item yields no pairs. Try using the pairs to measure changes between readings.

The iterator advances only once per new pair. The previous item is kept for the next subtraction, so we never need to make a second copy of the readings.

```python
def pairs(items):
    it = iter(items)
    previous = next(it, None)
    for current in it:
        yield previous, current
        previous = current


print([b - a for a, b in pairs([4, 7, 9, 5])])  # [3, 2, -4]
```

After four input items, a pairwise iterator has emitted three pairs. The middle two items each occur twice, once on either side. This overlap is exactly what we need for comparing consecutive slopes.
