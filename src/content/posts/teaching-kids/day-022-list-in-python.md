---
slug: teaching-kids-day-22-list-in-python
title: "List in Python"
description: "A Python list variable holds a reference, not a fresh copy of the items."
date: 2020-12-12
tags: [Teaching Kids Programming, Python]
lesson:
  day: 22
  titleZh: "Python列表(数组)基础知识 List in Python"
  seconds: 438
  youtube: "P2a9IMJ5q9k"
  bilibili: https://www.bilibili.com/video/BV1NA411s79m/
  helloacm: https://helloacm.com/teaching-kids-programming-list-in-python/
  practice: https://leetcode.com/problems/concatenation-of-array/
---

A Python list variable holds a reference, not a fresh copy of the items.

Set `a = [2, 4]` and `b = a`. Appending 6 to `b` also changes what you see through `a`. Repeat with `b = a[:]` to get a separate outer list.

Now put a list inside `a` and change that inner list through the slice. Which part was actually copied?
