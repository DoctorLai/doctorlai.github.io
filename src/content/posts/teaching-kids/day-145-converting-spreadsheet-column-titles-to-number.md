---
slug: teaching-kids-day-145-converting-spreadsheet-column-titles-to-number
title: "Converting Spreadsheet Column Titles to Number"
description: "Spreadsheet column labels count from one, not zero."
date: 2021-04-13
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 145
  titleZh: "表格26进制列字母转换成十进制算法"
  seconds: 1033
  youtube: "omlXDhncyAA"
  bilibili: https://www.bilibili.com/video/BV17U4y1h7nH/
  helloacm: https://helloacm.com/teaching-kids-programming-converting-spreadsheet-column-titles-to-number/
  practice: https://leetcode.com/problems/excel-sheet-column-number/
---

Spreadsheet column labels count from one, not zero.

Read `AZ` from left to right. A contributes 1. Shift that result by multiplying by 26 and add Z's value of 26. The column number is 52.

The next label is `BA`, worth 53. Treating A as zero would make it impossible to distinguish a leading A from no letter at all.
