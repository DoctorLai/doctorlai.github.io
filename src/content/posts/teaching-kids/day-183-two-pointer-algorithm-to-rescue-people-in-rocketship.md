---
slug: teaching-kids-day-183-two-pointer-algorithm-to-rescue-people-in-rocketship
title: "Two Pointer Algorithm to Rescue People in Rocketship"
description: "A two-seat rescue boat has to carry the heaviest remaining passenger eventually."
date: 2021-05-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Two pointers, Sorting, Capacity constraints]
lesson:
  day: 183
  titleZh: "双指针算法求最少火箭数"
  seconds: 912
  youtube: "I9_QLypqZao"
  bilibili: https://www.bilibili.com/video/BV1ov411579s/
  helloacm: https://helloacm.com/teaching-kids-programming-two-pointer-algorithm-to-rescue-people-in-rocketship/
  leetcode: https://leetcode.com/problems/boats-to-save-people/
  related: [142, 182, 171]
---

A two-seat rescue boat has to carry the heaviest remaining passenger eventually.

For weights `[1, 2, 2, 3]` and limit 3, the 3 must travel alone. Pair a 2 with the 1, then send the remaining 2. Three boats suffice.

If even the lightest passenger cannot share with the heaviest, nobody else can. That observation fixes one boat at every step.

A useful lower bound comes from the number of seats. Four people need at least two boats, but the passenger weighing 3 needs a boat alone. That leaves three people for the remaining two boats.

Suppose the heaviest person already has a partner and the lightest travels in another pair. Swapping those partners is safe: the displaced partner fitted beside the heaviest person, so they also fit beside anyone lighter.
