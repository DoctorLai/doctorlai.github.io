---
slug: teaching-kids-day-111-recursive-permutation-algorithm
title: "Recursive Permutation Algorithm"
description: "A permutation is a sequence of choices without replacement."
date: 2021-03-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Permutations, Recursion, Depth-first search]
lesson:
  day: 111
  titleZh: "递归全排列算法"
  seconds: 1402
  youtube: "VFxjVEHhXdQ"
  bilibili: https://www.bilibili.com/video/BV1654y1a7s6/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-permutation-algorithm/
  practice: https://leetcode.com/problems/permutations/
  related: [118, 93, 547]
---

A permutation is a sequence of choices without replacement.

Choose A from ABC. The two possible orders of the remaining letters give ABC and ACB. Restore A before trying B as the first letter, then do the same for C.

A [recursive implementation](/posts/teaching-kids-day-1-recursion-in-five-minutes) can swap each candidate into the current position. Why must it swap back before trying the next candidate?

The swap back restores the exact choices available to the next branch. Without it, a later swap may begin with a letter left behind by the preceding branch, causing repeated or missing orders.

With four distinct letters there should be `4 × 3 × 2 × 1 = 24` outputs. Exactly six should start with each letter. Checking those four smaller counts can reveal which branch went wrong.
