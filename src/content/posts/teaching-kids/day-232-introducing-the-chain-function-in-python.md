---
slug: teaching-kids-day-232-introducing-the-chain-function-in-python
title: "Introducing the Chain Function in Python"
description: "How can we walk through several iterables as if they formed one long sequence?"
date: 2021-07-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Iterators, itertools.chain, Lazy evaluation]
lesson:
  day: 232
  titleZh: "Python中的chain函数"
  seconds: 460
  youtube: "vS7evUxELZQ"
  bilibili: https://www.bilibili.com/video/BV1nq4y1x73k/
  helloacm: https://helloacm.com/teaching-kids-programming-introducing-the-chain-function-in-python/
  practice: https://leetcode.com/problems/flatten-nested-list-iterator/
  related: [563, 679]
---

How can we walk through several iterables as if they formed one long sequence?

Chaining `[1, 2]`, an empty list and `[3]` yields 1, 2 and 3. A loop over the inputs with `yield from` for each one naturally skips the empty input.

Unlike [concatenating the lists](/posts/teaching-kids-day-244-concatenation-of-arrays), this approach can provide the first item before reading the last iterable.

The outer collection need not be a list either. `chain.from_iterable` can request each group from a [generator](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) as soon as the previous group runs out.

```python
from itertools import chain
groups = (range(n) for n in [2, 0, 3])
print(list(chain.from_iterable(groups)))  # [0, 1, 0, 1, 2]
```

One level of chaining turns `[[1], [], [2, 3]]` into 1, 2, 3. With `[[1, [2]]]`, the inner `[2]` is still a list. A fully nested iterator needs to remember where to resume each enclosing list.
