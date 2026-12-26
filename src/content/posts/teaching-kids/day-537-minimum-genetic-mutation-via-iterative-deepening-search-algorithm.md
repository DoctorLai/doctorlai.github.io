---
slug: teaching-kids-day-537-minimum-genetic-mutation-via-iterative-deepening-search-algorithm
title: "Minimum Genetic Mutation via Iterative Deepening Search Algorithm"
description: "How can a depth-first search prove that a word-change route is minimal?"
date: 2022-11-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Word transformations, Iterative deepening, Shortest paths]
lesson:
  day: 537
  titleZh: "迭代加深搜索算法IDS实现最小遗传变异"
  seconds: 806
  youtube: "nUdZSaFdeA8"
  bilibili: https://www.bilibili.com/video/BV14K411Z7FU/
  xigua: https://www.ixigua.com/7166962324140458528
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-genetic-mutation-via-iterative-deepening-search-algorithm/
  leetcode: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [536, 535, 352]
---

How can a depth-first search prove that a word-change route is minimal?

Try the allowed toy words `pin`, `pan`, `fan`. A limit of zero cannot reach `fan` from `pin`. A limit of one still fails. At two moves the route through `pan` succeeds.

[Increase the depth limit](/posts/teaching-kids-day-507-depth-first-limit-search-and-iterative-deepening-search-algorithm-on-unweighted-graph) only after the entire shallower search fails. Reset path-specific bookkeeping for each new attempt.

A simple route through four different words can use at most three changes. If every search up to that limit fails, increasing the limit again cannot help: any route that revisits a word can be shortened by cutting out the loop.

Start with a limit equal to the [number of mismatched letters](/posts/teaching-kids-day-81-compute-the-hamming-distance-of-two-integers-math). A move changes just one position, so even an unrestricted route needs at least that many steps. Smaller limits cannot succeed.
