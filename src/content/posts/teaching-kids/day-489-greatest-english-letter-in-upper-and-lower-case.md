---
slug: teaching-kids-day-489-greatest-english-letter-in-upper-and-lower-case
title: "Greatest English Letter in Upper and Lower Case"
description: "We want the largest letter that appears in both cases, not simply the largest character code."
date: 2022-06-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Character case, Strings, Hash sets]
lesson:
  day: 489
  titleZh: "大写和小写都出现的最大英文字母"
  seconds: 642
  youtube: "NSzkbu_CZpo"
  bilibili: https://www.bilibili.com/video/BV173411u7QN/
  xigua: https://www.ixigua.com/7112097847289643528
  helloacm: https://helloacm.com/teaching-kids-programming-greatest-english-letter-in-upper-and-lower-case/
  leetcode: https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/
  related: [188, 72]
---

We want the largest letter that appears in both cases, not simply the largest character code.

In `aAbBC`, C has no lowercase partner, while a and b both occur in two forms. The answer is B.

[Build a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) and inspect uppercase letters from Z downwards, testing both cases. Do not lowercase the whole input first, or the evidence that both forms occurred will disappear.

Checking from Z downwards avoids collecting and sorting the qualifying letters. The first success already has the greatest possible rank.

```python
from string import ascii_uppercase
letters = set("aAbBC")
pairs = (c for c in reversed(ascii_uppercase) if {c, c.lower()} <= letters)
print(next(pairs, ""))  # B
```

A set built after converting the whole input to lowercase cannot distinguish `aA` from `aa`. Keep the original spellings until both membership tests are complete.
