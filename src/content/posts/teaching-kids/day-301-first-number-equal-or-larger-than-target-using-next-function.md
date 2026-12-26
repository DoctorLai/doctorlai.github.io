---
slug: teaching-kids-day-301-first-number-equal-or-larger-than-target-using-next-function
title: "First Number Equal or Larger Than Target using Next Function"
description: "“First large enough” is not necessarily “smallest large enough”."
date: 2021-10-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Linear search, Generator expressions, next]
lesson:
  day: 301
  titleZh: "用next方法找出数组中大于等于目标的第一个数(Python 入门)"
  seconds: 841
  youtube: "CwUz9y6VLaY"
  bilibili: https://www.bilibili.com/video/BV1b34y1U7u6
  xigua: https://www.ixigua.com/7016813978093519367
  helloacm: https://helloacm.com/teaching-kids-programming-first-number-equal-or-larger-than-target-using-next-function/
  practice: https://leetcode.com/problems/search-insert-position/
  related: [565, 196]
---

“First large enough” is not necessarily “smallest large enough”.

On `[3, 9, 7, 8]` with target 6, the first qualifying value is 9. The expression `next((x for x in values if x >= 6), None)` stops there without inspecting the suffix.

Try a target above every entry. Supplying a default to `next` makes that outcome explicit.

A [generator](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) gives us the position as easily as the value. Ask for both together so that a repeated value cannot make us lose track of the first match.

```python
values = [3, 9, 7, 8]
matches = ((i, x) for i, x in enumerate(values) if x >= 6)
print(next(matches, None))  # (1, 9)
```

The insertion problem promises sorted input. On `[3, 7, 8, 9]`, the first value at least 6 sits at index 1. If no value qualifies, the correct [insertion point](/posts/teaching-kids-day-321-find-insertion-point-in-sorted-list-via-bisect-left-or-bisect-right) is the length of the list.
