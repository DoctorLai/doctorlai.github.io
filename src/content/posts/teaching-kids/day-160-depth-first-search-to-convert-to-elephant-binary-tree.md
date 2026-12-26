---
slug: teaching-kids-day-160-depth-first-search-to-convert-to-elephant-binary-tree
title: "Depth First Search to Convert to Elephant Binary Tree"
description: "How can each tree node remember the weight of everything below it?"
date: 2021-04-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Subtree sums, Depth-first search, Tree transformation]
lesson:
  day: 160
  titleZh: "深度优先算法转换成大象二叉树"
  seconds: 675
  youtube: "ARx0vL51L7M"
  bilibili: https://www.bilibili.com/video/BV1PV411n7dk/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-convert-to-elephant-binary-tree/
  practice: https://leetcode.com/problems/most-frequent-subtree-sum/
  related: [173, 149]
---

How can each tree node remember the weight of everything below it?

In an elephant tree, each new value is the original sum of its subtree. A root 3 above leaves 2 and 5 becomes 10, while the leaves stay unchanged.

Perform the updates [after visiting the children](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms). Their new values are already the complete sums we need, so adding the grandchildren separately would count them twice.

The transformed root provides a useful check: it must contain the sum of all the original values. Applying the transformation twice will generally change the result because the second walk starts with the totals from the first.

The same walk can count repeated subtree sums. A root worth 2 with two leaves worth 3 gives totals 3, 3 and 8. Recording one tally per completed node makes 3 the [most frequent sum](/posts/teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number).
