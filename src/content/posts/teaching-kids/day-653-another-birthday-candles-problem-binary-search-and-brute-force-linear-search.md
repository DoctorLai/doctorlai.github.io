---
slug: teaching-kids-day-653-another-birthday-candles-problem-binary-search-and-brute-force-linear-search
title: "Another Birthday Candles Problem (Binary Search and Brute Force / Linear Search)"
description: "What if a birthday cake has one candle for each digit of the age?"
date: 2023-12-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Digit counting, Linear search, Running totals]
lesson:
  day: 653
  titleZh: "另一个生日蜡烛问题(两种算法: 二分搜索与线性/穷举搜索)"
  seconds: 1173
  youtube: "5ose6bFApeg"
  bilibili: https://www.bilibili.com/video/BV1wN4y1s7mK/
  xigua: https://www.ixigua.com/7319211423953846818
  helloacm: https://helloacm.com/teaching-kids-programming-another-birthday-candles-problem/
  practice: https://leetcode.com/problems/nth-digit/
  related: [652, 2]
---

What if a birthday cake has one candle for each digit of the age?

Ages 1 through 9 use nine candles altogether. Ages 10, 11 and 12 add two each, bringing the total to 15. A total of 14 cannot occur at the end of a birthday.

Group ages by [digit length](/posts/teaching-kids-day-344-algorithms-to-count-numbers-with-odd-number-of-digits) to compute the total for any proposed age. The totals increase, making binary search possible.

The change from age 99 to 100 adds three candles instead of two. Counting the printed digits directly gives us a reference total at each boundary.

```python
def candles(age):
    return sum(len(str(n)) for n in range(1, age + 1))


print([candles(age) for age in (9, 10, 99, 100)])  # [9, 11, 189, 192]
```

The first nine birthdays use nine candles. Ages 10 through 99 add `90 × 2 = 180`, bringing the total to 189. Grouping by digit length lets us skip those ninety individual additions.
