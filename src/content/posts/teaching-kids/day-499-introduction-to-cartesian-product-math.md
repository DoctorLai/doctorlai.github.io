---
slug: teaching-kids-day-499-introduction-to-cartesian-product-math
title: "Introduction to Cartesian Product (Math)"
description: "A Cartesian product contains one entry for each possible pairing."
date: 2022-07-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Cartesian product, Ordered pairs, Sets]
lesson:
  day: 499
  titleZh: "笛卡尔积(product函数)简介"
  seconds: 605
  youtube: "P4ZiHdG4Zks"
  bilibili: https://www.bilibili.com/video/BV1HB4y187Kc/
  xigua: https://www.ixigua.com/7121457726105846279
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-cartesian-product-math/
  practice: https://leetcode.com/problems/students-and-examinations/
  related: [687, 175]
---

A Cartesian product contains one entry for each possible pairing.

If a class has three students and the timetable has two subjects, there are six student-subject pairs. Even a student who has never sat an exam still belongs to two pairs.

Write the pairs with nested loops. An empty subject list makes the product empty, unlike a [union](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph), which would still contain all three students.

A list of pairs lets us see exactly what an SQL cross join would produce. Each student appears once for every subject, even before we add marks.

```python
from itertools import product
pairs = list(product(["Ada", "Ben", "Cai"], ["Art", "Maths"]))
print(len(pairs), pairs[:2])  # 6 [('Ada', 'Art'), ('Ada', 'Maths')]
```

An empty set of subjects gives no pupil-subject pairs, even if there are many pupils. This differs from a [left join](/posts/teaching-kids-day-684-introduction-to-sql-left-join-query-select), which would still keep a row for each pupil.
