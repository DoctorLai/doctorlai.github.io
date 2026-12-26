---
slug: teaching-kids-day-673-reachable-nodes-with-restrictions-graph-theory-iterative-depth-first-search-algorithm-undirected-unweighted-graph
title: "Reachable Nodes With Restrictions (Graph Theory, Iterative Depth First Search Algorithm, Undirected/Unweighted Graph)"
description: "What does a depth-first traversal need when we replace recursion with a stack?"
date: 2024-03-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Reachability, Depth-first search, Stacks]
lesson:
  day: 673
  titleZh: "图论: 有限制的访问节点数(迭代深度优先搜索算法/无向/无权图)"
  seconds: 976
  youtube: "0izR7h2GswA"
  bilibili: https://www.bilibili.com/video/BV1Az421C77X/
  xigua: https://www.ixigua.com/7358161429360280114
  helloacm: https://helloacm.com/teaching-kids-programming-reachable-nodes-with-restrictions-graph-theory-iterative-depth-first-search-algorithm-undirected-unweighted-graph/
  leetcode: https://leetcode.com/problems/reachable-nodes-with-restrictions/
  related: [670, 671, 672]
---

What does a depth-first traversal need when we replace recursion with a stack?

Push the starting vertex. On each pop count it, then push its unvisited and unrestricted neighbours. Mark vertices as they enter the stack so an undirected edge does not send us back to the parent.

Try a long chain with one blocked middle vertex. The [explicit stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) avoids a deep series of Python calls.

A set of exclusions can be checked without changing the [adjacency list](/posts/teaching-kids-day-44-introduction-to-graph-data-structure). Running the search again with a different set then uses exactly the same graph.

```python
graph = [[1, 2], [0, 3], [0], [1]]
blocked = {1}
seen, stack = {0}, [0]
while stack:
    for v in graph[stack.pop()]:
        if v not in blocked and v not in seen:
            seen.add(v)
            stack.append(v)
print(sorted(seen))  # [0, 2]
```

Push neighbours in reverse order to imitate a recursive walk that visits the first listed child first. For a reachability count either order works. It is the set of visited vertices that should agree.
