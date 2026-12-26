---
slug: teaching-kids-day-286-minimum-difference-between-highest-and-lowest-of-k-scores
title: "Minimum Difference Between Highest and Lowest of K Scores"
description: "To choose a close group of scores, sort before looking at differences."
date: 2021-09-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Sorting, Fixed-size windows, Minimum difference]
lesson:
  day: 286
  titleZh: "从数组中找出K个数，求最高和最低的最小差异"
  seconds: 802
  youtube: "SNX3PPARqY8"
  bilibili: https://www.bilibili.com/video/BV1MQ4y1k7st/
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-difference-between-highest-and-lowest-of-k-scores/
  leetcode: https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/
  related: [368, 492]
---

To choose a close group of scores, sort before looking at differences.

For scores `[9, 4, 1, 7]` and a group of two, the sorted gaps are 3, 3 and 2. The closest pair is 7 and 9.

For a group of size `k`, inspect [consecutive windows of that size](/posts/teaching-kids-day-591-maximum-number-of-vowels-in-a-substring-of-given-length-sliding-window-algorithm). Skipping a score inside the chosen range cannot improve the gap between its endpoints.

For a single score the spread is always zero. Using `k - 1` as the offset from the start gives the right answer even for that smallest window.

```python
scores = sorted([9, 4, 1, 7])
k = 2
gaps = [scores[i + k - 1] - scores[i] for i in range(len(scores) - k + 1)]
print(min(gaps))  # 2
```

Why can the chosen scores be neighbours in sorted order? If we skipped a score between the two extremes, replacing an extreme with the skipped score could only keep or shrink the spread.
