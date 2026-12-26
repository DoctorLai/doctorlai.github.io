---
slug: teaching-kids-day-703-range-sum-query-mutable-segment-tree-sqrt-decomposition-brute-force-prefix-sum
title: "Range Sum Query (Mutable) Segment Tree / SQRT Decomposition / Brute Force / Prefix Sum"
description: "How often do the numbers change between range-sum queries?"
date: 2024-11-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Range sum queries, Segment trees, Square root decomposition]
lesson:
  day: 703
  titleZh: "计算区间和的几种算法: 穷举/SQRT分解/前缀和/线段树"
  seconds: 1321
  youtube: "VBQESN3LLM4"
  bilibili: https://www.bilibili.com/video/BV1p6oAYaEuv/
  weibo: https://weibo.com/1858482220/PmfOacxHF
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-range-sum-with-update-a-deep-dive-into-segment-tree-sqrt-decomposition-brute-force-prefix-sum/
  leetcode: https://leetcode.com/problems/range-sum-query-mutable/
  related: [328, 38]
---

How often do the numbers change between range-sum queries?

For `[2, 1, 4, 3]`, a prefix table answers a sum with one subtraction, but changing the first entry affects every later prefix. A direct scan makes the opposite tradeoff.

Block sums update one block and scan the query boundaries. A segment tree updates one path and answers a query with a small collection of complete segments. Try [counting additions](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) for the same workload.

For a concrete update, replace the 1 at index 1 by 6. The sum from index 1 through 3 grows from 8 to 13, but a query starting at index 2 is unaffected. Use both queries to check that an update reaches exactly the intended ranges.

In a segment tree, replacing one value changes one leaf and its ancestors. With eight entries the affected sums cover blocks of sizes 1, 2, 4 and 8. The other half of the tree needs no work.
