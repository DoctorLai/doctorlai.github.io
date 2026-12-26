---
slug: teaching-kids-day-690-using-stack-to-remove-digits-and-characters-on-the-left
title: "Using Stack to Remove Digits and Characters on the Left"
description: "A digit can cancel the nearest surviving letter to its left."
date: 2024-06-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Stacks, Strings, Character removal]
lesson:
  day: 690
  titleZh: "通过堆栈算法来移除字符串中的数字和其左边的字符"
  seconds: 487
  youtube: "cuuqBIsOz7g"
  bilibili: https://www.bilibili.com/video/BV1xM4m1y78n/
  xigua: https://www.ixigua.com/7397899959141401140
  weibo: https://weibo.com/1858482220/OqaEc8BEL
  helloacm: https://helloacm.com/teaching-kids-programming-using-stack-to-remove-digits-and-characters-on-the-left/
  leetcode: https://leetcode.com/problems/clear-digits/
  related: [109, 604, 460]
---

A digit can cancel the nearest surviving letter to its left.

For `ab3c4`, push a and b. The 3 removes b, then c arrives and the 4 removes c. Only a remains. The digits themselves are never pushed.

A stack records exactly the letters still available for cancellation. Test two adjacent digits to see why looking only at the previous input character fails.

Two consecutive digits can delete two letters [in reverse order](/posts/teaching-kids-day-4-reversing-a-list-using-stack). In `abc12` the first digit removes c and the second removes b, even though its immediate neighbour in the input is another digit.

```python
stack = []
for c in "abc12":
    if c.isdigit():
        stack.pop()
    else:
        stack.append(c)
print("".join(stack))  # a
```

A letter already removed cannot be used again. In `a1bc2`, the first digit removes a and the second removes c, leaving b. The stack always exposes the closest letter still available.
