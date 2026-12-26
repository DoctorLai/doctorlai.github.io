---
slug: teaching-kids-day-704-generate-binary-strings-without-adjacent-zeros-fibonacci-number-derived-formula-math-and-recursion
title: "Generate Binary Strings Without Adjacent Zeros (Fibonacci Number Derived Formula, Math and Recursion)"
description: "Why does Fibonacci arithmetic appear when zeroes may not be adjacent?"
date: 2025-04-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Binary strings, Fibonacci numbers, Recurrence relations]
lesson:
  day: 704
  titleZh: "生成不带相邻零的二进制字符串: 方案数为斐波那契数列(递归+数学)"
  seconds: 522
  youtube: "eP3zOxblZrU"
  bilibili: https://www.bilibili.com/video/BV1ezTdzUEFo/
  weibo: https://weibo.com/1858482220/PuUmKev4H
  facebook: https://www.facebook.com/justyyuk/videos/1951887688941760
  helloacm: https://helloacm.com/teaching-kids-programming-fibonacci-numbers-in-generate-binary-strings-without-adjacent-zeros/
  leetcode: https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/
  related: [3, 695, 700]
---

Why does Fibonacci arithmetic appear when zeroes may not be adjacent?

A valid string can start with 1 followed by any shorter valid string. If it starts with 0 and has another position, it must start with 01. These disjoint cases leave lengths `n - 1` and `n - 2`.

The empty string contributes one possibility and length one has two. The next counts are 3, 5 and 8. Listing the strings still takes [time proportional to the output](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity).

Counting avoids the cost of building each complete string. At length five we need only the [two preceding counts](/posts/teaching-kids-day-100-climbing-the-stairs-using-dynamic-programming-algorithm), five and eight, to find the next one.

```python
a, b = 1, 2
for length in range(2, 6):
    a, b = b, a + b
print(b)  # 13
```

Use the empty string as the single answer of length zero. Length one has two answers, `0` and `1`. Adding those two counts gives three answers of length two, fixing the starting point of the Fibonacci pattern.
