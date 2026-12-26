---
slug: teaching-kids-day-145-converting-spreadsheet-column-titles-to-number
title: "Converting Spreadsheet Column Titles to Number"
description: "Spreadsheet column labels count from one, not zero."
date: 2021-04-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Spreadsheet columns, Base conversion, Bijective numeration]
lesson:
  day: 145
  titleZh: "表格26进制列字母转换成十进制算法"
  seconds: 1033
  youtube: "omlXDhncyAA"
  bilibili: https://www.bilibili.com/video/BV17U4y1h7nH/
  helloacm: https://helloacm.com/teaching-kids-programming-converting-spreadsheet-column-titles-to-number/
  practice: https://leetcode.com/problems/excel-sheet-column-number/
  related: [37, 192, 227]
---

Spreadsheet column labels count from one, not zero.

Read `AZ` from left to right. A contributes 1. Shift that result by multiplying by 26 and add Z's value of 26. The column number is 52.

The next label is `BA`, worth 53. Treating A as zero would make it impossible to distinguish a leading A from no letter at all.

Reading a title left to right is similar to reading decimal digits. The only changes are the base and the value assigned to each letter.

```python
def column(title):
    value = 0
    for c in title:
        value = 26 * value + ord(c) - ord("A") + 1
    return value


print(column("Z"), column("AA"), column("AZ"), column("BA"))  # 26 27 52 53
```

Going backwards explains the unusual boundary. Subtract one before [taking a remainder modulo 26](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms). For column 26 the remainder is 25, which selects Z, while column 27 starts a new pair of letters, AA.
