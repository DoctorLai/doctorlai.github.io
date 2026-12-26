---
slug: teaching-kids-day-425-greedy-simulation-algorithm-to-validate-stack-sequences
title: "Greedy/Simulation Algorithm to Validate Stack Sequences"
description: "How can we tell whether a proposed pop order is possible?"
date: 2022-03-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Stack sequences, Simulation, Greedy algorithms]
lesson:
  day: 425
  titleZh: "验证出堆栈序列的贪心/模拟算法"
  seconds: 1112
  youtube: "60TXI9CzM88"
  bilibili: https://www.bilibili.com/video/BV1FS4y1g7LX/
  xigua: https://www.ixigua.com/7076923273086239263
  helloacm: https://helloacm.com/teaching-kids-programming-greedy-simulation-algorithm-to-validate-stack-sequences/
  leetcode: https://leetcode.com/problems/validate-stack-sequences/
  related: [709, 25]
---

How can we tell whether a proposed pop order is possible?

Push 1, 2 and 3 in that order. To pop 2 first, stop after pushing 2 and remove it immediately. Pushing 3 now permits the order `2, 3, 1`.

Whenever the top matches the next requested value, pop it. For `3, 1, 2`, the 2 trapped above 1 shows why the simulation fails.

After a push, several consecutive pops may become possible. A `while` rather than a single `if` handles the case where [removing the top](/posts/teaching-kids-day-4-reversing-a-list-using-stack) exposes the next requested value.

```python
def valid(order):
    stack, i = [], 0
    for n in (1, 2, 3):
        stack.append(n)
        while stack and stack[-1] == order[i]:
            stack.pop()
            i += 1
    return not stack


print(valid([2, 3, 1]), valid([3, 1, 2]))  # True False
```

For three distinct pushes, write out [all six possible output orders](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination). Five work, including the original order if we pop each value immediately. The one failure gives a small, complete test of the simulation.
