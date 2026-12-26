---
slug: teaching-kids-day-292-remove-consecutive-duplicates
title: "Remove Consecutive Duplicates"
description: "How many characters must go before every pair of neighbours is different?"
date: 2021-09-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Adjacent duplicates, Run lengths, Greedy algorithms]
lesson:
  day: 292
  titleZh: "删掉相邻重复字符"
  seconds: 653
  youtube: "S9GHbz010so"
  bilibili: https://www.bilibili.com/video/BV1xU4y1A7JS/
  helloacm: https://helloacm.com/teaching-kids-programming-remove-consecutive-duplicates/
  practice: https://leetcode.com/problems/delete-characters-to-make-fancy-string/
  related: [109, 326]
---

How many characters must go before every pair of neighbours is different?

Split `XXXYYX` into runs `XXX`, `YY` and `X`. Keep one from each to obtain `XYX`. Keeping two from a single run would leave identical neighbours.

A one-pass solution appends a character only when it differs from the last kept one. The original length minus the result length gives the deletion count.

Keep [each run's label](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string) and discard the iterator over its copies. The resulting string has one letter for each transition plus the initial letter, if there is one.

```python
from itertools import groupby
s = "XXXYYX"
short = "".join(key for key, _ in groupby(s))
print(short, len(s) - len(short))  # XYX 3
```

For the fancy-string exercise we may keep **two** copies per run. On `aaabb`, keeping one gives `ab`, while keeping two gives `aabb`. Only the third a has to go under the new rule.
