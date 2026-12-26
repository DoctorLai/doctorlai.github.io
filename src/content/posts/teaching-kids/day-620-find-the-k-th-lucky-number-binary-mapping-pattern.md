---
slug: teaching-kids-day-620-find-the-k-th-lucky-number-binary-mapping-pattern
title: "Find The K-th Lucky Number (Binary Mapping Pattern)"
description: "How do the digits 7 and 8 encode a position in the list of lucky numbers?"
date: 2023-08-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Lucky numbers, Binary numbers, Index mapping]
lesson:
  day: 620
  titleZh: "找到第 K 个幸运数字(二进制映射模式)"
  seconds: 714
  youtube: "TTnwO2qlfzw"
  bilibili: https://www.bilibili.com/video/BV1gz4y1u7np/
  xigua: https://www.ixigua.com/7268626655873073664
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-k-th-lucky-number-binary-mapping-pattern/
  leetcode: https://leetcode.com/problems/find-the-k-th-lucky-number/
  related: [621, 622]
---

How do the digits 7 and 8 encode a position in the list of lucky numbers?

The list begins `7, 8, 77, 78, 87, 88`. For one-based rank 5, write `5 + 1` [in binary](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) as `110`. Drop the leading one and replace 1 by 8 and 0 by 7 to obtain 87.

The leading bit marks the length group. Check the change from rank 6 to rank 7.

The binary prefix `0b1` occupies the first three characters of `bin(k + 1)`. Removing it leaves just the decisions between 7 and 8.

```python
def lucky(k):
    return "".join("78"[int(bit)] for bit in bin(k + 1)[3:])


print([lucky(k) for k in range(1, 8)])  # ['7', '8', '77', '78', '87', '88', '777']
```

At rank 6, `k + 1` is `111` in binary and the answer is 88. Rank 7 takes us to `1000`, which gives 777. Crossing a [power of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two) adds exactly one digit to the answer.
