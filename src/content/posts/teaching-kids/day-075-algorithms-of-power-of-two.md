---
slug: teaching-kids-day-75-algorithms-of-power-of-two
title: "Algorithms of Power of Two"
description: "A positive power of two has exactly one set bit."
date: 2021-02-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Powers of two, Set bits, Bitwise AND]
lesson:
  day: 75
  titleZh: "整数是否为2次冪的算法"
  seconds: 1217
  youtube: "1oK7I3V7F9k"
  bilibili: https://www.bilibili.com/video/BV1kA411u7xD/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-of-power-of-two/
  leetcode: https://leetcode.com/problems/power-of-two/
  related: [74, 79, 515]
---

A positive power of two has exactly one set bit.

Subtracting one turns `1000` into `0111`. The two representations have no set bit in common. With `1100`, subtracting one leaves `1011`, so the highest bit survives the AND.

Test `n > 0` before checking whether `n & (n - 1)` is zero. Why would zero otherwise pass?

Zero has no set bits, so clearing one leaves it unchanged. This is why the positive-input test is part of the rule.

```python
def power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0


print([n for n in range(17) if power_of_two(n)])  # [1, 2, 4, 8, 16]
```

[In binary](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms), subtracting one from `10000` gives `01111`. There is no shared one-bit. Starting with `10100` instead gives `10011`, so the leading one survives the AND.
