---
slug: teaching-kids-day-109-using-a-stack-to-remove-all-adjacent-duplicates-in-string
title: "Using a Stack to Remove All Adjacent Duplicates In String"
description: "Deleting one adjacent pair can expose a second pair."
date: 2021-03-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Strings, Stacks, Adjacent duplicates]
lesson:
  day: 109
  titleZh: "使用堆栈来移除相邻相同字符的算法"
  seconds: 948
  youtube: "lKIrVNEKOUM"
  bilibili: https://www.bilibili.com/video/BV1iV411Y7zf/
  helloacm: https://helloacm.com/teaching-kids-programming-using-a-stack-to-remove-all-adjacent-duplicates-in-string/
  practice: https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/
  related: [690, 604, 292]
---

Deleting one adjacent pair can expose a second pair.

Read `abbaca` from left to right. The second b cancels the first, exposing the earlier a. The next a cancels that one too, leaving `ca` after the last two letters.

Keep the surviving prefix on a [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack). Each arriving character can only meet the last survivor, so there is no need to rescan the prefix.

The top character represents the only possible immediate cancellation. After a pop, keep the newly exposed character available for the next input letter.

```python
stack = []
for c in "abbaca":
    if stack and stack[-1] == c:
        stack.pop()
    else:
        stack.append(c)
print("".join(stack))  # ca
```

Pair cancellation differs from keeping [one copy of every run](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string). Four a's cancel completely, while five leave one a. The parity of an isolated run predicts its result.
