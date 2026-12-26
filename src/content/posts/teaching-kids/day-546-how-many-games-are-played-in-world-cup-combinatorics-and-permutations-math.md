---
slug: teaching-kids-day-546-how-many-games-are-played-in-world-cup-combinatorics-and-permutations-math
title: "How Many Games are Played in World Cup (Combinatorics and Permutations - Math)"
description: "How many matches are needed in a tournament with eight groups of four teams?"
date: 2022-12-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, World Cup, Combinations, Tournament formats]
lesson:
  day: 546
  titleZh: "世界杯进行了多少场比赛(组合数学和排列组合)"
  seconds: 700
  youtube: "6sbQCO4Pnmw"
  bilibili: https://www.bilibili.com/video/BV16g411E74M/
  xigua: https://www.ixigua.com/7177163412273627705
  helloacm: https://helloacm.com/teaching-kids-programming-how-many-games-are-played-in-world-cup-combinatorics-and-permutations/
  practice: https://leetcode.com/problems/count-of-matches-in-tournament/
  related: [93, 519]
---

How many matches are needed in a tournament with eight groups of four teams?

Within a group every pair plays once, so four teams give six matches. Eight groups give 48. A knockout stage beginning with 16 teams needs 15 eliminations to leave one winner.

Include a separate third-place match to get 64 games in this format. Which part of the calculation changes if more teams enter the groups?

The group stage depends on the number of pairs within each group. The knockout count depends only on how many teams must leave before a champion remains, even if some teams get a bye.

```python
from math import comb
group_games = 8 * comb(4, 2)
knockout_games = 16 - 1
print(group_games + knockout_games + 1)  # 64
```

A team that gets a bye advances without eliminating anybody. Even with an odd starting count, [each game removes one team](/posts/teaching-kids-day-648-algorithms-to-find-the-vertex-of-zero-indegree-in-a-directed-acyclic-graph). A seven-team knockout therefore needs exactly six games.
