---
slug: teaching-kids-day-515-reordered-power-of-two-rearranging-the-digits-permutation-plus-math-counting
title: "Reordered Power of Two (Rearranging the Digits, Permutation + Math Counting)"
description: "Can the digits of 821 be rearranged into a power of two?"
date: 2022-08-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Powers of two, Digit permutations, Frequency counting]
lesson:
  day: 515
  titleZh: "重新排序的2次幂(全数字排列+数学计数)"
  seconds: 1484
  youtube: "D8aCTaKi7TQ"
  bilibili: https://www.bilibili.com/video/BV1CW4y1t7Hm/
  xigua: https://www.ixigua.com/7137609727101698574
  helloacm: https://helloacm.com/teaching-kids-programming-reordered-power-of-two-rearranging-the-digits/
  leetcode: https://leetcode.com/problems/reordered-power-of-2/
  related: [75, 12]
---

Can the digits of 821 be rearranged into a power of two?

The number 128 uses the same digits, so the answer is yes. Instead of generating [every permutation](/posts/teaching-kids-day-111-recursive-permutation-algorithm) of the input, compare its ten [digit counts](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) with those of candidate powers of two of the same length.

Starting with genuine powers also avoids treating a spelling with leading zeroes as a valid rearrangement.

Python's sorted decimal digits give us a quick signature for a small example. Only the powers with the correct number of digits can match.

```python
target = sorted("821")
powers = [2**i for i in range(10)]
print([p for p in powers if sorted(str(p)) == target])  # [128]
```

A leading zero cannot be used to shorten a candidate. The digits of 10 can spell `01`, but that is not a valid two-digit power of two. Comparing complete digit counts keeps the extra zero visible.
