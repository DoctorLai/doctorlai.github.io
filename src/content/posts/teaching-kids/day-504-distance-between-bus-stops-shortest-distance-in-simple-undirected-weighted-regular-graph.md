---
slug: teaching-kids-day-504-distance-between-bus-stops-shortest-distance-in-simple-undirected-weighted-regular-graph
title: "Distance Between Bus Stops (Shortest Distance in Simple Undirected Weighted Regular Graph)"
description: "On a circular bus route there are only two simple directions between two stops."
date: 2022-07-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Circular routes, Weighted graphs, Shortest paths]
lesson:
  day: 504
  titleZh: "公共汽车站之间的距离(简单无向加权正则图中的最短距离)"
  seconds: 462
  youtube: "h7mGiZospWQ"
  bilibili: https://www.bilibili.com/video/BV1od4y1U7uP/
  xigua: https://www.ixigua.com/7126604695660921380
  helloacm: https://helloacm.com/teaching-kids-programming-distance-between-bus-stops-shortest-distance-in-simple-undirected-weighted-regular-graph/
  leetcode: https://leetcode.com/problems/distance-between-bus-stops/
  related: [508]
---

On a circular bus route there are only two simple directions between two stops.

For distances `[1, 2, 3, 4]`, going from stop 0 to stop 2 costs 3 in one direction. The whole loop costs 10, so the other way costs 7.

Order the two stop indices, [sum the intervening segment](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) and compare it with the complement. Equal stops should give zero.

Swapping the start and finish should not change the shorter distance. Sorting the stop indices first lets us use an ordinary [Python slice](/posts/teaching-kids-day-22-list-in-python) for one of the two arcs.

```python
lengths = [1, 2, 3, 4]
a, b = sorted((2, 0))
arc = sum(lengths[a:b])
print(min(arc, sum(lengths) - arc))  # 3
```

Two routes can tie. With four segments of length 2 and stops opposite each other, either direction costs 4. The two directional costs should always add up to the whole circuit.
