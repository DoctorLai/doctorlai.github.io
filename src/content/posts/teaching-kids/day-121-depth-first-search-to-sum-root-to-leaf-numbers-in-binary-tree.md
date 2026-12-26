---
slug: teaching-kids-day-121-depth-first-search-to-sum-root-to-leaf-numbers-in-binary-tree
title: "Depth First Search to Sum Root to Leaf Numbers in Binary Tree"
description: "A depth-first traversal can build a number without assembling a string."
date: 2021-03-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Root-to-leaf paths]
lesson:
  day: 121
  titleZh: "深度优先算法求根节点到叶子数字之和"
  seconds: 605
  youtube: "ftAEQLoI0W0"
  bilibili: https://www.bilibili.com/video/BV15A411N78u/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-sum-the-root-to-leaf-numbers-in-binary-tree/
  leetcode: https://leetcode.com/problems/sum-root-to-leaf-numbers/
  related: [120, 526]
---

A depth-first traversal can build a number without assembling a string.

Carry the prefix down each edge. A 2 followed by 0 and 6 produces `2`, then `20`, then `206`. Return the number at a leaf and add the totals returned by the two branches.

If the root also has a leaf 3 on the right, the other number is 23. The shared 2 belongs in both numbers.

Keep the running number local to each [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes). Returning from the left branch should bring us back to the parent's prefix, not to the number we just finished at the leaf.

A parent with just one child is a useful test. For a root 2 with a single leaf 7, the answer is 27. Counting the missing branch as a finished path would add a spurious 2.
