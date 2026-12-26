---
slug: teaching-kids-day-497-3-plus-3-3-10-derangement-permutation-algorithms-via-dynamic-programming-and-recursion-with-memoziation
title: "(!3+3)*!3=10 – Derangement Permutation Algorithms via Dynamic Programming and Recursion with Memoziation"
description: "What does the exclamation mark mean when it appears before a number?"
date: 2022-07-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Derangements, Dynamic programming, Memoization]
lesson:
  day: 497
  titleZh: "(!3+3)*!3=10 动态规划算法求错位排列数(数学, 记忆化递归搜索)"
  seconds: 529
  youtube: "lzhdR1Mcijg"
  bilibili: https://www.bilibili.com/video/BV1Mr4y1J7LM/
  xigua: https://www.ixigua.com/7120282410037871111
  helloacm: https://helloacm.com/teaching-kids-programming-33310-derangement-algorithms-via-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/find-the-derangement-of-an-array/
  related: [104, 98]
---

What does the exclamation mark mean when it appears before a number?

Here `!3` counts permutations of three items with no fixed points. Of the six orders of ABC, only BCA and CAB displace every item. Thus `!3 = 2` and `(!3 + 3) × !3 = 10`.

Compare this with `3! = 6`. [Cache the smaller derangement counts](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) when extending the calculation to longer lists.

For the empty permutation there is one arrangement that fixes no positions. Starting there rather than at zero makes the recurrence produce the correct single swap for two items.

```python
d = [1, 0]
for n in range(2, 6):
    d.append((n - 1) * (d[-1] + d[-2]))
print(d)  # [1, 0, 1, 2, 9, 44]
```

An ordinary factorial counts all assignments. For three items, list the [six permutations](/posts/teaching-kids-day-111-recursive-permutation-algorithm) and cross out every row that keeps even one item in place. This explains why `!3` and `3!` have different values.
