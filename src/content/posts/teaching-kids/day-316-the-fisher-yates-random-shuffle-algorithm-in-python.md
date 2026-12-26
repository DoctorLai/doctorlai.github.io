---
slug: teaching-kids-day-316-the-fisher-yates-random-shuffle-algorithm-in-python
title: "The Fisher–Yates Random Shuffle Algorithm in Python"
description: "Choosing a random swap partner from the whole array at every step can bias a shuffle."
date: 2021-10-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Fisher-Yates shuffle, Random permutations, Python]
lesson:
  day: 316
  titleZh: "Fisher-Yates 随机洗牌算法 (Python)"
  seconds: 1369
  youtube: "L0x1jePVfaA"
  bilibili: https://www.bilibili.com/video/BV1c44y1i7F9/
  xigua: https://www.ixigua.com/7023881688295932430
  helloacm: https://helloacm.com/teaching-kids-programming-the-fisher-yates-random-shuffle-algorithm-in-python/
  leetcode: https://leetcode.com/problems/shuffle-an-array/
  related: [665, 93]
---

Choosing a random swap partner from the whole array at every step can bias a shuffle.

For three cards, Fisher–Yates chooses one of three for the last position and one of the remaining two for the middle. The first position is then forced. Six [equally likely choice sequences](/posts/teaching-kids-day-412-probability-of-two-sixes-in-a-row-when-rolling-three-dices-math) give six orders.

Compare with three unrestricted swaps. Their 27 equally likely choices cannot split evenly among [six permutations](/posts/teaching-kids-day-111-recursive-permutation-algorithm).

The upper limit of each random choice must include the current position. Otherwise a card could never stay in its starting slot on the very first step, ruling out a perfectly valid outcome.

How likely is a particular card to finish second in a three-card shuffle? It must escape the first draw, with probability `2/3`, then win the next, with probability `1/2`. Multiplying gives `1/3`.
