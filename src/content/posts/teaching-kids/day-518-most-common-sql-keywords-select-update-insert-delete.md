---
slug: teaching-kids-day-518-most-common-sql-keywords-select-update-insert-delete
title: "Most Common SQL keywords (Select, Update, Insert, Delete)"
description: "Reading a row, creating one and changing one are different database operations."
date: 2022-09-06
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, CRUD, Data manipulation, Relational databases]
lesson:
  day: 518
  titleZh: "数据库SQL语句: 选择、更新、插入、删除"
  seconds: 645
  youtube: "jWgTyEyqBic"
  bilibili: https://www.bilibili.com/video/BV1cG411V7Fi/
  xigua: https://www.ixigua.com/7141328927846302246
  helloacm: https://helloacm.com/teaching-kids-programming-most-common-sql-keywords-select-update-insert-delete/
  practice: https://leetcode.com/problems/delete-duplicate-emails/
  related: [517, 516]
---

Reading a row, creating one and changing one are different database operations.

Imagine a practice table of library loans. `INSERT` records a new loan, `SELECT` lists the open loans and `UPDATE` records the return date. `DELETE` would remove the record itself.

Compare recording a return with deleting the loan. Which approach would still let us count all the books borrowed last month?

Before changing a set of practice records, run a `SELECT` with the same condition. If the results include loans for other books, the condition needs narrowing. This makes it possible to check the intended rows before editing them.

For duplicate emails, write down the IDs in each group before choosing a row to keep. If IDs 4 and 9 share an address and the smallest ID must survive, only 9 belongs in the deletion set.
