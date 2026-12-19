---
slug: teaching-kids-day-30-greedy-algorithm-of-buying-cars
title: "Greedy Algorithm of Buying Cars"
description: "If every car counts equally, which car should we buy first?"
date: 2020-12-19
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 30
  titleZh: "贪心算法买车"
  seconds: 649
  youtube: "8MD5MqY27pE"
  bilibili: https://www.bilibili.com/video/BV1y64y1f7Xm/
  helloacm: https://helloacm.com/teaching-kids-programming-greedy-algorithm-of-buying-cars/
  practice: https://leetcode.com/problems/maximum-ice-cream-bars/
---

If every car counts equally, which car should we buy first?

With a budget of 10 and prices `[7, 2, 4, 3]`, buying the first car leaves room for only one more. Buying in increasing order gives three cars for 9.

The cheapest three have the smallest possible three-car total. Once even the cheapest next car is unaffordable, no rearrangement can buy a larger number.

We can check the shopping rule without trying every combination. Stop on the first unaffordable price because all the remaining prices are at least as large.

```python
budget, bought = 10, 0
for price in sorted([7, 2, 4, 3]):
    if price > budget:
        break
    budget -= price
    bought += 1
print(bought, budget)  # 3 1
```
