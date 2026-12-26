---
slug: teaching-kids-day-45-palindrome-permutation-algorithm
title: "Palindrome Permutation Algorithm"
description: "Can we decide whether some rearrangement is a palindrome without trying the permutations?"
date: 2021-01-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Palindromes, Permutations, Frequency counting]
lesson:
  day: 45
  titleZh: "回文数排列算法"
  seconds: 846
  youtube: "9pw1YW-JTBM"
  bilibili: https://www.bilibili.com/video/BV1Yv411x7tf/
  helloacm: https://helloacm.com/teaching-kids-programming-palindrome-permutation-algorithm/
  practice: https://leetcode.com/problems/palindrome-permutation/
  related: [127, 454, 647]
---

Can we decide whether some rearrangement is a palindrome without [trying the permutations](/posts/teaching-kids-day-111-recursive-permutation-algorithm)?

In `carrace`, the letters c, a and r occur in pairs. The single e can go in the middle, giving `racecar`. Each odd count needs the centre, and there is room for at most one.

Toggle each letter in a set as you scan. What does the set contain after the final character?

At the end the set contains exactly the letters with odd counts. The [symmetric difference](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) operation toggles a letter in or out.

```python
odd = set()
for letter in "carrace":
    odd.symmetric_difference_update({letter})
print(sorted(odd), len(odd) <= 1)  # ['e'] True
```

If the word has even length there is no middle position. The number of odd counts must also be even, so the rule allowing at most one odd count automatically forces it to be zero.
