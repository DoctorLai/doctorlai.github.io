---
slug: teaching-kids-day-517-introduction-to-sql-and-the-select
title: "Introduction to SQL and the SELECT"
description: "A SQL query can choose columns and rows independently."
date: 2022-09-04
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, SELECT, WHERE, Row filtering]
lesson:
  day: 517
  titleZh: "数据库SQL语言之SELECT选择"
  seconds: 1053
  youtube: "BPnMvi4D_Bk"
  bilibili: https://www.bilibili.com/video/BV1gB4y137WQ/
  xigua: https://www.ixigua.com/7139920342977348128
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-sql-and-the-select/
  leetcode: https://leetcode.com/problems/big-countries/
  related: [518, 516, 683]
---

A SQL query can choose columns and rows independently.

In the big-countries exercise the result needs a name, population and area. The `SELECT` list chooses those fields. The `WHERE` condition keeps countries reaching either the area threshold or the population threshold.

Make a tiny table with one country meeting just each condition and another meeting both. Replacing `OR` with `AND` changes which rows survive.

Place a country exactly on one of the cutoffs. An inclusive comparison should still select it. This is a useful way to catch a query that uses `>` when the problem says “at least”.

Imagine one country meeting both thresholds. A single `WHERE` clause with `OR` returns that row once. Running a separate `SELECT` for each threshold and combining the results with `UNION ALL` returns it twice.
