---
slug: teaching-kids-day-242-maximum-number-of-words-you-can-type
title: "Maximum Number of Words You Can Type"
description: "One broken key is enough to make a whole word impossible to type."
date: 2021-07-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Broken keyboard, Strings, Hash sets]
lesson:
  day: 242
  titleZh: "可以敲的最多单词数"
  seconds: 615
  youtube: "IhkDvq2jI0s"
  bilibili: https://www.bilibili.com/video/BV1kg411M7hz/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-number-of-words-you-can-type/
  leetcode: https://leetcode.com/problems/maximum-number-of-words-you-can-type/
  related: [423, 323]
---

One broken key is enough to make a whole word impossible to type.

If the letter r is unavailable, `blue sky red kite` still contains three usable words. Keep the broken keys in a set and stop checking a word at its first forbidden letter.

An alternative is to intersect each word's character set with the broken set. What does an [empty intersection](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) tell us?

The set method reads almost like the question. A word is usable when its letters and the broken keys have nothing in common.

```python
broken = set("r")
words = "blue sky red kite".split()
print([w for w in words if broken.isdisjoint(w)])  # ['blue', 'sky', 'kite']
```

Count usable words by position. If `red` appears twice and all three keys work, it contributes twice. A set is useful for the broken keys, but making a set of the words can lose part of the answer.
