---
slug: teaching-kids-day-73-add-one-to-list
title: "Add One to List"
description: "How far can a carry travel when we add just one?"
date: 2021-01-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Addition, Decimal digits, Carry propagation]
lesson:
  day: 73
  titleZh: "加1算法"
  seconds: 710
  youtube: "nC7FiVRonq4"
  bilibili: https://www.bilibili.com/video/BV1gy4y1276P/
  helloacm: https://helloacm.com/teaching-kids-programming-add-one-to-list/
  practice: https://leetcode.com/problems/plus-one/
  related: [69, 257]
---

How far can a carry travel when we add just one?

Start at the right of `[1, 9, 9]`. Replace each trailing 9 with 0 and carry the 1 left. The first smaller digit absorbs the carry, leaving `[2, 0, 0]`.

Try `[9, 9]`. Only when every digit overflows do we need a new leading 1.

Python's loop `else` runs when no `break` occurred. Here that means every digit passed its carry on to the next position.

```python
digits = [9, 9]
for i in range(len(digits) - 1, -1, -1):
    if digits[i] != 9:
        digits[i] += 1
        break
    digits[i] = 0
else:
    digits.insert(0, 1)
print(digits)  # [1, 0, 0]
```

For `[4, 9, 9]` the last two digits become zero and the 4 becomes 5. In a much longer list ending the same way, every digit to the left of that 4 can be left alone.
