---
slug: teaching-kids-day-597-algorithms-to-find-two-smallest-numbers-buy-two-chocolates-heap-sorting-linear-scan
title: "Algorithms to Find Two Smallest Numbers (Buy Two Chocolates - Heap - Sorting - Linear Scan)"
description: "Buying the two cheapest chocolates requires two positions, not two distinct prices."
date: 2023-05-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Linear scan, Sorting, Heaps]
lesson:
  day: 597
  titleZh: "找出最小两个数字的算法(购买巧克力最优算法-堆/排序/线性查找)"
  seconds: 945
  youtube: "xJkfp-Hcmqw"
  bilibili: https://www.bilibili.com/video/BV1Po4y1u7vR/
  xigua: https://www.ixigua.com/7239744249321751095
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-two-smallest-numbers-buy-two-chocolates/
  leetcode: https://leetcode.com/problems/buy-two-chocolates/
  related: [204, 610, 30]
---

Buying the two cheapest chocolates requires two positions, not two distinct prices.

For prices `[4, 2, 2, 7]` and a budget of 6, buy both chocolates costing 2 and keep 2. Track the smallest and second smallest prices during a scan.

Sorting and a [min-heap](/posts/teaching-kids-day-42-introduction-to-heap-and-priority-queue) also expose the pair. If even this pair costs too much, return the original budget without buying either item.

Keep the old minimum when a smaller price arrives: it becomes the second-cheapest candidate. The second comparison must also allow a price equal to the minimum.

```python
first = second = float("inf")
for price in [4, 2, 2, 7]:
    if price < first:
        first, second = price, first
    elif price < second:
        second = price
print(first + second)  # 4
```

If the cheapest pair costs exactly the budget, the result is zero. If it costs one unit too much, the full budget remains. These cases differ by one in price but require opposite decisions about buying.
