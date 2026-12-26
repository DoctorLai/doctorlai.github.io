---
slug: teaching-kids-day-563-the-endless-iterator-cycle-from-itertools-in-python
title: "The Endless Iterator Cycle (from itertools) in Python"
description: "How can a finite collection supply an endless sequence of operations?"
date: 2023-02-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, itertools.cycle, Iterators, Infinite sequences]
lesson:
  day: 563
  titleZh: "Python 中的无限循环迭代器(itertools.cycle)"
  seconds: 1067
  youtube: "fQb3JK0t9kE"
  bilibili: https://www.bilibili.com/video/BV1JG4y1T79y/
  xigua: https://www.ixigua.com/7197140649173320196
  helloacm: https://helloacm.com/teaching-kids-programming-the-endless-iterator-cycle-from-itertools-in-python/
  leetcode: https://leetcode.com/problems/min-max-game/
  related: [562, 232, 458]
---

How can a finite collection supply an endless sequence of operations?

Cycling through `min` and `max` gives `min, max, min, max, …`. This is useful when consecutive pairs need alternating operations. Put a limit on the consumer, for example by [pairing it with a finite sequence](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python) of inputs.

A cycle over a [one-pass iterator](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield) has to remember values from its first trip. What happens if that input never ends?

An infinite source never reaches the replay stage of `cycle`, so the saved items can keep accumulating. With a finite source, `islice` gives us a convenient way to inspect just a few repetitions.

```python
from itertools import cycle, islice
print(list(islice(cycle(["min", "max"]), 5)))  # ['min', 'max', 'min', 'max', 'min']
```

Cycling between `min` and `max` supplies the alternating operations in the game. Restart the cycle for each row. A row containing a single pair should always use `min`, even if the last operation elsewhere was also `min`.
