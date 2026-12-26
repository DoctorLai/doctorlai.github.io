---
slug: teaching-kids-day-217-bfs-algorithm-to-check-if-two-binary-trees-are-same
title: "BFS Algorithm to Check If Two Binary Trees are Same"
description: "A queue of node pairs keeps two tree traversals in step."
date: 2021-06-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Tree equality]
lesson:
  day: 217
  titleZh: "广度优先算法判断两二叉树是否相等"
  seconds: 1334
  youtube: "GCYZZIbVsoM"
  bilibili: https://www.bilibili.com/video/BV1uV411x7Yr/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-check-if-two-binary-trees-are-same/
  leetcode: https://leetcode.com/problems/same-tree/
  related: [216, 560]
---

A queue of node pairs keeps two tree traversals in step.

Begin with the two roots. When a pair agrees, enqueue their left children as one pair and their right children as another. Two missing children need no more work; one missing child is a mismatch.

Never discard empty positions independently from the two queues. That could align nodes that belong on opposite sides.

A useful early exit occurs when one root is missing and the other is present. For two missing roots, the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) has no more pairs to inspect and the result should be true.

Enqueue left with left and right with right, including missing partners. Filtering out empty children separately can turn a lone left child in one tree and a lone right child in the other into a false match.
