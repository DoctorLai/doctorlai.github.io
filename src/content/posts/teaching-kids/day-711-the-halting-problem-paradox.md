---
slug: teaching-kids-day-711-the-halting-problem-paradox
title: "The Halting Problem - Paradox"
description: "Could a program always tell us whether another program will eventually stop?"
date: 2025-06-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Halting problem, Undecidability, Self-reference]
lesson:
  day: 711
  titleZh: "停机问题/悖论"
  seconds: 860
  youtube: "le6cyVQzXfg"
  bilibili: https://www.bilibili.com/video/BV14me86HEoe/
  weibo: https://weibo.com/1858482220/RiS8aqF2a
  facebook: https://www.facebook.com/reel/4436321939939263
  helloacm: https://helloacm.com/teaching-kids-programming-the-halting-problem-paradoxes-self-reference-and-why-some-problems-are-impossible-to-solve/
  justyy: https://justyy.com/archives/73043
  practice: https://leetcode.com/problems/linked-list-cycle/
  related: [41]
---

Could a program always tell us whether another program will eventually stop?

Imagine a perfect checker that takes a program and its input. Build a contrary program that asks the checker about running its input on itself. If the checker predicts a stop, the contrary program loops. If it predicts a loop, the program stops.

Now give the contrary program its own description. Either prediction [contradicts what happens](/posts/teaching-kids-day-706-two-ways-to-prove-square-root-of-two-is-irrational-proof-by-contradiction-and-geometric-infinite-descent). That rules out a universal checker, not every individual termination test. Compare a [finite linked list](/posts/teaching-kids-day-39-the-linked-list-data-structure): revisiting the same node proves a cycle because its next link is fixed.

A timeout does not settle the question either. Two programs can behave identically for the first million steps and then differ on the next one: one stops and the other keeps going. Stopping the experiment tells us how long we waited, not whether the program would ever have finished.

Imagine pausing a program whenever it reaches the top of a loop. Seeing the same line twice proves very little if a counter has changed. Seeing the **entire** state repeat, with no new input and deterministic steps, forces the same future. In the linked-list exercise, the current node already tells us all we need.
