---
slug: teaching-kids-day-687-introduction-to-sql-cross-join-query-select-cartesian-product
title: "Introduction to SQL Cross Join Query (SELECT/Cartesian Product)"
description: "A cross join creates possibilities, even when no event has happened yet."
date: 2024-05-26
tags: [Teaching Kids Programming, SQL]
lesson:
  day: 687
  titleZh: "SQL交叉链接/笛卡尔积(SELECT Cross Join数据库查询语句)"
  seconds: 505
  youtube: "B6OAIZtY-RE"
  bilibili: https://www.bilibili.com/video/BV17W421d7jT/
  xigua: https://www.ixigua.com/7389637123659268658
  weibo: https://weibo.com/1858482220/OmOFuCSHH
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-join-queries-inner-left-right-full-and-cross-joins/
  practice: https://leetcode.com/problems/students-and-examinations/
---

A cross join creates possibilities, even when no event has happened yet.

Three pupils and two subjects yield six pupil-subject rows. This complete grid lets us include a zero for a pupil who has never taken a particular exam.

Left join actual exam records to the grid on both identifiers and count matching records. Joining on just the pupil would mix the subjects together.

With four subjects instead of two, three pupils would now give twelve rows before any exam data is joined. Counting those rows first is a quick check that the cross join covers all the combinations we intended.
