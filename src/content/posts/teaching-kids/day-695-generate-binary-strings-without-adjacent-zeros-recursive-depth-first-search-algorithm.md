---
slug: teaching-kids-day-695-generate-binary-strings-without-adjacent-zeros-recursive-depth-first-search-algorithm
title: "Generate Binary Strings Without Adjacent Zeros (Recursive Depth First Search Algorithm)"
description: "When can we append a zero without creating two neighbouring zeroes?"
date: 2024-07-12
tags: [Teaching Kids Programming, Backtracking]
lesson:
  day: 695
  titleZh: "生成不带相邻零的二进制字符串(递归深度优先搜索算法)"
  seconds: 732
  youtube: "6o2W2pt34yo"
  bilibili: https://www.bilibili.com/video/BV1X1xJePEgJ/
  xigua: https://www.ixigua.com/7418988183256072715
  weibo: https://weibo.com/1858482220/OyvUa78XC
  helloacm: https://helloacm.com/teaching-kids-programming-generate-binary-strings-without-adjacent-zeros-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/
---

When can we append a zero without creating two neighbouring zeroes?

A prefix ending in 1 can take either bit. A prefix ending in 0 can take only 1. Recursively extend the empty prefix until the desired length is reached.

For length three the results are `010`, `011`, `101`, `110` and `111`. No invalid prefix ever needs to grow into a complete string.
