---
slug: teaching-kids-day-476-largest-3-same-digit-number-in-string-math-bruteforce-algorithm
title: "Largest 3-Same-Digit Number in String (Math, Bruteforce Algorithm)"
description: "A run of three zeroes is a valid three-digit substring even though its numeric value is zero."
date: 2022-05-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Repeated digits, Substrings, Brute force]
lesson:
  day: 476
  titleZh: "字符串中最大的3位数字(数学, 穷举暴力)"
  seconds: 450
  youtube: "Lov2WHwFJ3A"
  bilibili: https://www.bilibili.com/video/BV1ZB4y1Q7jV/
  xigua: https://www.ixigua.com/7102769594930037261
  helloacm: https://helloacm.com/teaching-kids-programming-largest-3-same-digit-number-in-string/
  leetcode: https://leetcode.com/problems/largest-3-same-digit-number-in-string/
  related: [225, 170]
---

A run of three zeroes is a valid three-digit substring even though its numeric value is zero.

Scan `1000222777` in [windows of three](/posts/teaching-kids-day-194-substrings-of-size-three-with-distinct-characters). The equal-digit candidates are `000`, `222` and `777`. Since every candidate has the same length, string comparison finds the largest directly.

Use an empty string to mean no answer. Converting to integers could lose the leading zeroes of a valid result.

Instead of testing every window we can try just ten possible answers, starting with the greatest. The default preserves the distinction between no answer and three zeroes.

```python
s = "1000222777"
triples = (str(d) * 3 for d in range(9, -1, -1))
print(next((t for t in triples if t in s), ""))  # 777
```

A run of four 7s supplies two [overlapping copies](/posts/teaching-kids-day-341-repeated-k-length-substrings-sliding-window) of `777`. Both are valid windows, but the exercise asks for the largest value, so there is no need to store them separately.
