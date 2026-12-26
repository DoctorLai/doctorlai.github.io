---
slug: teaching-kids-day-56-binary-search-algorithm-to-find-first-bad-version
title: "Binary Search Algorithm to Find First Bad Version"
description: "We need the earliest bad version, not just any bad version."
date: 2021-01-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, First bad version, Monotone predicates, Lower bound]
lesson:
  day: 56
  titleZh: "二分搜索算法查找第一个坏的版本"
  seconds: 984
  youtube: "Byy7_-xliyM"
  bilibili: https://www.bilibili.com/video/BV1Sy4y1H778/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-search-algorithm-to-find-first-bad-version/
  leetcode: https://leetcode.com/problems/first-bad-version/
  related: [2, 322, 491]
---

We need the earliest bad version, not just any bad version.

Suppose versions 1 through 3 work and 4 through 8 fail. A failed test at 4 rules out everything after 4, but 4 itself must stay in the search range.

Keep the midpoint as the upper bound after failure and skip it after success. Try the case where the very first version fails.

Here the comparison stands in for testing a version. Keeping the failed midpoint in the interval is what lets us find the very first failure.

```python
low, high = 1, 8
while low < high:
    mid = (low + high) // 2
    if mid >= 4:
        high = mid
    else:
        low = mid + 1
print(low)  # 4
```

With just versions 4 and 5 left, the midpoint is 4. A pass leaves only 5 and a failure leaves only 4. Writing out this tiny case catches a loop that keeps the same two candidates forever.
