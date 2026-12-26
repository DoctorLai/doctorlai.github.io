---
slug: teaching-kids-day-685-introduction-to-sql-right-join-query-select
title: "Introduction to SQL Right Join Query (SELECT)"
description: "What does the word “right” change in a SQL join?"
date: 2024-05-19
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Right join, Unmatched rows, NULL values]
lesson:
  day: 685
  titleZh: "SQL右链接(SELECT Right Join数据库查询语句)"
  seconds: 336
  youtube: "9svqavaeR0E"
  bilibili: https://www.bilibili.com/video/BV1HM4m1U7a6/
  xigua: https://www.ixigua.com/7382534600059028008
  weibo: https://weibo.com/1858482220/OjTYpmeQz
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-join-queries-inner-left-right-full-and-cross-joins/
  practice: https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/
  related: [684, 686, 683]
---

What does the word “right” change in a SQL join?

Write the submissions table first and the pupils table second. A `RIGHT JOIN` on pupil ID preserves every pupil, including those with no matching submission. A pupil with two submissions still appears twice.

Swap the order of the tables and use a left join instead. Compare the [selected columns](/posts/teaching-kids-day-517-introduction-to-sql-and-the-select) explicitly, since a wildcard can change their order.

Draw a box around the table whose rows must all survive, then decide which join to use. If that table is on the right, a right join preserves it even when every column from the other table is null.

For a pupil without a submission, the two ID columns behave differently. The pupil's ID is still present, but the submission's copy of that ID is null. Select the ID from the preserved table to identify everyone.
