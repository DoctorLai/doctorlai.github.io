---
slug: teaching-kids-day-613-minimum-operations-to-reduce-an-integer-to-0-greedy-iterative-algorithm
title: "Minimum Operations to Reduce an Integer to 0 (Greedy/Iterative Algorithm)"
description: "Which choice is useful when the low bits form a run of ones?"
date: 2023-07-17
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 613
  titleZh: "将整数减至0的最少操作(贪心迭代算法)"
  seconds: 831
  youtube: "3fJ9ekXOVmw"
  bilibili: https://www.bilibili.com/video/BV1T14y1X7aA/
  xigua: https://www.ixigua.com/7259149055496978979
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-reduce-an-integer-to-0-greedy-iterative-algorithm/
  leetcode: https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/
---

Which choice is useful when the low bits form a run of ones?

For 39, the binary ending is `111`. Adding 1 gives 40, or `101000`, replacing three low ones with a single carry. Subtracting 8 and 32 then finishes the job.

Compare with an isolated low one, as in 41. Subtracting that bit gives 40 without starting a new carry.

Try 23 and 25, both close to 24. The first benefits from adding one and the second from subtracting one. After that the same two subtractions, 8 and 16, finish either route.
