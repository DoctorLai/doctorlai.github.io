---
slug: teaching-kids-day-490-count-nodes-equal-to-average-of-subtree-via-recursive-depth-first-search-algorithm
title: "Count Nodes Equal to Average of Subtree via Recursive Depth First Search Algorithm"
description: "A node belongs to its own subtree when we compute the average."
date: 2022-06-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Subtree averages, Depth-first search, Node counting]
lesson:
  day: 490
  titleZh: "递归深度优先搜索算法数节点等于子树平均值"
  seconds: 539
  youtube: "HMh7-ZOzx3w"
  bilibili: https://www.bilibili.com/video/BV1Rr4y1u7zv/
  xigua: https://www.ixigua.com/7112393692807168525
  helloacm: https://helloacm.com/teaching-kids-programming-count-nodes-equal-to-average-of-subtree-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/
  related: [274, 558]
---

A node belongs to its own subtree when we compute the average.

For a root worth 4 and two leaves worth 3 and 7, the sum is 14 and the count is three. The [integer average](/posts/teaching-kids-day-14-compute-the-average-and-median) is 4, so the root qualifies. Each leaf qualifies as well.

Return a sum and a count from the [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes). Combining rounded child averages would throw away information.

Here the problem uses nonnegative values, so integer floor division gives the required rounded-down average. Compare the parent's value with the quotient only after adding its own value and one more node to the child totals.

Every leaf qualifies in this exercise because its subtree contains exactly one value. A tree with five leaves must therefore give an answer of at least five, whatever numbers appear higher up.
