---
slug: teaching-kids-day-25-enhanced-valid-parenthese-string-algorithm-using-a-stack
title: "Enhanced Valid Parentheses String Algorithm using a Stack"
description: "Can a stack tell us which closing bracket we expect next?"
date: 2020-12-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Bracket matching, Stacks, LIFO]
lesson:
  day: 25
  titleZh: "改进版的有效括号算法(堆栈)"
  seconds: 813
  youtube: "PmEvxk9vlLY"
  bilibili: https://www.bilibili.com/video/BV1KK411G7Dg/
  helloacm: https://helloacm.com/teaching-kids-programming-enhanced-valid-parenthese-string-algorithm-using-a-stack/
  practice: https://leetcode.com/problems/valid-parentheses/
  related: [23, 24]
---

Can a stack tell us which closing bracket we expect next?

On seeing `{` push `}`, and on seeing `[` push `]`. For `{[]}` the next two characters pop exactly those two predictions, [in reverse order](/posts/teaching-kids-day-4-reversing-a-list-using-stack). For `{[}]` the third character contradicts the top prediction.

A [separate count for each kind](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) of bracket would approve both strings. Draw the stack to see what the counts forgot.

Storing the expected closing symbols keeps the test for a match very short. Python's `or` stops before `pop()` if the stack is empty.

```python
def balanced(text):
    pairs = {"(": ")", "[": "]", "{": "}"}
    stack = []
    for ch in text:
        if ch in pairs:
            stack.append(pairs[ch])
        elif not stack or stack.pop() != ch:
            return False
    return not stack


print(balanced("{[]}"), balanced("{[}]"))  # True False
```

A useful error message can come from the same stack. Store the opening position alongside the expected closer. When a mismatch occurs, we can point to the opening bracket that still needs a partner.
