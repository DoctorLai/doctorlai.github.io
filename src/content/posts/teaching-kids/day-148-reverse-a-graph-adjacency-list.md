---
slug: teaching-kids-day-148-reverse-a-graph-adjacency-list
title: "Reverse a Graph (Adjacency List)"
description: "Reversing a directed graph exchanges the questions “where can I go?” and “who can reach me?”"
date: 2021-04-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed graphs, Graph reversal, Adjacency lists]
lesson:
  day: 148
  titleZh: "反转图(邻接列表)"
  seconds: 1192
  youtube: "PFWJLA_rtNc"
  bilibili: https://www.bilibili.com/video/BV1H5411c7ai/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-a-graph/
  practice: https://leetcode.com/problems/all-paths-from-source-to-target/
  related: [44, 267]
---

Reversing a directed graph exchanges the questions “where can I go?” and “who can reach me?”

For `A → B`, `A → C` and `B → C`, the reversed neighbours of C are A and B. Iterate through every original edge and append its source to the new list for its destination.

Create an empty list for every vertex first. Otherwise A, which now has no outgoing edges, might vanish.

Reversing the result again should restore all the original arrows. The order of neighbours may change, so compare the [edge sets](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) rather than the printed lists.

```python
graph = {"A": ["B", "C"], "B": ["C"], "C": []}
back = {v: [] for v in graph}
for u, neighbours in graph.items():
    for v in neighbours:
        back[v].append(u)
print(back["A"], back["C"])  # [] ['A', 'B']
```

A route from A to D becomes a route from D to A in the reversed graph. Starting a [search at D after reversal](/posts/teaching-kids-day-488-recursive-depth-first-search-graph-algorithm-to-determine-a-strongly-connected-component) finds every original starting point that could reach D.
