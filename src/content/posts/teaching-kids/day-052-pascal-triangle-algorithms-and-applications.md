---
slug: teaching-kids-day-52-pascal-triangle-algorithms-and-applications
title: "Pascal Triangle Algorithms and Applications"
description: "Each interior number in Pascal's triangle has two parents."
date: 2021-01-10
tags: [Teaching Kids Programming, Combinatorics]
lesson:
  day: 52
  titleZh: "杨辉三角形(Pascal)的求解算法和应用"
  seconds: 1301
  youtube: "uUdXScH-Qe0"
  bilibili: https://www.bilibili.com/video/BV1NK4y1W7iP/
  helloacm: https://helloacm.com/teaching-kids-programming-pascal-triangle-algorithms-and-applications/
  justyy: https://justyy.com/archives/70410
  practice: https://leetcode.com/problems/pascals-triangle/
---

Each interior number in Pascal's triangle has two parents.

Start with `[1, 3, 3, 1]`. Add neighbouring pairs and put a 1 at each end to obtain `[1, 4, 6, 4, 1]`. The 6 counts the ways to choose two objects from four.

Separate those choices into ones that use the last object and ones that do not. That explains the two 3s above the 6.
