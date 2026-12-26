---
slug: teaching-kids-day-639-minimum-operations-to-collect-elements-from-end-of-array
title: "Minimum Operations to Collect Elements from End of Array"
description: "What is the shortest suffix containing every required number?"
date: 2023-10-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Arrays, Hash sets, Suffix search]
lesson:
  day: 639
  titleZh: "从数组尾部收集元素的最少操作"
  seconds: 773
  youtube: "iioPYKAnQGQ"
  bilibili: https://www.bilibili.com/video/BV11C4y1n79Z/
  xigua: https://www.ixigua.com/7295372870237192745
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-collect-elements/
  leetcode: https://leetcode.com/problems/minimum-operations-to-collect-elements/
  related: [6, 626]
---

What is the shortest suffix containing every required number?

For `[3, 1, 5, 4, 2]` and required values 1 through 2, start at the right. The 2 helps, 4 and 5 do not, and 1 completes the set after four removals.

Unwanted values still cost a removal. Duplicate useful values should not increase the number of distinct requirements met.

We can keep the required numbers in a set and discard them as we work backwards. Discarding a number that is already gone has no effect, which takes care of duplicates.

```python
a = [3, 1, 5, 4, 2]
needed = {1, 2}
for moves, x in enumerate(reversed(a), 1):
    needed.discard(x)
    if not needed:
        break
print(moves)  # 4
```

Only the [last occurrence of each required number](/posts/teaching-kids-day-335-remove-last-duplicate-entries-hash-table) matters. If those positions are 2, 5 and 7 in an eight-item array, we must reach index 2 from the right, taking six items.
