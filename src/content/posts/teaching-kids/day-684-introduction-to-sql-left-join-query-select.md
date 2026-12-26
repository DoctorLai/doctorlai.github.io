---
slug: teaching-kids-day-684-introduction-to-sql-left-join-query-select
title: "Introduction to SQL Left Join Query (SELECT)"
description: "How do we keep pupils who have not submitted anything?"
date: 2024-05-17
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Left join, Unmatched rows, NULL values]
lesson:
  day: 684
  titleZh: "SQL左链接(SELECT Left Join数据库查询语句)"
  seconds: 579
  youtube: "hFNWORRdIiU"
  bilibili: https://www.bilibili.com/video/BV1HS421d7Wy/
  xigua: https://www.ixigua.com/7381145464017519113
  weibo: https://weibo.com/1858482220/OjkWWbkbF
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-join-queries-inner-left-right-full-and-cross-joins/
  practice: https://leetcode.com/problems/combine-two-tables/
  related: [685, 686, 683]
---

How do we keep pupils who have not submitted anything?

Put the pupils table on the left of a `LEFT JOIN`. If Ada has two submissions and Ben has none, the query returns two rows for Ada and one for Ben, with null submission fields.

When grouping by pupil, [count a non-null submission ID](/posts/teaching-kids-day-689-sql-to-determine-the-binary-tree-node-types-left-right-join-process-elimination). Counting every joined row would incorrectly give Ben one submission.

If we want to list every pupil but count only marked work, put the mark condition in the join. Filtering the joined result with `WHERE mark IS NOT NULL` would also discard pupils who had nothing marked.

A pupil can have a submission with no mark yet. A missing mark alone cannot distinguish that case from a missing submission. Check the submission ID when the question is whether any work was handed in.
