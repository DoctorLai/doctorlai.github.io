---
slug: teaching-kids-day-539-minimum-sum-of-four-digit-number-after-splitting-digits
title: "Minimum Sum of Four Digit Number After Splitting Digits"
description: "Which digits should occupy the two tens places when we split a four-digit number?"
date: 2022-11-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Digit rearrangement, Sorting, Place value]
lesson:
  day: 539
  titleZh: "拆分数字后四位数字的最小和"
  seconds: 509
  youtube: "BoOTCWr_c_w"
  bilibili: https://www.bilibili.com/video/BV1e3411f79Z/
  xigua: https://www.ixigua.com/7169325438471242244
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-sum-of-four-digit-number-after-splitting-digits/
  leetcode: https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/
  related: [576, 405]
---

Which digits should occupy the two tens places when we split a four-digit number?

For 2932, [sort the digits](/posts/teaching-kids-day-577-split-with-minimum-sum-bucket-sorting-algorithm) into 2, 2, 3 and 9. Put the [two smallest digits](/posts/teaching-kids-day-597-algorithms-to-find-two-smallest-numbers-buy-two-chocolates-heap-sorting-linear-scan) in the tens places. The numbers 23 and 29 add to 52.

Swapping the units does not change the total. Moving a larger digit into a tens place would increase its contribution tenfold.

Instead of building the two numbers, compare how often each digit contributes. Both tens digits count ten times, while the last two digits count just once.

```python
a, b, c, d = sorted(map(int, "2932"))
print(10 * (a + b) + c + d)  # 52
```

Exchange a tens digit 7 with a units digit 2. The tens contribution falls by 50 while the units contribution rises by 5. The saving of 45 shows why smaller digits belong in the tens places.
