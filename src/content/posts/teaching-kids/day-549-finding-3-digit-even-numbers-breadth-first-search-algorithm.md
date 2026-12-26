---
slug: teaching-kids-day-549-finding-3-digit-even-numbers-breadth-first-search-algorithm
title: "Finding 3-Digit Even Numbers (Breadth First Search Algorithm)"
description: "A queue groups partial numbers by how many digits they already contain."
date: 2022-12-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Digit permutations, Even numbers, Breadth-first search]
lesson:
  day: 549
  titleZh: "查找3位偶数的算法(广度优先搜索算法)"
  seconds: 937
  youtube: "KQoXR-TswIg"
  bilibili: https://www.bilibili.com/video/BV1yW4y1K7vj/
  xigua: https://www.ixigua.com/7182173510842876468
  helloacm: https://helloacm.com/teaching-kids-programming-finding-3-digit-even-numbers-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/finding-3-digit-even-numbers/
  related: [548, 547, 338]
---

A queue groups partial numbers by how many digits they already contain.

Start with nonzero hundreds digits. Extend each with an available tens digit, then try even units digits only. Each prefix must carry the remaining supply of digits or the positions already used.

For `[0, 0, 4]` the only answer is 400. Two zero tiles are necessary, but swapping their identities must not create another answer.

A useful [queue entry](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) contains a prefix and the [counts of its unused digits](/posts/teaching-kids-day-251-implement-the-counter-method-in-python). Two prefixes can have the same length but different legal endings, so the length alone is not enough to describe the remaining choices.

There are only three layers to build. After the first, a prefix such as 7 represents a hundreds digit. Extending it with 0 gives 70, which can still become the valid answer 702.
