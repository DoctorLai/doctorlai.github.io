---
slug: teaching-kids-day-244-concatenation-of-arrays
title: "Concatenation of Arrays"
description: "Repeating an array twice gives every original position two destinations."
date: 2021-07-21
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 244
  titleZh: "数组的串联"
  seconds: 710
  youtube: "JnYjSVzyP7c"
  bilibili: https://www.bilibili.com/video/BV1tg411M7Z1/
  helloacm: https://helloacm.com/teaching-kids-programming-concatenation-of-arrays/
  leetcode: https://leetcode.com/problems/concatenation-of-array/
---

Repeating an array twice gives every original position two destinations.

For `[7, 3, 9]`, copy 7 into positions 0 and 3, 3 into 1 and 4, and 9 into 2 and 5. The second destination is always the first plus the original length.

Python can express the result as `nums + nums`. What is copied if the elements themselves are mutable lists?
