---
slug: teaching-kids-day-651-pseudo-palindromic-paths-in-a-binary-tree-recursive-depth-first-search-algorithm
title: "Pseudo-Palindromic Paths in a Binary Tree (Recursive Depth First Search Algorithm)"
description: "A tree path can be rearranged into a palindrome when at most one digit count is odd."
date: 2023-11-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary trees, Palindromes, Depth-first search]
lesson:
  day: 651
  titleZh: "二叉树中的伪回文路径(递归深度优先搜索算法)"
  seconds: 1513
  youtube: "mzjUiDysLrY"
  bilibili: https://www.bilibili.com/video/BV1oe41167kb/
  xigua: https://www.ixigua.com/7315081666727412234
  helloacm: https://helloacm.com/teaching-kids-programming-pseudo-palindromic-paths-in-a-binary-tree-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/
  related: [654, 45, 526]
---

A tree path can be rearranged into a palindrome when at most one digit count is odd.

Toggle the bit for each digit on a root-to-leaf walk. Along `2 → 3 → 2`, the two toggles for 2 cancel, leaving just the bit for 3.

At a leaf test `mask & (mask - 1)` for zero. Give each branch its own mask so a sibling's digits cannot affect the result.

A mask of zero is another success: every count is even, so there is no need for a middle digit. Checking for [exactly one set bit](/posts/teaching-kids-day-75-algorithms-of-power-of-two) would miss every even-length path of that kind.

```python
mask = 0
for digit in [2, 3, 3, 2]:
    mask ^= 1 << digit
print(mask, mask.bit_count() <= 1)  # 0 True
```

A path labelled `2, 3, 3` is not itself a [palindrome](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome). It qualifies because we can rearrange it as `3, 2, 3`. The single odd count tells us which digit must go in the middle.
