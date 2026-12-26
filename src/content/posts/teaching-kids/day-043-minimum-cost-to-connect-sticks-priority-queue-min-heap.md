---
slug: teaching-kids-day-43-minimum-cost-to-connect-sticks-priority-queue-min-heap
title: "Minimum Cost to Connect Sticks (Priority Queue/Min Heap)"
description: "Why connect the two shortest sticks first?"
date: 2021-01-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Min-heaps, Greedy algorithms, Optimal merging]
lesson:
  day: 43
  titleZh: "贪心算法通过优先队列合并木头求最小代价"
  seconds: 865
  youtube: "Z9Lr2S_goGw"
  bilibili: https://www.bilibili.com/video/BV1C64y1Z71t/
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-cost-to-connect-sticks-priority-queue-min-heap/
  leetcode: https://leetcode.com/problems/minimum-cost-to-connect-sticks/
  related: [42, 566]
---

Why connect the two shortest sticks first?

For lengths 2, 3 and 8, joining 2 and 3 costs 5. The last join costs 13, giving 18 altogether. Starting with 8 and 3 costs 11 and then 13, a total of 24.

The first pair contributes to the cost twice. Use a min-heap to find the [next two shortest sticks](/posts/teaching-kids-day-597-algorithms-to-find-two-smallest-numbers-buy-two-chocolates-heap-sorting-linear-scan) after each combined stick goes back in.

The [accumulated bill](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) and the final stick length are different quantities. Reinsert each joined length so it can take part in the next comparison.

```python
import heapq
sticks = [2, 3, 8]
heapq.heapify(sticks)
cost = 0
while len(sticks) > 1:
    joined = heapq.heappop(sticks) + heapq.heappop(sticks)
    cost += joined
    heapq.heappush(sticks, joined)
print(cost, sticks[0])  # 18 13
```

Draw each join above its two input sticks. A length at the bottom gets charged once for each join above it. The shorter sticks can afford to sit deeper in the drawing because each extra charge is smaller.
