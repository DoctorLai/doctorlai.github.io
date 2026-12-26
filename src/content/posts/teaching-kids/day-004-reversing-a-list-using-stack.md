---
slug: teaching-kids-day-4-reversing-a-list-using-stack
title: "Reversing a List using Stack"
description: "A stack can turn arrival order into its exact opposite."
date: 2020-11-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, List reversal, Stacks, LIFO]
lesson:
  day: 4
  titleZh: "数据结构之堆栈"
  seconds: 561
  youtube: "mqot-fqG05Y"
  bilibili: https://www.bilibili.com/video/BV1ua4y1W7mr/
  helloacm: https://helloacm.com/teaching-kids-programming-reversing-a-list-using-stack/
  practice: https://leetcode.com/problems/reverse-string/
  related: [5, 23, 47]
---

A stack can turn arrival order into its exact opposite.

Push the letters of `STAR` from left to right. The first letter is buried at the bottom, so four pops spell `RATS`. Every item enters and leaves once, but the stack holds the whole word before we start reading it.

Try reversing the same list by [swapping its two ends](/posts/teaching-kids-day-285-reverse-only-letters-via-two-pointer-algorithm) and moving inward. Which version needs extra space?

With a list we can exchange two items without a second container. The middle letter of an odd-length word stays put.

```python
letters = list("TIGER")
for i in range(len(letters) // 2):
    j = len(letters) - 1 - i
    letters[i], letters[j] = letters[j], letters[i]
print("".join(letters))  # REGIT
```

A stack also works when the letters arrive one at a time. We cannot print the first letter of the reversed word until the last input letter arrives, so we need somewhere to keep the others.
