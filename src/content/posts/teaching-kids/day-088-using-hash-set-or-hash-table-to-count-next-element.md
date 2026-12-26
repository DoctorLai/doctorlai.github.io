---
slug: teaching-kids-day-88-using-hash-set-or-hash-table-to-count-next-element
title: "Using Hash Set or Hash Table to Count Next Element"
description: "A set can answer a membership question without erasing the duplicates we need to count."
date: 2021-02-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Hash sets, Membership tests, Frequency counting]
lesson:
  day: 88
  titleZh: "使用哈希表来统计下一元素"
  seconds: 1108
  youtube: "SWGAnxzohJk"
  bilibili: https://www.bilibili.com/video/BV1jb4y1R7bH/
  helloacm: https://helloacm.com/teaching-kids-programming-using-hash-set-or-hash-table-to-count-next-element/
  practice: https://leetcode.com/problems/counting-elements/
  related: [289, 626, 639]
---

A set can answer a membership question without erasing the duplicates we need to count.

In `[1, 1, 2, 4]`, each 1 has a successor, 2. Neither 2 nor 4 has one. The result is two, not one.

Build a set for testing `x + 1`, but iterate over the original list when counting successes. What would change if you iterated over the set instead?

[Iterating over the set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) loses one of the matching ones. The same membership test gives two different totals depending on which collection supplies the candidates.

```python
nums = [1, 1, 2, 4]
seen = set(nums)
print(sum(x + 1 in seen for x in nums), sum(x + 1 in seen for x in seen))  # 2 1
```

If three copies of 4 share a single 5, all three qualify. Finding a successor does not use it up. In a [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) we therefore add the count of 4, not the smaller of the two counts.
