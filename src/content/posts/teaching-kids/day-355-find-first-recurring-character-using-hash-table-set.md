---
slug: teaching-kids-day-355-find-first-recurring-character-using-hash-table-set
title: "Find First Recurring Character using Hash Table/Set"
description: "The first character to repeat need not be the first character in the string."
date: 2021-12-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Repeated characters, Hash sets]
lesson:
  day: 355
  titleZh: "使用哈希表/集合查找第一个重复出现的字符"
  seconds: 352
  youtube: "1FHBGzpgMeM"
  bilibili: https://www.bilibili.com/video/BV1LY411x7ip/
  xigua: https://www.ixigua.com/7039812594432999966
  helloacm: https://helloacm.com/teaching-kids-programming-find-first-recurring-character-using-hash-table-set/
  practice: https://leetcode.com/problems/contains-duplicate/
  related: [335, 221]
---

The first character to repeat need not be the first character in the string.

In `abccba`, c is the first character encountered twice, although a was read first. Keep a [set of earlier characters](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) and return immediately when membership succeeds.

A [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) built from the entire string would tell us which characters repeat, but we would still need their order of arrival.

A left-to-right scan answers the first-repeat question immediately. It also returns a useful position, the index at which we first have enough information to decide.

```python
seen = set()
for i, c in enumerate("abccba"):
    if c in seen:
        break
    seen.add(c)
print(i, c)  # 3 c
```

The first repeated letter and the earliest letter that eventually repeats can differ. In `abbca`, b repeats at index 2, while a started earlier but has to wait until index 4 for its second appearance.
