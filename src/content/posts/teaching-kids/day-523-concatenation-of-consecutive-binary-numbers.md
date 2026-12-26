---
slug: teaching-kids-day-523-concatenation-of-consecutive-binary-numbers
title: "Concatenation of Consecutive Binary Numbers"
description: "Appending a binary number shifts the existing digits by the width of the new one."
date: 2022-09-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary numbers, Concatenation, Bit shifts]
lesson:
  day: 523
  titleZh: "计算连续二进制数的串联的值"
  seconds: 2114
  youtube: "4gLDKpDwAuw"
  bilibili: https://www.bilibili.com/video/BV1zG411J7AZ/
  xigua: https://www.ixigua.com/7148594308906648103
  helloacm: https://helloacm.com/teaching-kids-programming-concatenation-of-consecutive-binary-numbers/
  leetcode: https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/
  related: [35, 134]
---

Appending a binary number shifts the existing digits by the width of the new one.

Starting with `1`, append `10` and then `11`. The combined bits are `11011`, or 27. Numerically the last step is `6 × 4 + 3`.

Increase the shift width when the next integer reaches a [power of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two). Taking the required remainder after each append keeps the intermediate value small.

The bit length determines how many spaces the next value needs. Watch that length grow from one to two when the loop reaches 2.

```python
answer = 0
for n in range(1, 4):
    answer = (answer << n.bit_length()) + n
print(bin(answer), answer)  # 0b11011 27
```

Appending 4 is the first step that needs three free bits. Shift 27 by three places and add 4 to obtain 220. In binary the new ending is `100`, including both zeroes.
