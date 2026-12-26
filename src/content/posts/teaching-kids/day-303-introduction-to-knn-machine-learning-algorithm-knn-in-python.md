---
slug: teaching-kids-day-303-introduction-to-knn-machine-learning-algorithm-knn-in-python
title: "Introduction to KNN Machine Learning Algorithm (KNN In Python)"
description: "How can nearby examples help us guess the label of a new point?"
date: 2021-10-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Machine learning, K-nearest neighbours, Classification]
lesson:
  day: 303
  titleZh: "KNN机器学习算法简介 - KNN的Python实现"
  seconds: 1842
  youtube: "gjGwaUaqzrI"
  bilibili: https://www.bilibili.com/video/BV113411C79k
  xigua: https://www.ixigua.com/7017715520304906765
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-knn-machine-learning-algorithm/
  practice: https://leetcode.com/problems/k-closest-points-to-origin/
  related: [304, 410]
---

How can nearby examples help us guess the label of a new point?

On a number line put blue dots at 1 and 3 and a red dot at 6. A query at 5 has a red nearest neighbour but a blue majority among its three nearest neighbours.

The choice of `k` changes the prediction. In two dimensions, try stretching one axis and see whether the same neighbours remain closest.

The nearest three labels can be counted directly. For a [vote with a tie](/posts/teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number), decide whether to favour the nearest tied label or to report that there is no clear winner.

```python
from collections import Counter
points = [(1, "blue"), (3, "blue"), (6, "red")]
near = sorted(points, key=lambda p: abs(p[0] - 5))
votes = Counter(label for _, label in near[:3])
print(near[0][1], votes.most_common(1)[0][0])  # red blue
```

To choose the closest points to the origin, compare [squared distances](/posts/teaching-kids-day-50-pythagorean-theorem-and-algorithm-to-find-pythagorean-numbers). The points `(3, 4)` and `(0, 5)` tie at 25. Taking square roots would keep exactly the same order.
