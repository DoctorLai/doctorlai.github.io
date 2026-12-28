---
slug: teaching-kids-day-420-draw-a-tree-in-python-using-turtle-graphics-recursion
title: "Draw a Tree in Python using Turtle Graphics (Recursion)"
description: "How does a turtle draw the second branch from the same fork as the first?"
date: 2022-03-05
updated: 2026-12-28
tags: [Teaching Kids Programming, Turtle graphics, Recursion, Fractal trees, Python]
lesson:
  day: 420
  titleZh: "递归画颗树(海龟作图)"
  seconds: 401
  youtube: "CtfYR1IjS7w"
  bilibili: https://www.bilibili.com/video/BV1Aq4y1i7XN/
  xigua: https://www.ixigua.com/7071732245328822792
  helloacm: https://helloacm.com/teaching-kids-programming-draw-a-tree-in-python-using-turtle-graphics-recursion/
  practice: https://leetcode.com/problems/maximum-depth-of-binary-tree/
  related: [406, 1, 417]
---

How does a turtle draw the second branch from the same fork as the first?

Draw the trunk, turn left, draw a smaller tree and return to the fork. Turn through twice the branch angle to reach the right-hand direction. After the second branch restore the original heading and back up.

Stop below a chosen length. Each call should finish at the same position and angle where it began.

Imagine turning the pen off just for the return journey. The final picture should still have the same branches, but we no longer draw over every line twice. Restoring the heading remains necessary even with the pen lifted.

Count the strokes with the pen down. A trunk, [two branches and four twigs](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) give seven forward strokes. Adding one more depth adds eight new strokes, which explains how quickly the drawing grows.
