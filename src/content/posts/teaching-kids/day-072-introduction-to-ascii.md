---
slug: teaching-kids-day-72-introduction-to-ascii
title: "Introduction to ASCII"
description: "A letter and the number used to represent it are different things."
date: 2021-01-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, ASCII, Character encoding, Code points]
lesson:
  day: 72
  titleZh: "ASCII简介"
  seconds: 607
  youtube: "cNy8iWpe9YY"
  bilibili: https://www.bilibili.com/video/BV1ct4y1B7GP/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-ascii/
  practice: https://leetcode.com/problems/to-lower-case/
  related: [249, 192, 599]
---

A letter and the number used to represent it are different things.

In ASCII, `ord('A')` is 65 and `ord('a')` is 97. Adding 32 and calling `chr` converts an uppercase English letter to lowercase.

Check the range before adding. Applying the same arithmetic to `!` would produce `A`. Try a non-ASCII letter too: Python's character set is much larger than ASCII.

The range test keeps the conversion local to uppercase English letters. Notice how the digit and punctuation pass through without change.

```python
text = "A2Z!"
print("".join(chr(ord(c) + 32) if "A" <= c <= "Z" else c for c in text))  # a2z!
```

Lowercase letters keep the same order as their [uppercase partners](/posts/teaching-kids-day-489-greatest-english-letter-in-upper-and-lower-case). The offset from A to D is three, so adding three to the code for a gives d. This also works without memorising the numeric codes.
