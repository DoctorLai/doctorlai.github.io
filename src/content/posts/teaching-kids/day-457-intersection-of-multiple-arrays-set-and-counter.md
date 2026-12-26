---
slug: teaching-kids-day-457-intersection-of-multiple-arrays-set-and-counter
title: "Intersection of Multiple Arrays (Set and Counter)"
description: "How do we keep only values common to every array?"
date: 2022-04-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Array intersection, Hash sets, Frequency counting]
lesson:
  day: 457
  titleZh: "多个数组的交集算法(集合和计数器)"
  seconds: 576
  youtube: "sf4CwJdiZRE"
  bilibili: https://www.bilibili.com/video/BV1JS4y1w7us/
  xigua: https://www.ixigua.com/7091030612844216840
  helloacm: https://helloacm.com/teaching-kids-programming-intersection-of-multiple-arrays-set-and-counter/
  leetcode: https://leetcode.com/problems/intersection-of-multiple-arrays/
  related: [115, 480, 585]
---

How do we keep only values common to every array?

Start with a [set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) from `[1, 2, 3, 4]`. Intersecting with `[2, 3, 5]` leaves 2 and 3; intersecting with `[3, 4]` leaves only 3.

A frequency solution can count how many arrays contain each number. If duplicates are permitted, count each value at most once per array.

The intersection can only shrink as more arrays arrive. Once the set becomes empty, no later array can put a value back into it.

```python
groups = [[1, 2, 3, 4], [2, 3, 5], [3, 4]]
common = set(groups[0])
for group in groups[1:]:
    common.intersection_update(group)
print(sorted(common))  # [3]
```

With [counters](/posts/teaching-kids-day-251-implement-the-counter-method-in-python), give each value at most one vote per array. In `[2, 2]` and `[3]`, two votes from the first array would falsely put 2 in the intersection.
