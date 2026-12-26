---
slug: teaching-kids-day-260-island-shape-perimeter-algorithm
title: "Island Shape Perimeter Algorithm"
description: "Every shared side removes two edges from an island's perimeter."
date: 2021-08-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Islands, Perimeter, Shared edges]
lesson:
  day: 260
  titleZh: "岛形周长算法"
  seconds: 679
  youtube: "Q2cp_CeW41w"
  bilibili: https://www.bilibili.com/video/BV1qL411J7En/
  helloacm: https://helloacm.com/teaching-kids-programming-island-shape-perimeter/
  leetcode: https://leetcode.com/problems/island-perimeter/
  related: [207, 295, 571]
---

Every shared side removes two edges from an island's perimeter.

Three land squares in an L would have twelve edges if separated. Two shared sides remove four of those, leaving eight exposed edges.

Scan the grid and add four for every land cell. Subtract two for a land neighbour above and two for one on the left. Looking only backwards counts each shared side once.

Move the third square of the L to make a straight line of three. There are still two shared sides, so the perimeter remains eight. Adding a fourth square to complete a two-by-two block also leaves the perimeter at eight.

Start with four sides for a new square. Each neighbour already present removes one side from that neighbour and one from the new square. With two such neighbours the perimeter does not change.
