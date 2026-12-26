---
slug: teaching-kids-day-254-inplace-algorithms-to-remove-elements
title: "Inplace Algorithms to Remove Elements"
description: "Removing a value in place does not require shifting the tail after every match."
date: 2021-08-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Arrays, In-place algorithms, Element removal]
lesson:
  day: 254
  titleZh: "原地移除目标元素"
  seconds: 876
  youtube: "B6PClrgsanw"
  bilibili: https://www.bilibili.com/video/BV1dQ4y1f7k4/
  helloacm: https://helloacm.com/teaching-kids-programming-inplace-algorithms-to-remove-elements/
  leetcode: https://leetcode.com/problems/remove-element/
  related: [326]
---

Removing a value in place does not require shifting the tail after every match.

For `[3, 2, 2, 3]`, scan with one index and write survivors with another. Only the two 2s advance the write position, so the first two slots form the answer.

The returned length tells the caller which prefix matters. Try removing a value that occurs in every position.

Keeping the write position separate means the contents beyond it can safely be ignored. Inspect just the prefix when checking the answer.

```python
a = [3, 2, 2, 3]
write = 0
for x in a:
    if x != 3:
        a[write] = x
        write += 1
print(write, a[:write])  # 2 [2, 2]
```

If the read and write positions are equal, no deletion has opened a gap yet. Once a gap opens, writes land behind the reader, so no unread value can be overwritten.
