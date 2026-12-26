---
slug: teaching-kids-day-427-counting-the-number-of-squares-and-rectangles-of-a-rubik-cube
title: "Counting the Number of Squares and Rectangles of a Rubik Cube"
description: "A three-by-three face contains more than nine squares."
date: 2022-03-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Rubik's Cube, Grid counting, Rectangles]
lesson:
  day: 427
  titleZh: "数N阶魔方正方形和矩形的数量(暴力穷举算法)"
  seconds: 642
  youtube: "NvCNiIs9BJ0"
  bilibili: https://www.bilibili.com/video/BV1d44y1P7VQ/
  xigua: https://www.ixigua.com/7077673002250273288
  helloacm: https://helloacm.com/teaching-kids-programming-counting-the-number-of-squares-and-rectangles-for-a-nxn-rubik-cube/
  practice: https://leetcode.com/problems/count-submatrices-with-all-ones/
  related: [426, 519]
---

A three-by-three face contains more than nine squares.

Count nine unit squares, four squares of side two and the whole face. That gives 14 squares. To include all rectangles, [choose two of the four](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) horizontal lines and two of the four vertical lines: `6 × 6 = 36`.

Across six separate faces there are 84 squares and 216 rectangles including squares. How many are nonsquare?

A single face has `36 - 14 = 22` nonsquare rectangles. We get 132 over six faces, counting rectangles confined to a single face and not shapes that fold around an edge.

On a two-by-three grid of ones there are 18 rectangles. Changing the top-left cell to zero removes six: hold that corner fixed and choose either of two heights and any of three widths. Twelve all-one rectangles remain.
