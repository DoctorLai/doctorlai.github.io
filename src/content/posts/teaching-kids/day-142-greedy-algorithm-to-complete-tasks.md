---
slug: teaching-kids-day-142-greedy-algorithm-to-complete-tasks
title: "Greedy Algorithm to Complete Tasks"
description: "Who should take the easiest unassigned task?"
date: 2021-04-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Task assignment, Sorting, Two pointers]
lesson:
  day: 142
  titleZh: "贪心算法完成任务"
  seconds: 853
  youtube: "KbQ-x8qrXw0"
  bilibili: https://www.bilibili.com/video/BV19K4y1m7oj/
  helloacm: https://helloacm.com/teaching-kids-programming-greedy-algorithm-to-complete-tasks/
  practice: https://leetcode.com/problems/assign-cookies/
  related: [183, 30]
---

Who should take the easiest unassigned task?

Sort required strengths `[2, 4, 7]` and available strengths `[1, 4, 5]`. The 1 cannot help at all. Give the 2-task to the 4 and the 4-task to the 5, finishing two jobs.

Using the weakest suitable person preserves every stronger option for later. What happens if we assign the hardest task first?

The strongest person in the example can manage only 5, so the task requiring 7 must remain unfinished. If we give the easiest task to the strongest person first, we may waste the only person capable of a harder task. Try strengths 2 and 5 against tasks 2 and 5.

In the cookie version, a child who needs size 4 can also accept size 6. A cookie too small for the least demanding child cannot help anybody else either, so discarding it needs no guesswork.
