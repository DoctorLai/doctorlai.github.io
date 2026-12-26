---
slug: teaching-kids-day-385-min-number-of-steps-to-reduce-a-number-to-zero-greedy-math-simulation-algorithm-binary
title: "Min Number of Steps to Reduce a Number to Zero (Greedy, Math, Simulation Algorithm, Binary)"
description: "The bits of a number tell us how many steps it takes to reach zero."
date: 2022-01-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary numbers, Set bits, Simulation]
lesson:
  day: 385
  titleZh: "将数字减少为零的最小步骤数 (贪心算法, 数学, 仿真, 二进制)"
  seconds: 776
  youtube: "Y3STTlgCyE0"
  bilibili: https://www.bilibili.com/video/BV1U34y1B7Rz/
  xigua: https://www.ixigua.com/7053875797987164686
  helloacm: https://helloacm.com/teaching-kids-programming-min-number-of-steps-to-reduce-a-number-to-zero/
  leetcode: https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/
  related: [615, 79]
---

The bits of a number tell us how many steps it takes to reach zero.

For 14, the rule gives `14 → 7 → 6 → 3 → 2 → 1 → 0`. The [binary form](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) `1110` has three ones to remove by subtraction and three positions to discard by halving.

For positive inputs add the one-bit count to the bit length minus one. Handle zero separately.

Compare the formula with a direct simulation for a small range. [Powers of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two) are particularly revealing because each new power needs just one more halving.

```python
def steps(n):
    return n.bit_count() + n.bit_length() - 1 if n else 0


print([steps(x) for x in (0, 1, 2, 4, 8, 14)])  # [0, 1, 2, 3, 4, 6]
```

Each one-bit eventually reaches the units position and costs a subtraction. Each bit except the leading one also costs a halving. The last 1 becomes zero by subtraction, so it needs no final halving.
