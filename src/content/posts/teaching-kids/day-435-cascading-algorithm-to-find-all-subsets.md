---
slug: teaching-kids-day-435-cascading-algorithm-to-find-all-subsets
title: "Cascading Algorithm to Find All Subsets"
description: "We can double a collection of subsets every time a new item arrives."
date: 2022-03-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Subsets, Iteration, Doubling]
lesson:
  day: 435
  titleZh: "查找所有子集的级联算法"
  seconds: 777
  youtube: "fCnvp6KIv6c"
  bilibili: https://www.bilibili.com/video/BV1h5411S7Qg/
  xigua: https://www.ixigua.com/7081013260337545736
  helloacm: https://helloacm.com/teaching-kids-programming-cascading-algorithm-to-find-all-subsets/
  leetcode: https://leetcode.com/problems/subsets/
  related: [433, 434]
---

We can double a collection of subsets every time a new item arrives.

Begin with the empty subset. Adding a produces a second subset containing a. When b arrives, copy the two existing subsets and add b to each copy. Keep the originals as well.

Iterate over a [snapshot of the previous collection](/posts/teaching-kids-day-22-list-in-python). Appending to the same list being traversed can make the loop process its own new results.

Here the comprehension finishes before the original list is extended. Each new subset therefore comes from an older one, with the new item attached exactly once.

```python
subsets = [[]]
for letter in "ab":
    subsets += [group + [letter] for group in subsets]
print(subsets)  # [[], ['a'], ['b'], ['a', 'b']]
```

Count the subsets containing the newest item. Each has a partner made by removing that item, so exactly half the subsets include it. This holds after every doubling step.
