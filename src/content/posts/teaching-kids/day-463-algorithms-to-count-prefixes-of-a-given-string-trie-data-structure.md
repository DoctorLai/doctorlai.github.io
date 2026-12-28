---
slug: teaching-kids-day-463-algorithms-to-count-prefixes-of-a-given-string-trie-data-structure
title: "Algorithms to Count Prefixes of a Given String (Trie Data Structure)"
description: "Many candidate prefixes can share the same path through a trie."
date: 2022-05-04
updated: 2026-12-28
tags: [Teaching Kids Programming, Tries, Prefix search, Strings, Word counting]
lesson:
  day: 463
  titleZh: "计算给定字符串前缀的算法(Trie 数据结构)"
  seconds: 510
  youtube: "rAvW6RDBe-s"
  bilibili: https://www.bilibili.com/video/BV1h44y1u7pD/
  xigua: https://www.ixigua.com/7094152719312781831
  helloacm: https://helloacm.com/teaching-kids-programming-count-prefixes-of-a-given-string-trie/
  leetcode: https://leetcode.com/problems/count-prefixes-of-a-given-string/
  related: [112, 415, 384]
---

Many candidate prefixes can share the same path through a trie.

Insert `a`, `ab`, `abc` and `b`. Walking the query `abcd` follows three word endings before the missing d edge. All three are prefixes, while `b` is not.

If the input contains repeated words, store a count at each terminal node. A boolean marker would lose their [multiplicity](/posts/teaching-kids-day-251-implement-the-counter-method-in-python).

If there is only one query, a loop over `startswith` may be all we need. A trie earns its construction cost when we share it across many queries with [common prefixes](/posts/teaching-kids-day-187-longest-common-prefix-algorithm).

```python
words = ["a", "ab", "abc", "b"]
print(sum("abcd".startswith(w) for w in words))  # 3
```

In the query `apples`, the words `app` and `apple` both count. Reaching a terminal node should add to the answer without ending the walk, because a longer prefix may still follow.
