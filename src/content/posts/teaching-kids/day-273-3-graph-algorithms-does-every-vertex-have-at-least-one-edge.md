---
slug: teaching-kids-day-273-3-graph-algorithms-does-every-vertex-have-at-least-one-edge
title: "3 Graph Algorithms: Does Every Vertex Have at least One Edge?"
description: "Does everyone having a neighbour imply that everyone is connected?"
date: 2021-08-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Isolated vertices, Vertex degree, Connectivity]
lesson:
  day: 273
  titleZh: "图中每个顶点是否至少有一条边? (三种算法)"
  seconds: 1042
  youtube: "EtcfT6fkfh8"
  bilibili: https://www.bilibili.com/video/BV1My4y1G7ji/
  helloacm: https://helloacm.com/teaching-kids-programming-three-graph-algorithms-does-every-vertex-have-at-least-one-edge-in-graph/
  practice: https://leetcode.com/problems/find-the-town-judge/
  related: [618, 128]
---

Does everyone having a neighbour imply that everyone is connected?

In a group of four, pair 0 with 1 and 2 with 3. Everyone has a friend, yet the graph has two components. To check the weaker condition, collect every endpoint and [compare with the full set](/posts/teaching-kids-day-626-two-algorithms-to-find-all-numbers-disappeared-in-an-array-hash-set) of people.

An [adjacency list](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) or an array of degrees works too. Remember people absent from every edge.

A set of endpoint labels is enough if all the labels are valid. Counting just the number of edges would fail because several edges might involve the very same people.

```python
edges = [(0, 1), (2, 3)]
seen = {person for edge in edges for person in edge}
print(set(range(4)) - seen, set(range(5)) - seen)  # set() {4}
```

For the town judge exercise, the direction of an edge matters. Count arrows in and out separately. The judge must have an incoming arrow from every other person and no outgoing arrows.
