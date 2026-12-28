---
slug: teaching-kids-day-412-probability-of-two-sixes-in-a-row-when-rolling-three-dices-math
title: "Probability of Two Sixes in a Row when Rolling Three Dices (Math)"
description: "Two overlapping chances to roll consecutive sixes are not independent."
date: 2022-02-21
updated: 2026-12-28
tags: [Teaching Kids Programming, Probability, Dice, Overlapping events, Inclusion-exclusion]
lesson:
  day: 412
  titleZh: "掷骰子三次得到两个六的概率(数学)"
  seconds: 482
  youtube: "BvMEMyWAtYo"
  bilibili: https://www.bilibili.com/video/BV18L411K766/
  xigua: https://www.ixigua.com/7067242977399144974
  helloacm: https://helloacm.com/teaching-kids-programming-probability-of-two-sixes-in-a-row-when-rolling-three-dices-math/
  practice: https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/
  related: [413, 304]
---

Two overlapping chances to roll consecutive sixes are not independent.

Over three rolls, six outcomes start with two sixes and six end with two sixes. The outcome `666` [belongs to both sets](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). [Subtract that overlap](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm) to get eleven successes among 216 equally likely outcomes.

If the question required exactly two sixes in a row, which outcome would need to be excluded altogether?

A direct enumeration counts the triple six just once because the two tests are joined with `or`. Requiring exactly two sixes removes that single outcome.

```python
from itertools import product
rolls = product(range(1, 7), repeat=3)
print(sum(a == b == 6 or b == c == 6 for a, b, c in rolls))  # 11
```

Look at the middle roll first. It has to be a six. Of the 36 possibilities for the outside rolls, 25 have no six at all. That leaves eleven successful triples without counting the overlap separately.

Needing the same result several times in a row is also [what makes job interviews so hard](/posts/2026/97-applications-107-interviews-one-offer#why-isnt-69-enough).
