---
slug: teaching-kids-day-170-three-consecutive-odds
title: "Three Consecutive Odds"
description: "A streak of odd numbers needs just one running counter."
date: 2021-05-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Odd numbers, Run lengths, Parity]
lesson:
  day: 170
  titleZh: "连续三个奇数"
  seconds: 875
  youtube: "JfRUv7Xfs_M"
  bilibili: https://www.bilibili.com/video/BV1NU4y1t7br/
  helloacm: https://helloacm.com/teaching-kids-programming-three-consecutive-odds/
  leetcode: https://leetcode.com/problems/three-consecutive-odds/
  related: [132, 514, 476]
---

A streak of odd numbers needs just one running counter.

Reading `[3, 5, 2, 7, 9, 1]`, the counter reaches two, resets at 2 and finally reaches three. At that moment we can answer yes without reading a longer suffix.

A total count of odd numbers would miss the adjacency rule. Try alternating odd and even values to expose the difference.

The running count can be reset on the first even number. A loop with an early return also works on an [iterator whose total length is unknown](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator).

```python
def three_odds(nums):
    streak = 0
    for n in nums:
        streak = streak + 1 if n % 2 else 0
        if streak == 3:
            return True
    return False


print(three_odds([3, 5, 2, 7, 9, 1]))  # True
```

A shortcut is to test the product of each three neighbours for oddness. It works because a single even factor makes the product even. The counter version avoids forming large products.
