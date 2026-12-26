---
slug: teaching-kids-day-288-leaderboard-algorithm-compute-the-ranking-of-numbers
title: "Leaderboard Algorithm: Compute the Ranking of Numbers"
description: "Players with the same score should share a rank."
date: 2021-09-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Dense ranking, Hash tables, Tie handling]
lesson:
  day: 288
  titleZh: "数组分数排行榜算法"
  seconds: 651
  youtube: "nWmKee8N_OI"
  bilibili: https://www.bilibili.com/video/BV1p64y1a7cr/
  helloacm: https://helloacm.com/teaching-kids-programming-leaderboard-algorithm-compute-the-ranking-of-numbers/
  practice: https://leetcode.com/problems/rank-scores/
  related: [573]
---

Players with the same score should share a rank.

For scores `[8, 3, 8, 5]`, sort the [distinct scores](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) in descending order: 8, 5, 3. Number those positions from zero and map the ranks back to the original players to obtain `[0, 2, 0, 1]`.

Compare this dense ranking with a competition that leaves a gap after a tie.

A [dictionary](/posts/teaching-kids-day-298-introduction-to-hash-function) lets both players with score 8 share a single entry. Mapping back over the unsorted scores keeps the answer aligned with the original players.

```python
scores = [8, 3, 8, 5]
rank = {s: i for i, s in enumerate(sorted(set(scores), reverse=True))}
print([rank[s] for s in scores])  # [0, 2, 0, 1]
```

The linked ranking exercise starts at one. Scores `9, 9, 6` therefore get ranks `1, 1, 2`. Counting all players above 6 would give 3, while counting distinct higher scores gives the correct next rank.
