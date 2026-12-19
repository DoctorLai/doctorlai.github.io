---
slug: teaching-kids-day-445-transform-matrix-to-one-connected-component-using-breadth-first-search-algorithm
title: "Transform Matrix to One Connected Component using Breadth First Search Algorithm"
description: "A queue can count colour regions without changing their original colours."
date: 2022-04-12
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 445
  titleZh: "使用广度优先搜索算法将矩阵转换为一个连通分量"
  seconds: 672
  youtube: "jJOiOUSo3lI"
  bilibili: https://www.bilibili.com/video/BV1aS4y1Y7SJ/
  xigua: https://www.ixigua.com/7085734678241477151
  helloacm: https://helloacm.com/teaching-kids-programming-transform-matrix-to-one-connected-component-using-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/number-of-islands/
---

A queue can count colour regions without changing their original colours.

Start at an unvisited cell and enqueue only neighbours with the same colour. Mark them when they enter the queue. When it empties, increase that colour's region count by one.

To recolour every other region directly to the final colour, subtract the largest region count from the total. Test a checkerboard where diagonals do not connect.

A solid rectangle has only one region, so the answer is zero regardless of its size. In a two-by-two checkerboard there are four regions and either colour can be kept, giving two changes.
