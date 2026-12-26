---
slug: teaching-kids-day-5-introduction-to-queue-data-structure-and-examples
title: "Introduction to Queue Data Structure and Examples"
description: "A queue keeps the oldest unfinished job at the front."
date: 2020-11-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Queues, FIFO, Deque]
lesson:
  day: 5
  titleZh: "数据结构之队列"
  seconds: 796
  youtube: "FUwxWmpQzuA"
  bilibili: https://www.bilibili.com/video/BV1PK41137Hu/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-queue-data-structure-and-examples/
  practice: https://leetcode.com/problems/number-of-recent-calls/
  related: [4, 7, 51]
---

A queue keeps the oldest unfinished job at the front.

Put A, B and C in a print queue. Print A, add D, then take the next job. B still comes before D. In Python a `deque` lets us append on the right and call `popleft()` on the left without shifting the other jobs.

Try replacing `popleft()` with `pop()`. Which printout arrives next?

Taking from the right would let the newest job jump the queue. Compare the completed job with the one still at the front.

```python
from collections import deque
jobs = deque("ABC")
finished = jobs.popleft()
jobs.append("D")
print(finished, jobs[0])  # A B
```

For the recent-calls exercise, the queue holds timestamps. A call at time 100 is still inside the window at 3100. At 3101 we can discard it for good because later calls only [move the window forwards](/posts/teaching-kids-day-281-longest-substring-with-2-distinct-characters-by-sliding-window).
