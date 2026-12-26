---
slug: teaching-kids-day-315-image-flood-fill-via-depth-first-search-dfs-and-breadth-first-search-bfs-algorithm
title: "Image Flood Fill via Depth First Search (DFS) and Breadth First Search (BFS) Algorithm"
description: "A paint bucket changes a connected patch, not every matching pixel in the picture."
date: 2021-10-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Flood fill, Depth-first search, Breadth-first search]
lesson:
  day: 315
  titleZh: "图像填充算法 Flood Fill (深度优先和广度优先)"
  seconds: 1453
  youtube: "3V6epWHnxs4"
  bilibili: https://www.bilibili.com/video/BV1Tb4y1a7Sy/
  xigua: https://www.ixigua.com/7023143711848694302
  helloacm: https://helloacm.com/teaching-kids-programming-image-flood-fill-via-dfs-and-bfs-algorithm/
  practice: https://leetcode.com/problems/flood-fill/
  related: [444, 445, 207]
---

A paint bucket changes a connected patch, not every matching pixel in the picture.

Start on a blue cell, remember its original colour and visit matching neighbours above, below, left and right. A separate blue patch beyond a white stripe stays blue.

A queue [spreads the colour in layers](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm); a stack [follows one branch first](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm). Return immediately if the requested colour already matches and colour is your only visit marker.

Paint the same starting pixel again with its new colour. The second run should leave the picture unchanged. That is a handy test of the stopping condition as well as the result.

If the new colour equals the old one, painting a square no longer marks it as visited. Return immediately in that case, or neighbouring squares may keep sending the search back to each other.
