---
slug: teaching-kids-day-598-remove-trailing-zeros-from-a-string-strip-lstrip-rstrip
title: "Remove Trailing Zeros From a String (strip, lstrip, rstrip)"
description: "Removing zeroes from the wrong end changes the meaning of a number string."
date: 2023-05-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Trailing zeros, Trimming, Python]
lesson:
  day: 598
  titleZh: "删除字符串尾巴的零(strip, lstrip, rstrip的实现)"
  seconds: 472
  youtube: "vf8pRgwsqLc"
  bilibili: https://www.bilibili.com/video/BV1oP411D7gr/
  xigua: https://www.ixigua.com/7240553093266407951
  helloacm: https://helloacm.com/teaching-kids-programming-remove-trailing-zeros-from-a-string-strip-lstrip-rstrip/
  leetcode: https://leetcode.com/problems/remove-trailing-zeros-from-a-string/
  related: [351, 157]
---

Removing zeroes from the wrong end changes the meaning of a number string.

For `1020300`, Python's `rstrip('0')` produces `10203` while preserving the internal zeroes. A general `replace` would drop those too.

Compare `strip`, `lstrip` and `rstrip` on `001200`. If an application permits an all-zero input, decide whether the empty result should instead be written as `0`.

Printing the three versions together helps reveal which end each method touches. The internal 2 stops the scan from the right.

```python
s = "001200"
print(s.strip("0"), s.lstrip("0"), s.rstrip("0"))  # 12 1200 0012
```

The argument to `rstrip` is a set of characters. `rstrip('0')` stops at the first nonzero digit, whereas `rstrip('10')` would also remove trailing ones. That extra character can change the answer.
