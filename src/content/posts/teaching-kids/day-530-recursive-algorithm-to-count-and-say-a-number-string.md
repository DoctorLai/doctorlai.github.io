---
slug: teaching-kids-day-530-recursive-algorithm-to-count-and-say-a-number-string
title: "Recursive Algorithm to Count and Say a Number String"
description: "Count and Say describes consecutive runs, not overall character frequencies."
date: 2022-10-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Count and Say, Run-length encoding, Recursion]
lesson:
  day: 530
  titleZh: "数数字字符串的递归算法"
  seconds: 1267
  youtube: "vmes-7sAhjY"
  bilibili: https://www.bilibili.com/video/BV1GG4y1H7vS/
  xigua: https://www.ixigua.com/7157775622343754278
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-count-and-say-a-number-string/
  leetcode: https://leetcode.com/problems/count-and-say/
  related: [154, 318]
---

Count and Say describes consecutive runs, not overall character frequencies.

Read `111221` as three ones, two twos and one one. Writing the count before each digit produces `312211`. The last 1 cannot be combined with the opening group.

To generate a requested term [recursively](/posts/teaching-kids-day-1-recursion-in-five-minutes), generate the preceding term first and describe it once. Start with the single digit 1.

[`groupby`](/posts/teaching-kids-day-136-packing-boxes-algorithm-using-groupby) splits a run only when the character changes. That is exactly the boundary needed before we say how many copies of the previous digit appeared.

```python
from itertools import groupby
s = "111221"
parts = [str(len(list(group))) + digit for digit, group in groupby(s)]
print("".join(parts))  # 312211
```

Each step reads the previous spelling as a sequence of characters. In `1211`, the groups are a single 1, a single 2 and two 1s. Writing those descriptions in order gives `111221`.
