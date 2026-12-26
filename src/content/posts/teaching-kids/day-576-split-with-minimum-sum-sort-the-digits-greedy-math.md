---
slug: teaching-kids-day-576-split-with-minimum-sum-sort-the-digits-greedy-math
title: "Split With Minimum Sum (Sort the Digits, Greedy, Math)"
description: "How should a collection of digits be shared between two numbers with the smallest possible sum?"
date: 2023-03-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Digit rearrangement, Sorting, Minimum sum]
lesson:
  day: 576
  titleZh: "整数最小总和拆分(对数字进行排序+贪心算法+数学)"
  seconds: 736
  youtube: "PQA4sKzTKBo"
  bilibili: https://www.bilibili.com/video/BV1Zc41177s3/
  xigua: https://www.ixigua.com/7210922072653234749
  helloacm: https://helloacm.com/teaching-kids-programming-split-with-minimum-sum-sort-the-digits-greedy/
  leetcode: https://leetcode.com/problems/split-with-minimum-sum/
  related: [577, 578, 539]
---

How should a collection of digits be shared between two numbers with the smallest possible sum?

Sort the digits of 4325 into 2, 3, 4 and 5. Give alternate digits to the two numbers to form 24 and 35. The sum is 59.

Alternation keeps the lengths close, while sorting puts smaller digits in more expensive positions. Try an odd number of digits and include a zero.

For four digits, [alternate positions](/posts/teaching-kids-day-401-sort-even-and-odd-indices-independently-merge-and-sort-algorithm) in the sorted spelling give us the two numbers directly. Slicing also works with an odd number of digits because one slice naturally gets the extra character.

```python
digits = "".join(sorted("4325"))
a, b = int(digits[::2]), int(digits[1::2])
print(a, b, a + b)  # 24 35 59
```

For an odd count, the longer number has one extra place on the left. With digits 1 through 5, `135 + 24 = 159`. Moving 2 into the hundreds place would increase the sum even if we kept all the same digits.
