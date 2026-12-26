---
slug: teaching-kids-day-557-how-to-design-a-random-sudoku-algorithm-to-design-a-random-sudoku
title: "How to Design a Random Sudoku? Algorithm to Design a Random Sudoku"
description: "Making a Sudoku puzzle involves two different questions: can it be solved, and is the solution unique?"
date: 2023-01-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Sudoku, Puzzle generation, Unique solutions]
lesson:
  day: 557
  titleZh: "数独随机生成算法"
  seconds: 757
  youtube: "Bt4c3le2ZMw"
  bilibili: https://www.bilibili.com/video/BV1ox4y1T7Xc/
  xigua: https://www.ixigua.com/7190730195052003872
  helloacm: https://helloacm.com/teaching-kids-programming-algorithm-to-design-a-random-sudoku/
  leetcode: https://leetcode.com/problems/sudoku-solver/
  related: [556, 150]
---

Making a Sudoku puzzle involves two different questions: can it be solved, and is the solution unique?

Begin with a valid completed board. Erase one entry and count solutions, stopping after finding two. Keep the deletion only if exactly one completion remains.

[Shuffle the order](/posts/teaching-kids-day-316-the-fisher-yates-random-shuffle-algorithm-in-python) of candidate deletions for variety. A solver that stops at the first solution cannot make the uniqueness check.

Removing a clue cannot invalidate the completed grid we started with. It can only make room for other solutions. That makes a second valid completion the important event to look for during generation.

To get a different completed board before removing clues, exchange every 1 with every 7. Each row, column and box still contains [all nine digits exactly once](/posts/teaching-kids-day-380-check-if-every-row-column-contains-1-n-xor-and-hash-set). Swapping only one occurrence would break that guarantee.
