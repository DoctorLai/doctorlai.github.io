---
slug: teaching-kids-day-203-maximum-number-by-inserting-five
title: "Maximum Number by Inserting Five"
description: "Inserting a digit into a negative number reverses the choice we want to make."
date: 2021-06-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Digit insertion, Negative numbers, Place value]
lesson:
  day: 203
  titleZh: "插入5后的最大数值"
  seconds: 629
  youtube: "PyZawYHF77c"
  bilibili: https://www.bilibili.com/video/BV18v411p7ki/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-number-by-inserting-five/
  practice: https://leetcode.com/problems/maximum-value-after-insertion/
  related: [180, 462]
---

Inserting a digit into a negative number reverses the choice we want to make.

To maximise 923 after inserting 5, put it before the first smaller digit to get 9523. For -923, reducing the magnitude is better, so put it before 9 to get -5923.

Equal digits can be skipped. Append the 5 if no earlier position improves the number.

Comparing [the digits as text](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods) keeps insertion separate from the sign. Here is a small exhaustive check that also considers placing 5 after the last digit.

```python
s = "923"
options = [int(s[:i] + "5" + s[i:]) for i in range(len(s) + 1)]
print(max(options), max(-x for x in options))  # 9523 -5923
```

Compare inserting 5 in 23 with inserting it in `-23`. The best positive result is 523. For the negative input we want the smaller magnitude, so the best result is `-235`.
