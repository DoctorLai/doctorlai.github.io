---
slug: teaching-kids-day-112-python-implementation-of-trie-data-structure-prefix-tree
title: "Python Implementation of Trie Data Structure (Prefix Tree)"
description: "A trie shares the work of spelling words with the same prefix."
date: 2021-03-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Tries, Prefix search, Strings, Python]
lesson:
  day: 112
  titleZh: "数据结构Trie(前缀树/字典树)的Python实现"
  seconds: 1682
  youtube: "00vRXic9YLI"
  bilibili: https://www.bilibili.com/video/BV1hZ4y1P7At/
  helloacm: https://helloacm.com/teaching-kids-programming-python-implementation-of-trie-data-structure-prefix-tree/
  practice: https://leetcode.com/problems/implement-trie-prefix-tree/
  related: [463, 384, 187]
---

A trie shares the work of spelling words with the same prefix.

Insert `car`, `cart` and `cat`. The first two edges are shared. One branch ends at r and continues to t, while the other goes straight to t.

Mark the end of every complete word. Without that mark, searching for `ca` would confuse reaching a [valid prefix](/posts/teaching-kids-day-415-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm) with finding a word.

A word-ending mark also helps when deleting a key. Removing `car` should clear its mark but keep the three edges leading to `cart`. Only an unused suffix can safely be discarded.

The prefix and word tests can share a walk. After inserting only `train`, following `t`, `r`, `a` succeeds. The prefix test stops there, but the word test still needs an end mark at that node.
