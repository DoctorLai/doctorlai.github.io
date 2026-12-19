---
slug: teaching-kids-day-694-find-cubic-root-of-an-integer-brute-force-binary-search-algorithm-a-3-54872
title: "Find Cubic Root of an Integer (Brute Force, Binary Search Algorithm) - a^3=54872"
description: "Which integer has a cube of 54,872?"
date: 2024-07-07
tags: [Teaching Kids Programming, Binary search]
lesson:
  day: 694
  titleZh: "查找整数的立方根(穷举搜索/二分查找算法, a^3=54872)"
  seconds: 1450
  youtube: "j7cKUxhb0wk"
  bilibili: https://www.bilibili.com/video/BV12et9e4Eh4/
  xigua: https://www.ixigua.com/7416394592708198962
  weibo: https://weibo.com/1858482220/OxzCrssGK
  helloacm: https://helloacm.com/teaching-kids-programming-find-cubic-root-of-an-integer-brute-force-binary-search-algorithm-a354872/
  practice: https://leetcode.com/problems/sqrtx/
---

Which integer has a cube of 54,872?

The answer lies between 30 and 40 because their cubes are 27,000 and 64,000. Compare the cube of each midpoint with the target to discard one side of the range. At 38, `38 × 38 × 38 = 54,872`.

Try 54,873. An integer search needs a way to report that no exact cube was found.
