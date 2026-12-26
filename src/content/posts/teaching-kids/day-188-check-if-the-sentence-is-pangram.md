---
slug: teaching-kids-day-188-check-if-the-sentence-is-pangram
title: "Check if the Sentence Is Pangram"
description: "How can we prove that a sentence contains every English letter?"
date: 2021-05-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Pangrams, Hash sets, Strings]
lesson:
  day: 188
  titleZh: "判别是否是Pangram字符串"
  seconds: 646
  youtube: "qkvXNFjbtmE"
  bilibili: https://www.bilibili.com/video/BV1L5411g7Eq/
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-the-sentence-is-pangram/
  leetcode: https://leetcode.com/problems/check-if-the-sentence-is-pangram/
  related: [423, 489]
---

How can we prove that a sentence contains every English letter?

Insert the lowercase letters of `the quick brown fox jumps over the lazy dog` into a set. Repeated letters occupy no extra positions. After filtering to a through z, a [set of size 26](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) is sufficient.

Without filtering, spaces or punctuation could take the place of a missing letter in the count.

Instead of returning a boolean, we can have the program tell us [which letters are missing](/posts/teaching-kids-day-626-two-algorithms-to-find-all-numbers-disappeared-in-an-array-hash-set). That makes it easier to repair a near-pangram.

```python
from string import ascii_lowercase
sentence = "The quick brown fox jumps over the lazy do"
print(sorted(set(ascii_lowercase) - set(sentence.lower())))  # ['g']
```

A sentence of exactly 26 letters can be a pangram only if every letter appears once. A longer sentence may repeat a letter, which is why counting characters alone cannot certify a pangram.
