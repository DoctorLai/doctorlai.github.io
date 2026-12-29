---
slug: teaching-kids-day-23-check-a-valid-parenthese-string
title: "Check a Valid Parentheses String"
description: "The last bracket opened must be the first one closed."
date: 2020-12-12
updated: 2026-12-28
tags: [Teaching Kids Programming, Stacks and queues, Balanced brackets, Strings, Stacks]
lesson:
  day: 23
  titleZh: "有效的括号字符串"
  seconds: 513
  youtube: "tj85YAqwsRc"
  bilibili: https://www.bilibili.com/video/BV1yy4y1S7dB/
  helloacm: https://helloacm.com/teaching-kids-programming-check-a-valid-parenthese-string/
  leetcode: https://leetcode.com/problems/valid-parentheses/
  related: [25, 24, 209]
---

The last bracket opened must be the first one closed.

Reading `([)]`, push the two opening symbols. The next symbol is `)`, but the [top of the stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) is `[`. No later character can repair the mismatch.

Reject a closing symbol when the stack is empty too. Finally test `(()`: it never closed the wrong bracket, so why must the final stack be checked?

For just one kind of bracket we can replace the stack with a depth counter. Test for a negative depth during the scan as well as a zero depth at the end.

```python
depth = 0
for ch in "(()":
    depth += 1 if ch == "(" else -1
print(depth)  # 1
```

Compare `([])` with `([)]`. Both contain the same four symbols and reach the same maximum depth. At the third symbol only the top of the stack tells us which closing bracket is legal.
