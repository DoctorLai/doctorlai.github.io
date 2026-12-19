---
slug: teaching-kids-day-161-noisy-palindrome-algorithms
title: "Noisy Palindrome Algorithms"
description: "Noise can change the apparent shape of a palindrome."
date: 2021-04-29
tags: [Teaching Kids Programming, Two pointers]
lesson:
  day: 161
  titleZh: "判别嘈杂回文字符串算法"
  seconds: 1568
  youtube: "Tdl3rmLAHtM"
  bilibili: https://www.bilibili.com/video/BV1oV411J7T2/
  helloacm: https://helloacm.com/teaching-kids-programming-noisy-palindrome-algorithms/
  practice: https://leetcode.com/problems/valid-palindrome/
---

Noise can change the apparent shape of a palindrome.

Suppose only lowercase letters count. The string `a3Bba` reduces to `aba`: the digit and the uppercase B are ignored. Converting everything to lowercase instead would follow a different rule.

Move pointers inward, skipping irrelevant characters on each side before comparing. Include a test where the entire input is noise.
