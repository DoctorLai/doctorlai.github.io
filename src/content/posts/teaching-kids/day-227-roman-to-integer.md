---
slug: teaching-kids-day-227-roman-to-integer
title: "Roman to Integer"
description: "Why does a smaller Roman numeral sometimes subtract instead of add?"
date: 2021-07-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Roman numerals, Parsing, Subtractive notation]
lesson:
  day: 227
  titleZh: "罗马数字转换到阿拉伯数"
  seconds: 689
  youtube: "pMFtfS-5MPQ"
  bilibili: https://www.bilibili.com/video/BV1ro4y1Q78Y/
  helloacm: https://helloacm.com/teaching-kids-programming-convert-romans-to-integers/
  practice: https://leetcode.com/problems/roman-to-integer/
  related: [145, 35]
---

Why does a smaller Roman numeral sometimes subtract instead of add?

In `XIV`, X contributes 10, I comes before a larger V and contributes -1, then V contributes 5. The result is 14.

[Look one symbol ahead](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield) when deciding the sign, treating the last symbol as positive. This evaluates a valid numeral; checking whether a spelling is legal is a separate task.

A small table makes the sign test easy to trace. Compare the same symbols in a different order before trying longer numbers.

```python
values = {"I": 1, "V": 5, "X": 10}
def read(s):
    digits = [values[c] for c in s]
    return sum(-a if a < b else a for a, b in zip(digits, digits[1:] + [0]))


print(read("XIV"), read("XVI"))  # 14 16
```

Read `XIV` as 10, minus 1, plus 5. Only I has a larger neighbour immediately to its right. The last symbol always adds its value because there is no later symbol to compare it with.
