---
slug: teaching-kids-day-334-graph-traversal-algorithms-in-dfs-depth-first-search-or-breadth-first-search-bfs-unlock-rooms-with-keys
title: "Graph Traversal Algorithms in DFS (Depth First Search) or Breadth First Search BFS (Unlock Rooms with Keys)"
description: "A key can make a previously locked room reachable."
date: 2021-11-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Reachability, Depth-first search, Breadth-first search]
lesson:
  day: 334
  titleZh: "图的深度优先和广度优先算法(用钥匙访问所有房间) #图论"
  seconds: 1144
  youtube: "JP808Vdo7uQ"
  bilibili: https://www.bilibili.com/video/BV1DM4y1A7Zi/
  xigua: https://www.ixigua.com/7031665403902296584
  helloacm: https://helloacm.com/teaching-kids-programming-dfs-and-bfs-algorithm-in-a-graph-unlock-rooms-with-keys/
  practice: https://leetcode.com/problems/keys-and-rooms/
  related: [261, 673, 263]
---

A key can make a previously locked room reachable.

Start with room 0 containing a key to 2. Room 2 contains a key to 1, and room 1 points back to 0. The third key adds nothing because room 0 has already been visited.

Use a [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) for breadth-first exploration or a [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) for depth-first exploration. Either way, an unvisited room at the end is unreachable.

This example deliberately includes a key that leads back to a room we have already visited. Recording rooms before adding them to the worklist makes that key harmless.

```python
rooms = [[2], [0], [1], []]
seen, stack = {0}, [0]
while stack:
    for key in rooms[stack.pop()]:
        if key not in seen:
            seen.add(key)
            stack.append(key)
print(sorted(set(range(len(rooms))) - seen))  # [3]
```

A key for room 3 inside room 3 cannot help us enter it for the first time. Counting keys without checking whether their rooms are reachable can therefore give a false yes.
