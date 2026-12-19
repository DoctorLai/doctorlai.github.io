---
slug: teaching-kids-day-24-min-number-of-brackets-needed-to-make-a-valid-parenthese-string
title: "Min Number of Brackets Needed to Make a Valid Parenthese String"
description: "An unmatched closing parenthesis tells us exactly when an insertion is unavoidable."
date: 2020-12-13
tags: [Teaching Kids Programming, Stacks and queues]
lesson:
  day: 24
  titleZh: "修复括号字符串算法"
  seconds: 500
  youtube: "X163qQu8IyM"
  bilibili: https://www.bilibili.com/video/BV1F5411V7M2/
  helloacm: https://helloacm.com/teaching-kids-programming-minimal-number-of-brackets-needed-to-make-a-valid-parenthese-string/
  practice: https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/
---

An unmatched closing parenthesis tells us exactly when an insertion is unavoidable.

Scan `())(` with a counter of unmatched opens. The second close has nothing to match, so insert an opening parenthesis before it. At the end one open remains and needs a closing partner.

The two repairs cost two insertions. A final balance of zero alone would have missed both errors.

Keep two counters: opens still available and repairs already forced. They correspond to insertions at different points in the string.

```python
opens = repairs = 0
for ch in "())(":
    if ch == "(":
        opens += 1
    elif opens:
        opens -= 1
    else:
        repairs += 1
print(repairs + opens)  # 2
```
