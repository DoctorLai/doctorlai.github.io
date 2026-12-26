---
slug: teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator
title: "Re-implement the enumerate in Python using yield in a Generator"
description: "Can a loop number items without first building a list of numbered pairs?"
date: 2021-01-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Generators, enumerate, yield]
lesson:
  day: 60
  titleZh: "Python中enumerate方法和实现"
  seconds: 564
  youtube: "r6bkEfOdo1A"
  bilibili: https://www.bilibili.com/video/BV1By4y1m74R/
  helloacm: https://helloacm.com/teaching-kids-programming-re-implement-the-enumerate-in-python-using-yield-in-a-generator/
  practice: https://leetcode.com/problems/find-target-indices-after-sorting-array/
  related: [59, 679]
---

Can a loop number items without first building a list of numbered pairs?

A generator can hold a counter, yield `(counter, item)` for each item, and increment the counter when execution resumes. Starting at 5 gives `(5, 'a')` and `(6, 'b')` for `ab`.

Try the generator on an input that has no length. Only the next item and the current number need to be available.

The increment runs when the consumer requests the next pair. No list indexing is involved, so an iterator works as well as a string.

```python
def numbered(items, start=0):
    for item in items:
        yield start, item
        start += 1


print(list(numbered(iter("ab"), 5)))  # [(5, 'a'), (6, 'b')]
```

To report all the positions of a target after sorting, enumerate the sorted values. In `[2, 2, 5]` both pairs `(0, 2)` and `(1, 2)` qualify. A single call to `index` would find only the first.
