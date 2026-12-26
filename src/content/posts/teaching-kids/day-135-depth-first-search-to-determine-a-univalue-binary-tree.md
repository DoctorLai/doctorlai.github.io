---
slug: teaching-kids-day-135-depth-first-search-to-determine-a-univalue-binary-tree
title: "Depth First Search to Determine a Univalue Binary Tree"
description: "A tree has one common value if every edge joins equal values."
date: 2021-04-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Univalue trees]
lesson:
  day: 135
  titleZh: "深度优先算法检查是否是单值二叉树"
  seconds: 864
  youtube: "IO_oQXU6YDw"
  bilibili: https://www.bilibili.com/video/BV1N64y1S7Si/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithms-to-determine-a-univalue-binary-tree/
  practice: https://leetcode.com/problems/univalued-binary-tree/
  related: [117]
---

A tree has one common value if every edge joins equal values.

Check each existing child against its parent and recursively check the child's subtree. If every edge passes, equality travels along the whole path from the root to any leaf.

Draw a root with two matching children and a different grandchild. A test that checks only the first two edges misses the disagreement.

When testing on paper, label each edge with a tick if its endpoints agree. In a nonempty tree of `n` nodes, exactly `n - 1` ticks are needed for success.

A tree containing only its root needs zero comparisons. It passes because there is no second value to disagree with the first. This also gives a [stopping rule for the recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes) at each leaf.
