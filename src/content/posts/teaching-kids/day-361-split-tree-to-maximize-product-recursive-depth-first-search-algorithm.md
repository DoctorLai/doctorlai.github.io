---
slug: teaching-kids-day-361-split-tree-to-maximize-product-recursive-depth-first-search-algorithm
title: "Split Tree to Maximize Product (Recursive Depth First Search Algorithm)"
description: "One cut turns a tree into two pieces whose sums always add to the same total."
date: 2021-12-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree partitioning, Subtree sums, Maximum product]
lesson:
  day: 361
  titleZh: "拆分二叉树的最大和乘积(递归深度优先算法)"
  seconds: 1341
  youtube: "Ls1vT4aoUYM"
  bilibili: https://www.bilibili.com/video/BV1fZ4y197E2/
  xigua: https://www.ixigua.com/7042037481591538206
  helloacm: https://helloacm.com/teaching-kids-programming-split-tree-to-maximize-product-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/maximum-product-of-splitted-binary-tree
  related: [272, 149]
---

One cut turns a tree into two pieces whose sums always add to the same total.

For total 18, cutting off a subtree worth 5 gives `5 × 13 = 65`. A subtree worth 8 gives `8 × 10 = 80`. Compute the total once and collect subtree sums in [postorder](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms).

Compare the full products before taking any required remainder. Reducing them first could change which cut wins.

Write the smaller piece as `9 - d` and the other as `9 + d`. Their product is `81 - d²`, so the best available cut is the one that gets closest to an even split. The tree may not offer a cut worth exactly 9.

On a chain with values 2, 3 and 5, the two cuts produce `2 × 8` and `5 × 5`. The best cut sits beside the 5. Removing the root itself would produce no second tree.
