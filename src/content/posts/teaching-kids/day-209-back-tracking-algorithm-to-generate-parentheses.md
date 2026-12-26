---
slug: teaching-kids-day-209-back-tracking-algorithm-to-generate-parentheses
title: "Back Tracking Algorithm to Generate Parentheses"
description: "How can we generate balanced parentheses without first generating all possible strings?"
date: 2021-06-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Balanced brackets, Pruning, Recursion]
lesson:
  day: 209
  titleZh: "回溯算法生成有效括号"
  seconds: 1254
  youtube: "A7PEPbUw6h4"
  bilibili: https://www.bilibili.com/video/BV1Sv411p7Dz/
  helloacm: https://helloacm.com/teaching-kids-programming-back-tracking-algorithm-to-generate-parentheses/
  leetcode: https://leetcode.com/problems/generate-parentheses/
  related: [23, 431, 695]
---

How can we generate balanced parentheses without first generating all possible strings?

For two pairs start with `(`. We may open another pair or close the first. Closing is legal only when fewer closes than opens have been used. Opening is legal only while the quota remains.

The two complete paths spell `(())` and `()()`. A prefix such as `())` never enters the search.

With three pairs the first two positions can be `((` or `()`. Complete the first prefix in three ways and the second in two. Those [five completions](/posts/teaching-kids-day-708-introduction-to-combinatorial-mathematics-2-catalan-number) make a useful test for missing branches.

For a partially built string, the number of [unmatched opens](/posts/teaching-kids-day-24-min-number-of-brackets-needed-to-make-a-valid-parenthese-string) is the number of closes still owed. A negative value cannot be repaired by appending more characters because the bad prefix will always come first.
