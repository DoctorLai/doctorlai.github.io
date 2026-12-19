---
slug: teaching-kids-day-5-introduction-to-queue-data-structure-and-examples
title: "Introduction to Queue Data Structure and Examples"
description: "A queue keeps the oldest unfinished job at the front."
date: 2020-11-25
tags: [Teaching Kids Programming, Stacks and queues]
lesson:
  day: 5
  titleZh: "数据结构之队列"
  seconds: 796
  youtube: "FUwxWmpQzuA"
  bilibili: https://www.bilibili.com/video/BV1PK41137Hu/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-queue-data-structure-and-examples/
  practice: https://leetcode.com/problems/number-of-recent-calls/
---

A queue keeps the oldest unfinished job at the front.

Put A, B and C in a print queue. Print A, add D, then take the next job. B still comes before D. In Python a `deque` lets us append on the right and call `popleft()` on the left without shifting the other jobs.

Try replacing `popleft()` with `pop()`. Which printout arrives next?
