---
slug: teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index
title: "The Find Function/Algorithm for a List/Tuple in Python (Find vs Index)"
description: "How should a Python search report an item that is not there?"
date: 2023-02-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Linear search, Lists, Tuples]
lesson:
  day: 565
  titleZh: "Python 列表/元组的查找索引函数(线性搜索算法)"
  seconds: 785
  youtube: "uF8uEmIdn_0"
  bilibili: https://www.bilibili.com/video/BV1yY411i77X/
  xigua: https://www.ixigua.com/7199599922092606007
  helloacm: https://helloacm.com/teaching-kids-programming-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index/
  practice: https://leetcode.com/problems/remove-element/
  related: [301, 250]
---

How should a Python search report an item that is not there?

For `items = (7, 4, 7)`, `items.index(7)` returns 0. Asking for 9 raises `ValueError`. A custom search can instead use `next((i for i, x in enumerate(items) if x == 9), -1)`.

Strings have `find`, but lists and tuples do not. Never use the returned -1 as an index without checking it first.

An alternative is to leave the result missing rather than use a negative position. The explicit `is not None` check also preserves a successful match at index zero.

```python
items = (7, 4, 7)
pos = next((i for i, x in enumerate(items) if x == 7), None)
print(items[pos] if pos is not None else "missing")  # 7
```

A search for the first occurrence can stop at the first match. The linked [removal problem](/posts/teaching-kids-day-254-inplace-algorithms-to-remove-elements) must continue past it. In `[4, 1, 4]`, reporting index 0 tells us nothing about the second 4.
