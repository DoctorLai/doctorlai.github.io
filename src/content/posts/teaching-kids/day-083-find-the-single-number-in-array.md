---
slug: teaching-kids-day-83-find-the-single-number-in-array
title: "Find the Single Number in Array"
description: "Pairs disappear when we combine their bits with XOR."
date: 2021-02-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, XOR, Arrays, Unpaired elements]
lesson:
  day: 83
  titleZh: "寻找数组中的单一元素算法"
  seconds: 954
  youtube: "xC3mIIBJwW8"
  bilibili: https://www.bilibili.com/video/BV1xU4y1W7nQ/
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-single-number-in-array/
  practice: https://leetcode.com/problems/single-number/
  related: [243, 380]
---

Pairs disappear when we combine their bits with XOR.

In `[4, 2, 7, 2, 4]`, move equal numbers together on paper. Each pair gives zero and combining zero with 7 leaves 7. The computer can process the original order because XOR is associative and commutative.

Change one pair into three copies. Which assumption about the input just stopped being true?

The extra copy would survive the cancellation, just like the intended answer. XOR then combines two survivors and might return a number that was never in the list.

```python
from functools import reduce
from operator import xor
print(reduce(xor, [4, 2, 7, 2, 4, 4]))  # 3
```

Cancellation does not depend on neighbours. In `[8, 3, 5, 8, 3]`, move the equal values together on paper. XOR gives the same result in either order, leaving 5.
