---
slug: teaching-kids-day-514-number-of-zero-filled-subarrays-groupby-algorithm-plus-math-counting
title: "Number of Zero-Filled Subarrays (GroupBy Algorithm + Math Counting)"
description: "A run of three zeroes contains more than three zero-filled subarrays."
date: 2022-08-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Zero-filled subarrays, Run lengths, Triangular numbers]
lesson:
  day: 514
  titleZh: "零填充子数组的数量(GroupBy 算法 + 数学计数)"
  seconds: 900
  youtube: "7jZUp6j-sns"
  bilibili: https://www.bilibili.com/video/BV1zd4y1A7LD/
  xigua: https://www.ixigua.com/7136142634724098574
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-zero-filled-subarrays-groupby-algorithm-math-counting/
  leetcode: https://leetcode.com/problems/number-of-zero-filled-subarrays/
  related: [339, 677]
---

A run of three zeroes contains more than three zero-filled subarrays.

There are three singletons, two pairs and one triple, making six. For `[0, 0, 0, 7, 0]` the final isolated zero adds one more.

A run of length `k` contributes [`k(k+1)/2`](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares). Alternatively, add the [current zero streak](/posts/teaching-kids-day-170-three-consecutive-odds) to the answer at each index and reset on any nonzero item.

Every new zero extends all the preceding zero-only suffixes and starts one of its own. A nonzero value resets that count without changing the accumulated total.

```python
streak = answer = 0
for x in [0, 0, 0, 7, 0]:
    streak = streak + 1 if x == 0 else 0
    answer += streak
print(answer)  # 7
```

A single nonzero entry can separate many potential answers. Changing the centre of five zeroes to 1 leaves two runs of two. The total falls from fifteen to six because every slice crossing the centre is lost.
