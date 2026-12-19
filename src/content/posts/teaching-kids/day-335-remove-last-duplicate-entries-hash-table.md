---
slug: teaching-kids-day-335-remove-last-duplicate-entries-hash-table
title: "Remove Last Duplicate Entries (Hash Table)"
description: "Deleting the last copy of a repeated value is different from removing every duplicate."
date: 2021-11-18
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 335
  titleZh: "去除数组中最后一个重复数字 (哈希表)"
  seconds: 607
  youtube: "oFifQnpeS_I"
  bilibili: https://www.bilibili.com/video/BV19341187x6/
  xigua: https://www.ixigua.com/7032042495571657252
  helloacm: https://helloacm.com/teaching-kids-programming-remove-last-duplicate-entries-hash-table/
  practice: https://leetcode.com/problems/contains-duplicate/
---

Deleting the last copy of a repeated value is different from removing every duplicate.

For `[3, 2, 3, 5, 3, 2]`, delete the final 3 and the final 2. The output is `[3, 2, 3, 5]`; the singleton 5 stays.

Count occurrences and record last positions in one scan. In the next scan skip an item only if both the repeated-value and last-position tests hold.
