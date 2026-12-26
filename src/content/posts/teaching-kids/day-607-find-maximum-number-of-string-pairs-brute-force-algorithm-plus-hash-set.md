---
slug: teaching-kids-day-607-find-maximum-number-of-string-pairs-brute-force-algorithm-plus-hash-set
title: "Find Maximum Number of String Pairs (Brute Force Algorithm + Hash Set)"
description: "A reversed word tells us exactly which earlier partner to seek."
date: 2023-06-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, String reversal, Hash sets, Pair counting]
lesson:
  day: 607
  titleZh: "查找最大字符串对数(暴力穷举算法+哈希集)"
  seconds: 791
  youtube: "193TKVKgaJo"
  bilibili: https://www.bilibili.com/video/BV1aM4y177NS/
  xigua: https://www.ixigua.com/7251170381409878531
  helloacm: https://helloacm.com/teaching-kids-programming-find-maximum-number-of-string-pairs-brute-force-algorithm-hash-set/
  leetcode: https://leetcode.com/problems/find-maximum-number-of-string-pairs/
  related: [608, 675]
---

A reversed word tells us exactly which earlier partner to seek.

Read the distinct two-letter words `ab`, `cd`, `ba` and `ef`. On seeing `ba`, its reverse `ab` is [already in the set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). That completes one pair.

Check before inserting the new word. Otherwise a word such as `aa` could accidentally be counted as its own partner.

The order of the two letters matters while searching. Store the spelling we have seen and look up its reverse, rather than sorting the letters and losing the direction of the match.

```python
seen = set()
pairs = 0
for word in ["ab", "cd", "ba", "ef"]:
    pairs += word[::-1] in seen
    seen.add(word)
print(pairs)  # 1
```

A two-letter word made from identical letters is [its own reverse](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome). Looking up the reverse before adding the current word stops a lone `aa` from matching itself.
