---
slug: teaching-kids-day-342-number-of-sublists-with-max-in-interval-count-with-math
title: "Number of Sublists with Max in Interval (Count with Math)"
description: "A lower and upper bound on a maximum can be handled by two simpler counts."
date: 2021-11-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Subarrays, Bounded maximum, Counting]
lesson:
  day: 342
  titleZh: "数最大值在区间内的子列表数 (子序列, 数学)"
  seconds: 729
  youtube: "51t81AT--Dc"
  bilibili: https://www.bilibili.com/video/BV1EQ4y1i77s/
  xigua: https://www.ixigua.com/7035668224142213639
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-sublists-with-max-in-interval/
  practice: https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/
  related: [339, 248]
---

A lower and upper bound on a maximum can be handled by two simpler counts.

Count slices whose maximum is at most the upper limit, then subtract those [entirely below the lower limit](/posts/teaching-kids-day-215-count-odd-numbers-in-an-interval-range). For `[2, 1, 4]` with limits 2 and 3, the first count is three and the second is one.

On each pass a valid run of length `k` contributes `k` new slices ending at its newest element.

We can run the same counter with two different limits. Passing `low - 1` to the second call ensures that a maximum exactly equal to `low` is retained.

```python
def at_most(values, limit):
    run = total = 0
    for x in values:
        run = run + 1 if x <= limit else 0
        total += run
    return total


a = [2, 1, 4]
print(at_most(a, 3) - at_most(a, 1))  # 2
```

With an upper bound of 3, the next 4 ends every active slice. Restart the count at zero there. On the other hand, each smaller value [extends all active slices](/posts/teaching-kids-day-514-number-of-zero-filled-subarrays-groupby-algorithm-plus-math-counting) and starts one new singleton.
