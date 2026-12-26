---
slug: teaching-kids-day-618-math-proof-of-the-number-of-odd-degree-vertices-in-a-graph-is-even
title: "Math Proof of the Number of Odd Degree Vertices in a Graph is Even"
description: "Why must an undirected graph contain an even number of odd-degree vertices?"
date: 2023-08-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Handshaking lemma, Vertex degree, Parity]
lesson:
  day: 618
  titleZh: "图中奇数度顶点数为偶数的数学证明"
  seconds: 805
  youtube: "wEA9Xa36c7U"
  bilibili: https://www.bilibili.com/video/BV1Fu4y127cb/
  xigua: https://www.ixigua.com/7264199733882257935
  helloacm: https://helloacm.com/teaching-kids-programming-math-proof-of-the-number-of-odd-degree-vertices-in-a-graph-is-even/
  practice: https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/
  related: [617, 273, 128]
---

Why must an undirected graph contain an even number of odd-degree vertices?

Count all the edge ends. Each [ordinary edge](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) adds one at each endpoint, so the sum of all degrees is twice the edge count. Removing the even terms leaves an even sum of odd numbers.

An odd number of odd terms could never produce that sum. Check a star with three leaves: the centre is odd too.

A single extra edge toggles the parity at both its endpoints. It can increase the number of odd vertices by two, decrease it by two or leave it unchanged. Starting from zero makes an odd total impossible.

To fix four odd degrees with two new edges, each odd vertex must be an endpoint exactly once. There are just three ways to pair four labelled vertices. We can check each pairing against the existing edges.
