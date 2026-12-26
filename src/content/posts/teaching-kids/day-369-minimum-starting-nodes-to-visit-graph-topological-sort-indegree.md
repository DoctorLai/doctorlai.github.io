---
slug: teaching-kids-day-369-minimum-starting-nodes-to-visit-graph-topological-sort-indegree
title: "Minimum Starting Nodes to Visit Graph (Topological Sort, Indegree)"
description: "Which vertices in a directed acyclic graph must be starting points?"
date: 2021-12-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed acyclic graphs, Topological sorting, Indegree]
lesson:
  day: 369
  titleZh: "访问图的最少起始节点(拓扑排序、入度)"
  seconds: 677
  youtube: "J7fLSGFFfkM"
  bilibili: https://www.bilibili.com/video/BV1KM4y1w7iB/
  xigua: https://www.ixigua.com/7044976657282630152
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-starting-nodes-to-visit-graph-topological-sort-indegree/
  practice: https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/
  related: [370, 649, 648]
---

Which vertices in a directed acyclic graph must be starting points?

With arrows `A → C`, `B → C` and `C → D`, neither A nor B has an incoming edge. No other starting point can reach them, so both are required.

Every other vertex can be traced backwards to such a source because [the graph has no cycles](/posts/teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs). Count incoming edges to find the complete answer.

A [destination set](/posts/teaching-kids-day-153-find-root-of-n-ary-tree-using-hash-set) is enough when we only care whether the incoming count is zero. Include all the vertices in the starting set, even those that occur in no edge.

```python
edges = [("A", "C"), ("B", "C"), ("C", "D")]
incoming = {v for _, v in edges}
print(sorted(set("ABCD") - incoming))  # ['A', 'B']
```

A directed cycle shows why the promise matters. In `A → B → C → A`, every vertex has an incoming edge. The rule would choose no start, yet starting at any one vertex would visit all three.
