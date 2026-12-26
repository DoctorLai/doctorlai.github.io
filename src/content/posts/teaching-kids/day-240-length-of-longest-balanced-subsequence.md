---
slug: teaching-kids-day-240-length-of-longest-balanced-subsequence
title: "Length of Longest Balanced Subsequence"
description: "How long a balanced bracket sequence can we keep if we may skip characters?"
date: 2021-07-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Balanced brackets, Subsequences, Greedy algorithms]
lesson:
  day: 240
  titleZh: "最长平衡子序列的长度"
  seconds: 590
  youtube: "gWn_GTyxePs"
  bilibili: https://www.bilibili.com/video/BV1864y1X78A/
  helloacm: https://helloacm.com/teaching-kids-programming-length-of-longest-balanced-subsequence/
  practice: https://leetcode.com/problems/longest-valid-parentheses/
  related: [24, 582]
---

How long a balanced bracket sequence can we keep if we may skip characters?

In `())(()`, [match each closing parenthesis](/posts/teaching-kids-day-23-check-a-valid-parenthese-string) to an unused earlier opening one whenever possible. Two matches give a [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer) of length four. An unmatched close cannot be rescued by a later open.

A counter of available opens is enough here. Compare the result with the longest contiguous valid substring, where skipping is forbidden.

For the example, the longest valid contiguous piece has length two, either the first or the last `()`. Allowing skips lets those two pairs sit side by side in the answer.

Compare `))((` with `()()`. Both have two opens and two closes. The first gives a balanced subsequence of length zero and the second gives four. Even when we may skip characters, we cannot reorder them.
