---
slug: teaching-kids-day-21-merge-sort-algorithm-simply-explained-python-recursion
title: "Merge Sort Algorithm Simply Explained (Python Recursion)"
description: "Merge sort does the difficult work on the way back up the recursion tree."
date: 2020-12-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Merge sort, Recursion, Divide and conquer]
lesson:
  day: 21
  titleZh: "归并排序简介 (Python 递归合并)"
  seconds: 1009
  youtube: "aiJnCXsqwcg"
  bilibili: https://www.bilibili.com/video/BV1oV41187z1/
  helloacm: https://helloacm.com/teaching-kids-programming-mergesort-simply-explained/
  leetcode: https://leetcode.com/problems/sort-an-array/
  related: [20, 57, 19]
---

Merge sort does the difficult work on the way back up the recursion tree.

Split `[4, 1, 3, 2]` until each list has one item. The first merges produce `[1, 4]` and `[2, 3]`. Comparing the two front items repeatedly now gives the complete order.

At every level the merges handle four values in total. How many levels would there be for eight values?

Eight values need three merge rounds: pairs, groups of four and finally one group of eight. Label equal values with their starting positions and check that the left half wins a tie at every round.

Try five cards instead of a [power of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two). Splitting into two and three still works: during the final merge each comparison needs only the front card of each sorted pile.
