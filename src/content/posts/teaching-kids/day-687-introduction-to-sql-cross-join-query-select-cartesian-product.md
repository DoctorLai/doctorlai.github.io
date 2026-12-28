---
slug: teaching-kids-day-687-introduction-to-sql-cross-join-query-select-cartesian-product
title: "Introduction to SQL Cross Join Query (SELECT/Cartesian Product)"
description: "A cross join creates possibilities, even when no event has happened yet."
date: 2024-05-26
updated: 2026-12-28
tags: [Teaching Kids Programming, SQL, Cross join, Cartesian product, Row counting]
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
  related: [499, 683, 175]
---

A cross join creates possibilities, even when no event has happened yet.

Three pupils and two subjects yield six pupil-subject rows. This complete grid lets us include a zero for a pupil who has never taken a particular exam.

[Left join](/posts/teaching-kids-day-684-introduction-to-sql-left-join-query-select) actual exam records to the grid on both identifiers and count matching records. Joining on just the pupil would mix the subjects together.

With four subjects instead of two, three pupils would now give twelve rows before any exam data is joined. Counting those rows first is a quick check that the cross join covers all the combinations we intended.

Suppose a pupil sat maths twice and never sat history. After the left join, `COUNT(Examinations.student_id)` gives 2 for maths and 0 for history. `COUNT(*)` would also count the history row that has no matching exam.
