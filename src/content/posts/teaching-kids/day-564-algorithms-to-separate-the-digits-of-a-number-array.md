---
slug: teaching-kids-day-564-algorithms-to-separate-the-digits-of-a-number-array
title: "Algorithms to Separate the Digits of a Number Array"
description: "Separating digits should preserve both the order of the numbers and the order inside each number."
date: 2023-02-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Decimal digits, Strings, Order preservation]
lesson:
  day: 564
  titleZh: "分隔数组数字的几种算法"
  seconds: 787
  youtube: "KxH2o3Z2BZI"
  bilibili: https://www.bilibili.com/video/BV1XY411v7vR/
  xigua: https://www.ixigua.com/7198785139059622456
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-separate-the-digits-of-a-number-array/
  leetcode: https://leetcode.com/problems/separate-the-digits-in-an-array/
  related: [641, 11]
---

Separating digits should preserve both the order of the numbers and the order inside each number.

For `[12, 305, 4]`, the required sequence is `[1, 2, 3, 0, 5, 4]`. Converting one number at a time to text gives those digits directly.

[Repeated division](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) produces digits backwards. Reverse each individual group before appending it, rather than reversing the entire output.

Nested loops in a comprehension follow the same order as ordinary nested `for` statements. First choose a number, then emit its digits before moving to the next number.

```python
numbers = [12, 305, 4]
print([int(digit) for n in numbers for digit in str(n)])  # [1, 2, 3, 0, 5, 4]
```

Keep an eye on zeroes inside a number. The value 305 must emit three entries, including the middle zero. Without that zero it would produce the same output as 35.
