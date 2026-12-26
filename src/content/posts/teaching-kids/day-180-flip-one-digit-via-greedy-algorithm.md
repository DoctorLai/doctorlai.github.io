---
slug: teaching-kids-day-180-flip-one-digit-via-greedy-algorithm
title: "Flip One Digit via Greedy Algorithm"
description: "The position of a digit can matter more than the size of the improvement."
date: 2021-05-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Digit replacement, Place value, Maximization]
lesson:
  day: 180
  titleZh: "贪心翻转一个数字"
  seconds: 667
  youtube: "8zpPvC0oXc0"
  bilibili: https://www.bilibili.com/video/BV1Yq4y1E7c3/
  helloacm: https://helloacm.com/teaching-kids-programming-flip-one-digit-via-greedy-algorithm/
  practice: https://leetcode.com/problems/maximum-69-number/
  related: [462, 203]
---

The position of a digit can matter more than the size of the improvement.

If a digit may be changed to 3, changing the 2 in `3211` gains 100. Changing the next 1 gains just 20, although the digit itself increases by more.

Choose the first digit from the left that is smaller than 3. Test an input consisting entirely of threes.

Python can express this as a [scan over the digits](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods) from left to right. The first successful change ends the loop, even if smaller digits appear later.

```python
digits = list("3211")
for i, digit in enumerate(digits):
    if digit != "3":
        digits[i] = "3"
        break
print("".join(digits))  # 3311
```

With only 6 and 9 available, the first 6 from the left offers the biggest gain. Changing it in 669 adds 300. Changing the next one adds only 30.
