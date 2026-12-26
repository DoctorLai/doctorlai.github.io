---
slug: teaching-kids-day-444-transform-matrix-to-one-connected-component-using-recursive-depth-first-search-algorithm
title: "Transform Matrix to One Connected Component using Recursive Depth First Search Algorithm"
description: "Which colour should stay when each connected patch can be recoloured only once?"
date: 2022-04-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Depth-first search, Flood fill]
lesson:
  day: 444
  titleZh: "使用递归深度优先搜索算法将矩阵转换为一个连通分量"
  seconds: 794
  youtube: "PKQU2Zoogfo"
  bilibili: https://www.bilibili.com/video/BV1qa411i7Zc/
  xigua: https://www.ixigua.com/7085090903773151757
  helloacm: https://helloacm.com/teaching-kids-programming-transform-matrix-to-one-connected-component-using-recursive-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/flood-fill/
  related: [445, 315, 207]
---

Which colour should stay when each connected patch can be recoloured only once?

Label each four-connected patch with a [depth-first](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) flood fill. If blue has three separate patches and red has two, keeping blue lets us recolour just the two red patches.

The number of cells in each patch does not affect the cost. One enormous patch still needs only one operation, just like a single isolated pixel.

Try one row coloured blue, red, blue. There are two blue patches, but changing the single red patch to blue joins all three positions in one operation. Keeping red instead would require two changes.

A three-cell strip of blue, blue, red has two patches. Extending the blue run by a hundred cells changes the area dramatically but leaves the one necessary recolouring unchanged.
