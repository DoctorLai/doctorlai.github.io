---
slug: teaching-kids-day-683-introduction-to-sql-inner-join-query-select
title: "Introduction to SQL Inner Join Query (SELECT)"
description: "Which rows survive an inner join?"
date: 2024-05-12
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Inner join, Join conditions, Matching rows]
lesson:
  day: 683
  titleZh: "SQL内链接(SELECT Inner Join数据库查询语句)"
  seconds: 454
  youtube: "N4nfTifauU0"
  bilibili: https://www.bilibili.com/video/BV1Di421v7KP/
  xigua: https://www.ixigua.com/7379958219919884841
  weibo: https://weibo.com/1858482220/OiQFx5gLO
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-join-queries-inner-left-right-full-and-cross-joins/
  practice: https://leetcode.com/problems/employees-earning-more-than-their-managers/
  related: [684, 685, 686]
---

Which rows survive an inner join?

Imagine two pupils, Ada and Ben, and a submissions table with two rows for Ada and none for Ben. Joining on pupil ID returns two rows, both for Ada. Ben has no matching pair.

The result counts matching pairs rather than pupils. Predict the row count if Ben submits one answer and Ada submits a third.

Now add a submission whose pupil ID is not in the pupils table. An inner join leaves that submission out, just as it leaves out Ben. A result with fewer rows than expected is a good reason to check both sides of the match.

In the salary exercise, [read the employees table twice](/posts/teaching-kids-day-689-sql-to-determine-the-binary-tree-node-types-left-right-join-process-elimination) with different aliases. Match the employee's manager ID to the manager's own ID. Each joined row now has the two salaries we need to compare.
