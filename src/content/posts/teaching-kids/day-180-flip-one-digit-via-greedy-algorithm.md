---
slug: teaching-kids-day-180-flip-one-digit-via-greedy-algorithm
title: "Flip One Digit via Greedy Algorithm"
description: "The position of a digit can matter more than the size of the improvement."
date: 2021-05-18
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 180
  titleZh: "贪心翻转一个数字"
  seconds: 667
  youtube: "8zpPvC0oXc0"
  bilibili: https://www.bilibili.com/video/BV1Yq4y1E7c3/
  helloacm: https://helloacm.com/teaching-kids-programming-flip-one-digit-via-greedy-algorithm/
  practice: https://leetcode.com/problems/maximum-69-number/
---

The position of a digit can matter more than the size of the improvement.

If a digit may be changed to 3, changing the 2 in `3211` gains 100. Changing the next 1 gains just 20, although the digit itself increases by more.

Choose the first digit from the left that is smaller than 3. Test an input consisting entirely of threes.
