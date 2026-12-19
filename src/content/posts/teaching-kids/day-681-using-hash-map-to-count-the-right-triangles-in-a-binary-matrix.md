---
slug: teaching-kids-day-681-using-hash-map-to-count-the-right-triangles-in-a-binary-matrix
title: "Using Hash Map to Count the Right Triangles in a Binary Matrix"
description: "A right angle in a binary grid gives us two independent choices."
date: 2024-05-05
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 681
  titleZh: "使用哈希表数二进制矩阵中的直角三角形"
  seconds: 906
  youtube: "-_s9g8sjFHY"
  bilibili: https://www.bilibili.com/video/BV1nf421X7M3/
  xigua: https://www.ixigua.com/7376719422368514571
  weibo: https://weibo.com/1858482220/OhwnvDDAj
  helloacm: https://helloacm.com/teaching-kids-programming-using-hash-map-to-count-the-right-triangles-in-a-binary-matrix/
  leetcode: https://leetcode.com/problems/right-triangles/
---

A right angle in a binary grid gives us two independent choices.

At a cell containing 1, suppose its row contains four ones and its column contains three. Excluding the chosen corner leaves three horizontal partners and two vertical partners, giving six triangles.

Count the ones in every row and column first. Sum `(rowCount - 1) × (columnCount - 1)` over occupied corners only.

For an all-one two-by-two grid, each of the four cells has one horizontal partner and one vertical partner. The answer is four. There is no need to divide by three because only one vertex of each triangle is its right angle.
