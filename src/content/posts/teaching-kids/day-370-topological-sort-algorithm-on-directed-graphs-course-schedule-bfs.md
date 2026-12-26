---
slug: teaching-kids-day-370-topological-sort-algorithm-on-directed-graphs-course-schedule-bfs
title: "Topological Sort Algorithm on Directed Graphs (Course Schedule, BFS)"
description: "A course with no outstanding prerequisites is ready to take."
date: 2021-12-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Course scheduling, Topological sorting, Breadth-first search]
lesson:
  day: 370
  titleZh: "有向图的拓扑排序算法(课程安排, 广度优先)"
  seconds: 1334
  youtube: "ClnqHjL9xW8"
  bilibili: https://www.bilibili.com/video/BV11b4y1v7NR/
  xigua: https://www.ixigua.com/7045396130095432205
  helloacm: https://helloacm.com/teaching-kids-programming-topological-sort-algorithm-on-directed-graphs-course-schedule-bfs/
  leetcode: https://leetcode.com/problems/course-schedule/
  related: [369, 439]
---

A course with no outstanding prerequisites is ready to take.

Suppose A unlocks B and C, and both must finish before D. Start by queuing A. Each completed course reduces the unmet count of its successors. D enters [the queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) only after the second requirement disappears.

Add a prerequisite from D back to A. If some courses remain after the queue empties, a cycle is blocking progress.

When B and C are both ready, either can be taken first. That means two different course lists may both be correct. Check that each prerequisite comes before its course instead of comparing against just one expected ordering.

A blocked course need not itself lie on a cycle. If A and B require each other and C requires B, all three remain unfinished. Only A and B form the loop.
