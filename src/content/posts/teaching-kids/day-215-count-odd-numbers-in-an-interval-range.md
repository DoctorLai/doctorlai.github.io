---
slug: teaching-kids-day-215-count-odd-numbers-in-an-interval-range
title: "Count Odd Numbers in an Interval Range"
description: "Counting odd numbers in a range should take the same time for ten numbers or a million."
date: 2021-06-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Odd numbers, Intervals, Integer division]
lesson:
  day: 215
  titleZh: "数区间里奇数个数"
  seconds: 797
  youtube: "21zYx63Fm_A"
  bilibili: https://www.bilibili.com/video/BV1No4y1C78v/
  helloacm: https://helloacm.com/teaching-kids-programming-count-odd-numbers-in-an-interval-range/
  leetcode: https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/
  related: [32, 344, 247]
---

Counting odd numbers in a range should take the same time for ten numbers or a million.

Through a nonnegative endpoint `n` there are `(n + 1) // 2` odd numbers. [Subtract the count strictly below](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) the lower endpoint to get the inclusive answer.

For 3 through 9 the counts are 5 and 1, leaving four odds. Try a one-number interval with an even endpoint.

The count strictly below `low` is `low // 2` for nonnegative endpoints. Checking singletons on opposite sides of an even number catches rounding mistakes.

```python
def odds(low, high):
    return (high + 1) // 2 - low // 2


print(odds(3, 9), odds(4, 4), odds(5, 5))  # 4 0 1
```

An inclusive interval containing an even number of consecutive integers has exactly half odd entries. Pair the first with the second, the third with the fourth and so on. Each pair contributes one odd number.
