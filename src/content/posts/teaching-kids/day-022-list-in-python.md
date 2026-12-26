---
slug: teaching-kids-day-22-list-in-python
title: "List in Python"
description: "A Python list variable holds a reference, not a fresh copy of the items."
date: 2020-12-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Lists, References, Shallow copies]
lesson:
  day: 22
  titleZh: "Python列表(数组)基础知识 List in Python"
  seconds: 438
  youtube: "P2a9IMJ5q9k"
  bilibili: https://www.bilibili.com/video/BV1NA411s79m/
  helloacm: https://helloacm.com/teaching-kids-programming-list-in-python/
  practice: https://leetcode.com/problems/concatenation-of-array/
  related: [429, 244]
---

A Python list variable holds a reference, not a fresh copy of the items.

Set `a = [2, 4]` and `b = a`. Appending 6 to `b` also changes what you see through `a`. Repeat with `b = a[:]` to get a separate outer list.

Now put a list inside `a` and change that inner list through the slice. Which part was actually copied?

This is a shallow copy. The two outer lists are different objects, but their first entries still point to the same inner list.

```python
a = [[1], [2]]
b = a[:]
b[0].append(3)
print(a, a is b, a[0] is b[0])  # [[1, 3], [2]] False True
```

In the concatenation exercise, `a + a` creates a longer outer list. If `a` contains a mutable object, both halves refer to that same object. Replacing a slot and changing the object in it have different effects.
