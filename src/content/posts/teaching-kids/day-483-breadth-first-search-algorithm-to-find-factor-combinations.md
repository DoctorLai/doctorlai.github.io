---
slug: teaching-kids-day-483-breadth-first-search-algorithm-to-find-factor-combinations
title: "Breadth First Search Algorithm to Find Factor Combinations"
description: "A queue can reveal factor combinations in order of how many factors they contain."
date: 2022-06-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Factor combinations, Breadth-first search, Divisibility]
lesson:
  day: 483
  titleZh: "寻找因子组合的广度优先搜索算法"
  seconds: 680
  youtube: "T3-4p1k57g4"
  bilibili: https://www.bilibili.com/video/BV14F411V7WH/
  xigua: https://www.ixigua.com/7106896081727783431
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-factor-combinations/
  leetcode: https://leetcode.com/problems/factor-combinations/
  related: [482, 467]
---

A queue can reveal factor combinations in order of how many factors they contain.

Start with the one-part product 16. Its splits into two nondecreasing factors give `[2, 8]` and `[4, 4]`. Splitting the final factor in the first pair gives `[2, 2, 4]`.

Queue the remaining product with its allowed minimum factor. This prevents a later step from [reordering an earlier split](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations).

A [queue entry](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) can store a prefix and the part of the product still to split. Multiplying the prefix and the remainder should always recover the original number. Check that identity each time you create a child.

Try 18. Its two-factor answers are `2 × 9` and `3 × 6`. Only the first can grow into `2 × 3 × 3`, since splitting 6 into 2 and 3 would put a 2 after an existing 3.
