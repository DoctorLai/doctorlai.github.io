---
slug: teaching-kids-day-609-algorithms-to-minimize-string-length-hash-set
title: "Algorithms to Minimize String Length (Hash Set)"
description: "Why is the shortest possible result just the number of different letters?"
date: 2023-07-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Distinct characters, Hash sets]
lesson:
  day: 609
  titleZh: "最小化字符串长度的算法(哈希表)"
  seconds: 501
  youtube: "zkOe7n7TxRo"
  bilibili: https://www.bilibili.com/video/BV1uX4y1i7pa/
  xigua: https://www.ixigua.com/7252470657538064899
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-minimize-string-length-hash-set/
  leetcode: https://leetcode.com/problems/minimize-string-length/
  related: [6, 293]
---

Why is the shortest possible result just the number of different letters?

A move keeps the selected character while removing matching neighbours of that kind. It can reduce the number of copies but never erase the last one. In `abaca`, at least a, b and c must survive.

Choosing repeated letters until no duplicates remain reaches that lower bound. A set supplies the length without simulating the moves.

Each surviving letter needs a different place in the answer. This gives a quick way to check examples with a [long run of a single letter](/posts/teaching-kids-day-318-run-length-encoding-compression-algorithm) and examples with no repeats at all.

```python
words = ["abaca", "aaaaa", "abcde"]
print([len(set(word)) for word in words])  # [3, 1, 5]
```

Suppose the counts are four a's, two b's and one c. Every deletion needs another copy of the same letter, so the last a, b and c cannot disappear. We can remove the extras until exactly three characters remain.
