---
slug: teaching-kids-day-591-maximum-number-of-vowels-in-a-substring-of-given-length-sliding-window-algorithm
title: "Maximum Number of Vowels in a Substring of Given Length (Sliding Window Algorithm)"
description: "Only two letters can change a vowel count when a window moves by one place."
date: 2023-05-06
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 591
  titleZh: "给定长度子串中的最大元音数(滑动窗口算法)"
  seconds: 959
  youtube: "PLgcUiGj0tE"
  bilibili: https://www.bilibili.com/video/BV14h41157r3/
  xigua: https://www.ixigua.com/7231662488708710945
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-number-of-vowels-in-a-substring-of-given-length-sliding-window-algorithm/
  leetcode: https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/
---

Only two letters can change a vowel count when a window moves by one place.

For `abciiidef` with width three, the opening `abc` contains one vowel. Remove the outgoing letter's contribution and add the next letter's contribution at every step. The window `iii` reaches three.

At that point the search can stop. No window can have more vowels than positions.
