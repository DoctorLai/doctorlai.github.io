---
slug: teaching-kids-day-604-algorithms-to-compute-the-minimum-string-length-after-removing-substrings-brute-force-plus-stack
title: "Algorithms to Compute the Minimum String Length After Removing Substrings (Brute Force + Stack)"
description: "Removing one adjacent pattern can create another across the gap."
date: 2023-06-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Strings, Substring removal, Stacks]
lesson:
  day: 604
  titleZh: "删除子字符串后的最小字符串长度(穷举暴力+堆栈)"
  seconds: 933
  youtube: "NAG__hG6eug"
  bilibili: https://www.bilibili.com/video/BV1YP411v7Sd/
  xigua: https://www.ixigua.com/7248246813365535287
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-minimum-string-length-after-removing-substrings-brute-force-stack/
  leetcode: https://leetcode.com/problems/minimum-string-length-after-removing-substrings/
  related: [109, 690, 23]
---

Removing one adjacent pattern can create another across the gap.

For `ACDB`, removing `CD` exposes `AB`, which can also disappear. A scan that simply skips the original matches would leave two letters unnecessarily.

Keep the surviving prefix on a [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack). When the arriving letter completes an allowed pair with the top, pop that top instead of pushing the new letter.

The final stack is the part of the string that survived every deletion. We never need to move backwards through the input to examine a newly formed pair.

```python
stack = []
for c in "ACDB":
    if stack and stack[-1] + c in ("AB", "CD"):
        stack.pop()
    else:
        stack.append(c)
print(len(stack))  # 0
```

For `AABB`, the first B removes the second A. The final B can now remove the first A. The stack length goes 1, 2, 1, 0, so the answer is zero without a second scan.
