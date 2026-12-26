---
slug: teaching-kids-day-454-longest-palindrome-string-from-set-of-characters
title: "Longest Palindrome String From Set of Characters"
description: "A palindrome can use every available pair of identical letters."
date: 2022-04-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Palindromes, Frequency counting, Character pairs]
lesson:
  day: 454
  titleZh: "从给定字符集中构建最长回文字符串"
  seconds: 781
  youtube: "x2jsjPLr1bY"
  bilibili: https://www.bilibili.com/video/BV18u411k7ph/
  xigua: https://www.ixigua.com/7089907432381481485
  helloacm: https://helloacm.com/teaching-kids-programming-longest-palindrome-string-from-set-of-characters/
  leetcode: https://leetcode.com/problems/longest-palindrome/
  related: [45, 127]
---

A palindrome can use every available pair of identical letters.

For `aaabbc`, the pairs aa and bb fill two [mirrored positions](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome) apiece. Either the spare a or the c can occupy the centre, making the maximum length five.

Add the largest even contribution from each count, then add just one if any count is odd. More than one spare letter cannot fit in the middle.

Two odd counts can supply two sets of pairs but still only one centre. Here the spare c could replace the centre a without changing the length.

```python
from collections import Counter
counts = Counter("aaabbc").values()
pairs = sum(n // 2 for n in counts)
centre = any(n % 2 for n in counts)
print(2 * pairs + int(centre))  # 5
```

The length does not depend on how we arrange the pairs. Count every even portion of a [frequency](/posts/teaching-kids-day-251-implement-the-counter-method-in-python), then add one if any letter remains. With only distinct letters the longest answer has length one.
