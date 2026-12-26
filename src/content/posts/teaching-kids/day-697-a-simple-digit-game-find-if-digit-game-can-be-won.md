---
slug: teaching-kids-day-697-a-simple-digit-game-find-if-digit-game-can-be-won
title: "A Simple Digit Game: Find if Digit Game Can Be Won"
description: "Which pile should we choose when the rule separates one-digit numbers from two-digit numbers?"
date: 2024-07-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Decimal digits, Partitioning, Sum comparison]
lesson:
  day: 697
  titleZh: "一个简单的数字游戏"
  seconds: 390
  youtube: "ZNcdHekm8Mg"
  bilibili: https://www.bilibili.com/video/BV1F81wYcESq/
  xigua: https://www.ixigua.com/7429078008729715254
  weibo: https://weibo.com/1858482220/OCUn5gzBs
  helloacm: https://helloacm.com/teaching-kids-programming-find-if-digit-game-can-be-won/
  leetcode: https://leetcode.com/problems/find-if-digit-game-can-be-won/
  related: [637, 389]
---

Which pile should we choose when the rule separates one-digit numbers from two-digit numbers?

For `[3, 8, 12]`, the small numbers total 11 and the other group totals 12. Choosing the two-digit group wins. Add a 1 to the first group and neither choice wins outright.

Because we can choose either group, the important test is whether the two sums differ, not which group has more entries.

If [the total is odd](/posts/teaching-kids-day-359-find-partition-equal-subset-sum-top-down-dynamic-programming-algorithm), the two groups cannot possibly tie. An even total needs the full comparison. Keeping separate sums also makes it easy to show which group wins.

```python
a = [3, 8, 12]
singles = sum(x for x in a if x < 10)
doubles = sum(a) - singles
print(singles, doubles, singles != doubles)  # 11 12 True
```

A group can win with fewer entries. Against the single value 20, the three one-digit values 4, 5 and 6 total only 15. Counting the sizes of the groups would pick the losing side.
