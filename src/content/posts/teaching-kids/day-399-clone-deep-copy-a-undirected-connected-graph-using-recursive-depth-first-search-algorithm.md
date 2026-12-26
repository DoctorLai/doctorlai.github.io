---
slug: teaching-kids-day-399-clone-deep-copy-a-undirected-connected-graph-using-recursive-depth-first-search-algorithm
title: "Clone (Deep Copy) a Undirected Connected Graph using Recursive Depth First Search Algorithm"
description: "Why must a graph clone be recorded before cloning its neighbours?"
date: 2022-02-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Graph cloning, Depth-first search, Hash tables]
lesson:
  day: 399
  titleZh: "递归深度优先搜索算法(DFS)克隆(深度拷贝)无向联结图"
  seconds: 1146
  youtube: "5H5VNOu7seQ"
  bilibili: https://www.bilibili.com/video/BV1CP4y1A7U3/
  xigua: https://www.ixigua.com/7060624247026090527
  helloacm: https://helloacm.com/teaching-kids-programming-clone-deep-copy-a-undirected-connected-graph-using-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/clone-graph/
  related: [400]
---

Why must a graph clone be recorded before cloning its neighbours?

Take two vertices A and B connected in both directions. While copying A, the recursive call for B immediately encounters A again. A map from original vertices to new vertices can return the copy already under construction.

Insert the empty clone first, then populate its neighbour list. Test that changing a cloned label [leaves the original untouched](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python).

Consider two distinct vertices that both carry the label A. If the map uses the label as its key, those vertices collapse into one. Use the [original node's identity](/posts/teaching-kids-day-472-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree-via-recursive-depth-first-search-algorithm) to preserve the structure.

Draw the cycle `A–B–D–C–A`. From A we can reach D through either B or C. Both routes in the clone must reach the **same** copy of D. Creating a separate D for each route would break the cycle.
