---
slug: teaching-kids-day-462-remove-digit-from-number-to-maximize-result
title: "Remove Digit From Number to Maximize Result"
description: "Which occurrence of a digit should we delete to make the largest remaining number?"
date: 2022-05-03
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 462
  titleZh: "从数字字符串中删除数字以获得最大值"
  seconds: 728
  youtube: "1fqzoyI2drs"
  bilibili: https://www.bilibili.com/video/BV1fR4y1w7sw/
  xigua: https://www.ixigua.com/7093882470831129118
  helloacm: https://helloacm.com/teaching-kids-programming-remove-digit-from-number-to-maximize-result/
  leetcode: https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/
---

Which occurrence of a digit should we delete to make the largest remaining number?

Remove one 2 from `12321`. Deleting the first gives `1321`, while deleting the last gives `1231`. The earlier deletion moves the larger 3 into a more significant place.

Choose the first occurrence followed by a larger digit. If none exists, remove the last occurrence.

A short brute-force check tries each legal deletion. Because all candidate strings have the same length, their ordinary string order also gives their numeric order.

```python
s, digit = "12321", "2"
choices = [s[:i] + s[i + 1:] for i, c in enumerate(s) if c == digit]
print(max(choices))  # 1321
```
