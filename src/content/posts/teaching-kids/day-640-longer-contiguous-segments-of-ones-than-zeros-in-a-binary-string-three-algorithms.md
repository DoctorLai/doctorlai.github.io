---
slug: teaching-kids-day-640-longer-contiguous-segments-of-ones-than-zeros-in-a-binary-string-three-algorithms
title: "Longer Contiguous Segments of Ones than Zeros in a Binary String (Three Algorithms)"
description: "The longest run can tell a different story from the total number of bits."
date: 2023-10-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Binary strings, Run lengths, Consecutive ones]
lesson:
  day: 640
  titleZh: "判断二进制中最长连续的1比最长连续0更长(三种算法)"
  seconds: 1065
  youtube: "FRzJQl9VBhc"
  bilibili: https://www.bilibili.com/video/BV1pG411X7pw/
  xigua: https://www.ixigua.com/7296649712390799907
  helloacm: https://helloacm.com/teaching-kids-programming-longer-contiguous-segments-of-ones-than-zeros-in-a-binary-string-three-algorithms/
  leetcode: https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/
  related: [132, 582]
---

The longest run can tell a different story from the total number of bits.

In `1100011` there are four ones and only three zeroes, but the longest run of ones has length two. The three consecutive zeroes win.

[Track the current run](/posts/teaching-kids-day-170-three-consecutive-odds) and a separate maximum for each bit. Try `111` to check that the final run is recorded and the absent bit gets length zero.

Splitting on the opposite digit gives a simple independent measurement of each longest run. A tie should return false because the question asks for a strictly longer segment.

```python
bits = "1100011"
ones = max(map(len, bits.split("0")))
zeros = max(map(len, bits.split("1")))
print(ones, zeros, ones > zeros)  # 2 3 False
```

Reversing a binary string changes the [order of its runs](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string) but keeps their lengths. The answer should stay the same. Swapping every zero with a one instead exchanges the two records.
