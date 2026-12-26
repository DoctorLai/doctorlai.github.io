---
slug: teaching-kids-day-221-first-unique-character-in-a-string
title: "First Unique Character in a String"
description: "The first unique character is a question about both frequency and order."
date: 2021-06-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Frequency counting, Unique characters]
lesson:
  day: 221
  titleZh: "字符串中第一个唯一字符"
  seconds: 1184
  youtube: "rtVeelvBT4c"
  bilibili: https://www.bilibili.com/video/BV1qy4y1M7hg/
  helloacm: https://helloacm.com/teaching-kids-programming-first-unique-character-in-a-string/
  leetcode: https://leetcode.com/problems/first-unique-character-in-a-string/
  related: [355, 241]
---

The first unique character is a question about both frequency and order.

For `swiss`, counting shows that s occurs three times and w and i occur once. A second scan of the word reaches w before i, so the answer is index 1.

A [set of distinct characters](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) alone cannot tell which ones occurred exactly once. What should an all-repeated input return?

Iterating over the original string makes the ordering explicit. The [default value](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index) covers words such as `noon`, where there is no singleton.

```python
from collections import Counter
word = "swiss"
freq = Counter(word)
print(next((i for i, c in enumerate(word) if freq[c] == 1), -1))  # 1
```

Try appending w to `swiss`. The old winner now occurs twice and the first unique letter moves to i at index 2. Even the final input character can change a decision near the start.
