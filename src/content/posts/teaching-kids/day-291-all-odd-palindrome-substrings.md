---
slug: teaching-kids-day-291-all-odd-palindrome-substrings
title: "All Odd Palindrome Substrings"
description: "Can a long even palindrome exist without an equal adjacent pair?"
date: 2021-09-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Palindromes, Substrings, Parity]
lesson:
  day: 291
  titleZh: "所有奇数回文子串"
  seconds: 1303
  youtube: "srN-pjYhTL8"
  bilibili: https://www.bilibili.com/video/BV1nq4y1o7Uq/
  helloacm: https://helloacm.com/teaching-kids-programming-all-odd-palindrome-substrings/
  practice: https://leetcode.com/problems/palindromic-substrings/
  related: [110, 456]
---

Can a long even palindrome exist without an equal adjacent pair?

Its two middle characters must [mirror each other](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome). Conversely, two equal neighbours already form a palindrome of length two. So checking whether all palindromic substrings have odd length takes only one pass over [adjacent pairs](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield).

Compare `ababa` with `abba`. There is no need to enumerate every odd palindrome.

Instead of building every palindrome, compare neighbouring letters once. A word with fewer than two letters has no equal adjacent pair to disprove the claim.

```python
from itertools import pairwise


def only_odd(s):
    return all(a != b for a, b in pairwise(s))


print(only_odd("ababa"), only_odd("abba"))  # True False
```

The counting exercise asks for more information than this yes-or-no test. In `aba` every palindrome has odd length, but there are four occurrences: the three letters separately and the complete word.
