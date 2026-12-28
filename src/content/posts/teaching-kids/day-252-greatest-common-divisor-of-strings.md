---
slug: teaching-kids-day-252-greatest-common-divisor-of-strings
title: "Greatest Common Divisor of Strings"
description: "What does it mean for one string to divide two others?"
date: 2021-08-04
updated: 2026-12-28
tags: [Teaching Kids Programming, Strings, Greatest common divisor, Repeating patterns, Divisibility]
lesson:
  day: 252
  titleZh: "最大公约字符串算法"
  seconds: 1110
  youtube: "bAV00Ch24wM"
  bilibili: https://www.bilibili.com/video/BV1pQ4y1f78k/
  helloacm: https://helloacm.com/teaching-kids-programming-greatest-common-divisor-of-strings/
  leetcode: https://leetcode.com/problems/greatest-common-divisor-of-strings/
  related: [13, 529, 231]
---

What does it mean for one string to divide two others?

Both `ABABAB` and `ABAB` are built by repeating `AB`. Any shared repeating block must have a length that divides both 6 and 4, so the longest candidate has length 2.

First compare the [concatenations](/posts/teaching-kids-day-244-concatenation-of-arrays) in both orders. If they differ, a common block cannot generate both strings, whatever their lengths suggest.

For a negative test, try `ABAB` and `AC`. Their lengths still have a common divisor of two, but joining the strings in the opposite orders gives different words.

```python
from math import gcd
a, b = "ABABAB", "ABAB"
print(a[:gcd(len(a), len(b))] if a + b == b + a else "")  # AB
```

Lengths 12 and 8 leave candidate block lengths 1, 2 and 4. Try the longest first. Repeating its four letters three times and twice gives a direct test against the two original strings.
