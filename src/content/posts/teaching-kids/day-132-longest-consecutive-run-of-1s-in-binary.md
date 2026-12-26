---
slug: teaching-kids-day-132-longest-consecutive-run-of-1s-in-binary
title: "Longest Consecutive Run of 1s in Binary"
description: "The longest run of ones can be measured one bit at a time."
date: 2021-03-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary numbers, Consecutive ones, Run lengths]
lesson:
  day: 132
  titleZh: "求整数二进制中最大连续1的个数"
  seconds: 820
  youtube: "BbhcquVZ-Rc"
  bilibili: https://www.bilibili.com/video/BV1ip4y187Ry/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-consecutive-run-of-1s-in-binary/
  practice: https://leetcode.com/problems/max-consecutive-ones/
  related: [640, 170]
---

The longest run of ones can be measured one bit at a time.

In `11011101`, a zero ends the first run at two. The next run reaches three, then the last bit starts another run of one. Keep a current count and a best count.

Update the best whenever a one arrives. Otherwise an input such as `1111`, which has no closing zero, can fool the algorithm.

[Splitting at zeroes](/posts/teaching-kids-day-351-algorithm-to-truncate-sentence-via-split-function) gives an independent check on the running counter. Adjacent zeroes produce empty pieces, which contribute a length of zero.

```python
bits = "11011101"
print(max(map(len, bits.split("0"))))  # 3
```

End the input with its longest run, as in `101111`. Updating the record only when a zero arrives would miss the last four ones. Updating it on each one avoids a separate end check.
