---
slug: teaching-kids-day-644-algorithm-to-generate-a-string-with-characters-that-have-odd-counts
title: "Algorithm to Generate a String With Characters That Have Odd Counts"
description: "An odd length and an even length need slightly different string constructions."
date: 2023-11-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Strings, Frequency counting, Parity]
lesson:
  day: 644
  titleZh: "生成包含奇数个字符的字符串算法"
  seconds: 501
  youtube: "HMxpmqZQbmw"
  bilibili: https://www.bilibili.com/video/BV1hN411u7c3/
  xigua: https://www.ixigua.com/7302118239968952851
  helloacm: https://helloacm.com/teaching-kids-programming-generate-a-string-with-characters-that-have-odd-counts/
  leetcode: https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/
  related: [45, 214]
---

An odd length and an even length need slightly different string constructions.

For length five, `aaaaa` already gives every used letter an odd count. For length six, use `aaaaab`: the two counts are five and one.

In general, an even total needs an [even number of odd contributions](/posts/teaching-kids-day-618-math-proof-of-the-number-of-odd-degree-vertices-in-a-graph-is-even). There is no requirement to use every letter of the alphabet.

The same construction handles a requested length of one. For even lengths, replacing just the last a with b changes both counts from even to odd.

```python
def make_word(n):
    return "a" * n if n % 2 else "a" * (n - 1) + "b"


print(make_word(1), make_word(5), make_word(6))  # a aaaaa aaaaab
```

Adding two copies of an existing letter keeps its count odd. Starting with `a` for odd lengths or `ab` for even lengths, we can build every longer example of the same parity in steps of two.
