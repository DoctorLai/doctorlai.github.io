---
slug: teaching-kids-day-410-simple-ai-algorithm-of-decision-rules-trees-in-microbit-apple-catching-game
title: "Simple AI Algorithm of Decision Rules/Trees in Microbit Apple Catching Game"
description: "A player can make a useful decision using just two positions."
date: 2022-02-18
updated: 2026-12-26
tags: [Teaching Kids Programming, micro:bit, Decision trees, Rule-based AI, Game programming]
lesson:
  day: 410
  titleZh: "Microbit抓苹果游戏中决策规则/树的简单AI算法"
  seconds: 990
  youtube: "lybDcWi9zXE"
  bilibili: https://www.bilibili.com/video/BV1c44y1n7L5/
  xigua: https://www.ixigua.com/7066186109528572424
  helloacm: https://helloacm.com/teaching-kids-programming-simple-ai-algorithm-of-decision-rules-trees-in-microbit-apple-catching-game/
  justyy: https://justyy.com/archives/31436
  practice: https://leetcode.com/problems/walking-robot-simulation/
  related: [409, 303]
---

A player can make a useful decision using just two positions.

If the apple is in column 1 and the bowl is in column 3, move left. If the apple is to the right, move right. When the columns agree, stay put.

Trace the gap after every tick. If the apple cannot move sideways, the absolute gap falls by one until it reaches zero. Can the bowl always get there in time?

The starting gap tells us exactly how many sideways moves are needed. If the bowl is three columns away and only two moves remain before the catch, even a perfect decision at each tick arrives too late.

The two comparisons can be replaced by a tiny table. For a negative, zero or positive value of `apple_column - bowl_column`, move by `-1`, `0` or `1` respectively. The size of the gap never changes the step size.
