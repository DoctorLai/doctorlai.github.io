---
slug: teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm
title: "Find if Path Exists in Graph by Breadth First Search Algorithm"
description: "Breadth-first search discovers which vertices are reachable one edge at a time."
date: 2021-08-18
updated: 2026-12-28
tags: [Teaching Kids Programming, Graphs, Breadth-first search, Reachability, Undirected graphs]
lesson:
  day: 261
  titleZh: "图: 通过广度优先搜索算法查找两个顶点是否存在路径"
  seconds: 920
  youtube: "XtkF2q77XD0"
  bilibili: https://www.bilibili.com/video/BV1x341167DF/
  helloacm: https://helloacm.com/teaching-kids-programming-find-if-path-exists-in-graph-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/find-if-path-exists-in-graph/
  related: [263, 269, 671]
---

Breadth-first search discovers which vertices are reachable one edge at a time.

Give 0 neighbours 1 and 2, and connect 2 to 3. The first queue batch finds 1 and 2; the next discovers 3. A disconnected vertex 4 never enters [the queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples).

Mark vertices when enqueuing them. For an [undirected graph](/posts/teaching-kids-day-44-introduction-to-graph-data-structure), adding both directions of every edge is essential.

A visited set can double as a record of the whole connected component. After this search ends, we can answer several questions about reachability from 0 without running it again.

```python
from collections import deque
graph = [[1, 2], [0], [0, 3], [2], []]
queue, seen = deque([0]), {0}
while queue:
    for v in graph[queue.popleft()]:
        if v not in seen:
            seen.add(v)
            queue.append(v)
print(3 in seen, 4 in seen)  # True False
```

Mark a vertex when it joins the queue. If two paths lead to the same vertex in the next layer, the second path will see the mark before it adds a duplicate entry.
