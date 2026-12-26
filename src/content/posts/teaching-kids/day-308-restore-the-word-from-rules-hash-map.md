---
slug: teaching-kids-day-308-restore-the-word-from-rules-hash-map
title: "Restore the Word from Rules (Hash Map)"
description: "Adjacent-letter rules can reveal an entire word even when they arrive out of order."
date: 2021-10-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, String reconstruction, Successor links, Ordering]
lesson:
  day: 308
  titleZh: "从规则来反推单词 (哈希表)"
  seconds: 1368
  youtube: "86oYp1Om8Qs"
  bilibili: https://www.bilibili.com/video/BV1vL411G7rq/
  xigua: https://www.ixigua.com/7020167983917957668
  helloacm: https://helloacm.com/teaching-kids-programming-restore-the-word-from-rules/
  practice: https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/
  related: [439, 648]
---

Adjacent-letter rules can reveal an entire word even when they arrive out of order.

For `C-D`, `A-B` and `B-C`, map each letter to its successor. The only starting letter that [never appears as a destination](/posts/teaching-kids-day-369-minimum-starting-nodes-to-visit-graph-topological-sort-indegree) is A. Following the map gives ABCD.

The method relies on a single chain of distinct letters. What would two different successors for B tell us about that assumption?

The first letter appears on the left of a rule and never on the right. For a single chain, each lookup then supplies exactly one next letter.

```python
after = {"C": "D", "A": "B", "B": "C"}
start, = set(after) - set(after.values())
word = start
while word[-1] in after:
    word += after[word[-1]]
print(word)  # ABCD
```

In the array exercise, an adjacent pair does not tell us which element comes first. [Store both directions](/posts/teaching-kids-day-44-introduction-to-graph-data-structure), start at an endpoint with one neighbour and skip the element we just came from.
