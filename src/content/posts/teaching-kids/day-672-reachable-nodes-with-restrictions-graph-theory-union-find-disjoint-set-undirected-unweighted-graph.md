---
slug: teaching-kids-day-672-reachable-nodes-with-restrictions-graph-theory-union-find-disjoint-set-undirected-unweighted-graph
title: "Reachable Nodes With Restrictions (Graph Theory, Union Find, Disjoint Set, Undirected/Unweighted Graph)"
description: "We can answer a reachability question by joining only the permitted edges."
date: 2024-03-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Reachability, Union-find, Restricted vertices]
lesson:
  day: 672
  titleZh: "图论: 有限制的访问节点数(并查集算法/无向/无权图)"
  seconds: 740
  youtube: "Eoe4IeslJcA"
  bilibili: https://www.bilibili.com/video/BV16J4m177q6/
  xigua: https://www.ixigua.com/7350337791789630004
  helloacm: https://helloacm.com/teaching-kids-programming-reachable-nodes-with-restrictions-graph-theory-union-find-disjoint-set-undirected-unweighted-graph/
  leetcode: https://leetcode.com/problems/reachable-nodes-with-restrictions/
  related: [671, 670, 673]
---

We can answer a reachability question by joining only the permitted edges.

For edges `(0, 1)`, `(1, 2)` and `(0, 3)`, restricting 1 removes the first two edges from consideration. A union of 0 and 3 leaves a component of size two.

Read the size at the representative of 0. Counting all unrestricted vertices would incorrectly include the stranded vertex 2.

The choices of representative in a disjoint set do not have to match the starting labels. If 0 is attached under 3, the group size now belongs to 3. Follow the [representative links](/posts/teaching-kids-day-269-disjoint-set-find-if-path-exists-in-graph-via-union-find) before reading it.

Two allowed vertices may still belong to different groups. Before joining an edge, check **both** endpoints. Testing only the first would make the answer depend on which way the same [undirected edge](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) was written.
