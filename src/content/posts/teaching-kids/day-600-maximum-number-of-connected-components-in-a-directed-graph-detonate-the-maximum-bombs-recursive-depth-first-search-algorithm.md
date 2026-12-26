---
slug: teaching-kids-day-600-maximum-number-of-connected-components-in-a-directed-graph-detonate-the-maximum-bombs-recursive-depth-first-search-algorithm
title: "Maximum Number of Connected Components in a Directed Graph (Detonate the Maximum Bombs) - Recursive Depth First Search Algorithm"
description: "A directed chain reaction is a reachability question, not a count of undirected components."
date: 2023-06-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed graphs, Reachability, Depth-first search]
lesson:
  day: 600
  titleZh: "有向图中连通分量的最大数量(引爆最多炸弹)-递归深度优先搜索算法"
  seconds: 1100
  youtube: "44xDNaZXxRc"
  bilibili: https://www.bilibili.com/video/BV1Nu4y1f711/
  xigua: https://www.ixigua.com/7242807661681443343
  helloacm: https://helloacm.com/teaching-kids-programming-max-number-of-connected-components-in-a-directed-graph-detonate-the-maximum-bombs/
  leetcode: https://leetcode.com/problems/detonate-the-maximum-bombs/
  related: [601, 488]
---

A directed chain reaction is a reachability question, not a count of undirected components.

Imagine three lights with rules `A → B` and `B → C`. Starting at A lights all three; starting at C lights only one. A [recursive traversal](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) marks each light the first time it is reached.

Run the search from each possible starting point with fresh marks. The largest visited count is the answer.

Suppose two branches from A both lead to C. Adding their reachability counts separately would count C twice. A [visited set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) shared by the branches of this one search prevents the duplicate.

A vertex with no outgoing edges still reaches itself. In a graph of four isolated vertices the best starting point reaches one, which catches a count that begins only when following the first arrow.
