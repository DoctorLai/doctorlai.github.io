---
slug: teaching-kids-day-320-top-down-and-bottom-up-dynamic-programming-algorithm-to-type-n-letters-on-a-2-keys-keyboard
title: "Top Down and Bottom Up Dynamic Programming Algorithm to Type N letters on a 2-keys Keyboard"
description: "How many key presses does it take to produce nine copies of a letter?"
date: 2021-10-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Two Keys Keyboard, Minimum operations, Divisors]
lesson:
  day: 320
  titleZh: "至顶向下或由下至上的动态规划算法计算用2键键盘敲N个A的最佳方案数"
  seconds: 1372
  youtube: "knZsWwkzyRI"
  bilibili: https://www.bilibili.com/video/BV1J34y1o7Yq/
  xigua: https://www.ixigua.com/7025493172662829576
  helloacm: https://helloacm.com/teaching-kids-programming-top-down-and-bottom-up-dynamic-programming-algorithm-to-type-n-letters-on-a-2-keys-keyboard/
  leetcode: https://leetcode.com/problems/2-keys-keyboard/
  related: [581, 107]
---

How many key presses does it take to produce nine copies of a letter?

Start with one A. Copy all and paste twice to make three. Repeat that block to make nine, for six operations. Copying the original once and pasting eight times would cost nine.

For a target length, consider the length just before the final copy. It must divide the target, which narrows the [dynamic programming choices](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm).

Compare nine letters with seven. A last copied block for seven can only have size one if any pasting follows it. Copying the single A and pasting six times is therefore unavoidable.

For six letters, copying once at length one and pasting twice gives three. Copy those three and paste once. The five operations come in blocks of sizes three and two, matching the [factors of six](/posts/teaching-kids-day-482-backtracking-algorithm-to-find-factor-combinations-math-recursive-depth-first-search).
