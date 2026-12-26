---
slug: teaching-kids-day-257-add-two-big-integers-in-strings
title: "Add Two Big Integers in Strings"
description: "Adding long decimal strings is the same column-by-column calculation we use on paper."
date: 2021-08-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Big integers, Addition, Carry propagation]
lesson:
  day: 257
  titleZh: "高精度加法算法"
  seconds: 729
  youtube: "DoBmrITwKN0"
  bilibili: https://www.bilibili.com/video/BV1rq4y1n7g9/
  helloacm: https://helloacm.com/teaching-kids-programming-add-two-big-integers-in-strings/
  leetcode: https://leetcode.com/problems/add-strings/
  related: [327, 73, 69]
---

Adding long decimal strings is the same column-by-column calculation we use on paper.

For `995 + 27`, the units give 12, the tens give 12 including the carry, and the hundreds give 10. Reading the recorded digits in reverse gives `1022`.

Move both indices left independently and supply zero [when one string runs out](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python). Keep looping while a carry remains.

The carry can survive after the last input column. A final conditional append handles it without converting either whole number to an integer.

```python
from itertools import zip_longest
carry, out = 0, []
for a, b in zip_longest("995"[::-1], "27"[::-1], fillvalue="0"):
    carry, digit = divmod(int(a) + int(b) + carry, 10)
    out.append(str(digit))
if carry:
    out.append(str(carry))
print("".join(reversed(out)))  # 1022
```

The length of the answer is another check. Two nonnegative inputs of at most four digits each can add up to at most 19998. Only the final carry can require that fifth column.
