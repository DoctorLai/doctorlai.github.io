---
slug: teaching-kids-day-429-pass-by-values-references-or-object-references-in-python
title: "Pass by Values, References or Object-References in Python"
description: "Why can a function change a caller's list but fail to replace it?"
date: 2022-03-23
tags: [Teaching Kids Programming, Python]
lesson:
  day: 429
  titleZh: "Python中传递值、引用或对象引用"
  seconds: 637
  youtube: "PeCJ48BbibI"
  bilibili: https://www.bilibili.com/video/BV1Ci4y1k7Fe/
  xigua: https://www.ixigua.com/7078574301171057159
  helloacm: https://helloacm.com/teaching-kids-programming-pass-by-values-references-or-object-references-in-python/
  practice: https://leetcode.com/problems/move-zeroes/
---

Why can a function change a caller's list but fail to replace it?

Inside a function, `items.append(3)` mutates the object shared with the caller. The assignment `items = [3]` only redirects the local name. Test each operation with an initial list `[1, 2]`.

Draw separate arrows for the caller's variable and the parameter. Which operation changes a box, and which just moves an arrow?

Slice assignment is a useful third experiment. `items[:] = ...` replaces the contents of the original object, so a second name for that list sees the new values.

```python
items = [1, 2]
other = items
items[:] = [3]
print(other, other is items)  # [3] True
```
