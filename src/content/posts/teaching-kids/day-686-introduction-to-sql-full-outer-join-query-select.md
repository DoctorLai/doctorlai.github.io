---
slug: teaching-kids-day-686-introduction-to-sql-full-outer-join-query-select
title: "Introduction to SQL Full Outer Join Query (SELECT)"
description: "How can we spot missing records on either side of a join?"
date: 2024-05-24
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Full outer join, Unmatched rows, NULL values]
lesson:
  day: 686
  titleZh: "SQL外链接(SELECT Full Outer Join数据库查询语句)"
  seconds: 445
  youtube: "i0gS2_FwmQ8"
  bilibili: https://www.bilibili.com/video/BV1Jy411q7Tt/
  xigua: https://www.ixigua.com/7386386733320897076
  weibo: https://weibo.com/1858482220/Olq863IkK
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-join-queries-inner-left-right-full-and-cross-joins/
  practice: https://leetcode.com/problems/employees-with-missing-information/
  related: [684, 685, 683]
---

How can we spot missing records on either side of a join?

Suppose a names table contains IDs 1 and 2 while a scores table contains 2 and 3. A full outer join returns IDs 1, 2 and 3. Only 2 has data from both sides.

Filter for an absent key on either side to find the incomplete records. Use the available ID from whichever side matched.

If both tables call their key `id`, the expression `COALESCE(names.id, scores.id)` picks the non-null one. Selecting only `names.id` would leave us unable to identify the pupil with a score but no name record.

For the missing-information exercise, two left joins can supply the two lists we need. First find [names with no salary](/posts/teaching-kids-day-432-find-the-difference-of-two-arrays-via-hash-set), then salaries with no name. A complete employee appears in neither list.
