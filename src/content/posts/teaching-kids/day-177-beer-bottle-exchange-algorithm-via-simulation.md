---
slug: teaching-kids-day-177-beer-bottle-exchange-algorithm-via-simulation
title: "Beer Bottle Exchange Algorithm via Simulation"
description: "An exchanged bottle eventually becomes another empty bottle."
date: 2021-05-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Bottle exchange, Integer division, Remainders]
lesson:
  day: 177
  titleZh: "换酒瓶算法"
  seconds: 577
  youtube: "WqWfKXj5LGU"
  bilibili: https://www.bilibili.com/video/BV1Ty4y1W7cg/
  helloacm: https://helloacm.com/teaching-kids-programming-beer-bottle-exchange-algorithm-via-simulation/
  justyy: https://justyy.com/archives/44607
  practice: https://leetcode.com/problems/water-bottles/
  related: [302, 35]
---

An exchanged bottle eventually becomes another empty bottle.

Start with nine full bottles and exchange three empties for one full bottle. Drink nine, exchange the empties for three, then exchange those three empties for one more. That gives thirteen drinks.

For a starting quantity of ten, keep the unused empty after the first exchange. Discarding remainders can change a later round.

Starting with ten bottles leaves a spare empty after the first exchange. Combine that spare with the bottles returned in the next round instead of starting each round from scratch.

```python
drinks = empty = 10
while empty >= 3:
    full, spare = divmod(empty, 3)
    drinks += full
    empty = spare + full
print(drinks, empty)  # 14 2
```

In an exchange of three empties for one full bottle, drinking it returns one empty. The net loss is two empties. Starting with five empties therefore allows two more drinks, leaving one empty at the end.
