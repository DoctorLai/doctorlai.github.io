---
slug: teaching-kids-day-585-form-smallest-number-from-two-digit-arrays-set-intersection
title: "Form Smallest Number From Two Digit Arrays (Set Intersection)"
description: "A shared digit beats every possible two-digit answer."
date: 2023-04-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Set intersection, Decimal digits, Minimum value]
lesson:
  day: 585
  titleZh: "从两位数数组中形成最小数(集合交集)"
  seconds: 970
  youtube: "2SRUsFxIDsU"
  bilibili: https://www.bilibili.com/video/BV1ZL411e7Fq/
  xigua: https://www.ixigua.com/7224261870490747426
  helloacm: https://helloacm.com/teaching-kids-programming-form-smallest-number-from-two-digit-arrays/
  leetcode: https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/
  related: [457, 539]
---

A shared digit beats every possible two-digit answer.

If one list contains 2, 4 and 7 and another contains 4 and 8, their [smallest common digit](/posts/teaching-kids-day-559-algorithms-to-find-minimum-common-value-of-two-sorted-arrays-binary-search-two-pointer-brute-force-hash-set-intersection) is 4. With no intersection, take the minimum from each list and put the smaller digit first.

For `[5, 7]` and `[2, 9]`, that makes 25 rather than 52. The exercise uses digits from 1 to 9.

A shared digit need not be the smallest digit of either input. For `[1, 7]` and `[2, 7]`, the number 7 still wins over 12. [Checking the intersection first](/posts/teaching-kids-day-115-two-array-intersection-algorithms) prevents that mistake.

In the no-overlap case, neither list alone can supply both digits. Pick one from each. With positive digits, reducing the tens digit by one saves ten, more than any change to the units digit can cost.
