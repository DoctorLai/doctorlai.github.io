---
slug: teaching-kids-day-344-algorithms-to-count-numbers-with-odd-number-of-digits
title: "Algorithms to Count Numbers with Odd Number of Digits"
description: "The number of digits changes only when we cross a power of ten."
date: 2021-11-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Digit counting, Powers of ten, Integer division]
lesson:
  day: 344
  titleZh: "数奇数个数字的数"
  seconds: 974
  youtube: "3QI8OahHvto"
  bilibili: https://www.bilibili.com/video/BV1hq4y1z7Fz/
  xigua: https://www.ixigua.com/7036106307761340965
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-odd-number-of-digits/
  practice: https://leetcode.com/problems/find-numbers-with-even-number-of-digits/
  related: [215, 641, 113]
---

The number of digits changes only when we cross a power of ten.

The numbers 7 and 100 have odd digit counts, but 98 has two digits. [Repeated integer division by ten](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods) counts positions without any floating-point rounding.

Treat zero as a one-digit number. For a signed input, take the magnitude first so the minus sign is not mistaken for a digit.

Using the absolute value keeps the sign out of the count. The string version also gives zero its single digit without a separate loop case.

```python
numbers = [-100, 0, 34, 777, 1000]
print([n for n in numbers if len(str(abs(n))) % 2])  # [-100, 0, 777]
```

If the task switches from odd to even digit counts, zero still has one digit. Counting the minus sign as a digit would incorrectly put `-7` and 7 in different groups.
