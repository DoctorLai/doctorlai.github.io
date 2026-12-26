---
slug: teaching-kids-day-443-top-k-frequent-elements-heap-and-counter
title: "Top K Frequent Elements (Heap and Counter)"
description: "A frequent item and a large item need not be the same thing."
date: 2022-04-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Top K, Frequency counting, Priority queues]
lesson:
  day: 443
  titleZh: "K个出现频率最多的元素(堆和计数器)"
  seconds: 920
  youtube: "7QBJPVasFWw"
  bilibili: https://www.bilibili.com/video/BV1YY411E7sZ/
  xigua: https://www.ixigua.com/7084720307839336990
  helloacm: https://helloacm.com/teaching-kids-programming-top-k-frequent-elements-heap-and-counter/
  leetcode: https://leetcode.com/problems/top-k-frequent-elements/
  related: [340, 42]
---

A frequent item and a large item need not be the same thing.

In `[9, 1, 1, 2, 2, 2]`, a [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) puts 2 first and 1 second. To keep only two winners, store frequency-value pairs in a min-heap and discard the smallest frequency whenever its size exceeds two.

For many distinct values and small `k`, this avoids sorting all the counts.

`Counter.most_common` returns pairs, with the value first and its count second. This makes a quick reference for testing a heap that stores its pairs the other way round.

```python
from collections import Counter
counts = Counter([9, 1, 1, 2, 2, 2])
print(counts.most_common(2))  # [(2, 3), (1, 2)]
```

Why use a min-heap to find the most frequent values? Its root is the weakest current winner. A new candidate with a smaller count cannot displace anybody, so one comparison can finish that decision.
