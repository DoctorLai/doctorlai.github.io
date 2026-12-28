---
slug: teaching-kids-day-304-introduction-to-probability-and-naive-bayes-theorem-math
title: "Introduction to Probability and Naive Bayes Theorem (Math)"
description: "A positive test is easier to interpret if we count the possibilities."
date: 2021-10-12
updated: 2026-12-28
tags: [Teaching Kids Programming, Probability, Bayes' theorem, Conditional probability, Base rates]
lesson:
  day: 304
  titleZh: "概率简介和朴素贝叶斯分类算法(数学) - Naive Bayes Theorem"
  seconds: 1341
  youtube: "qkK1bIc7gBs"
  bilibili: https://www.bilibili.com/video/BV1sq4y1d7dV/
  xigua: https://www.ixigua.com/7018458166107046413
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-probability-and-naives-bayes/
  practice: https://leetcode.com/problems/airplane-seat-assignment-probability/
  related: [303, 412]
---

A positive test is easier to interpret if we count the possibilities.

Imagine 100 boxes, 10 containing a prize. A clue appears on eight prize boxes and nine empty boxes. Among the 17 boxes with the clue, only eight contain a prize.

The fraction `8/17` answers a different question from `8/10`. A naive Bayes model combines several clues by assuming they are independent once the class is known.

Try putting the same clue on the box twice. The second copy adds no information, yet [multiplying the two probabilities](/posts/teaching-kids-day-365-multiple-strange-coin-flips-toss-top-down-dynamic-programming-algorithm-knapsack-variant) as if they were independent would give the clue too much weight.

Remove the nine misleading clues from the example. Now every box with a clue contains a prize, even though two prizes still have no clue. Changing one conditional probability need not change the other.

Naive Bayes can also estimate [how likely someone is to click on an ad](/posts/2026/ipinyou-real-time-bidding-contest#one-function-to-write), using clues such as the day of the week and the browser.
