---
slug: teaching-kids-day-69-adding-two-linked-lists
title: "Adding Two Linked Lists"
description: "Reversed digit lists put the next carry exactly where we need it."
date: 2021-01-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Addition, Decimal digits, Carry propagation]
lesson:
  day: 69
  titleZh: "两个单向链表相加的算法(数字倒序)"
  seconds: 907
  youtube: "vUNyqdeSLr4"
  bilibili: https://www.bilibili.com/video/BV1hp4y1s7uS/
  helloacm: https://helloacm.com/teaching-kids-programming-adding-two-linked-list/
  practice: https://leetcode.com/problems/add-two-numbers/
  related: [73, 257]
---

Reversed digit lists put the next carry exactly where we need it.

Treat `7 → 1` as 17 and `5 → 9` as 95. The units add to 12, so write 2 and carry 1. The tens add to 11, giving 1 and another carry.

Both lists are empty now, but the last carry still needs a node. The result `2 → 1 → 1` represents 112.

Here the lists of digits stand in for walks along [the two chains](/posts/teaching-kids-day-39-the-linked-list-data-structure). `divmod` supplies the next carry and the digit to write in a single step.

```python
from itertools import zip_longest
carry = 0
out = []
for a, b in zip_longest([7, 1], [5, 9], fillvalue=0):
    carry, digit = divmod(a + b + carry, 10)
    out.append(digit)
if carry:
    out.append(carry)
print(out)  # [2, 1, 1]
```

Try adding 1 to 999. Once the shorter chain ends, treat its [missing digits as zero](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python). The carry continues through the two remaining nines and creates a fourth digit.
