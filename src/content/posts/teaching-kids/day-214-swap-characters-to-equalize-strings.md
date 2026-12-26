---
slug: teaching-kids-day-214-swap-characters-to-equalize-strings
title: "Swap Characters to Equalize Strings"
description: "What stays constant when letters are exchanged between two strings?"
date: 2021-06-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Frequency counting, Parity]
lesson:
  day: 214
  titleZh: "交换字符让两字符串相等"
  seconds: 1132
  youtube: "aecXyMxiyG4"
  bilibili: https://www.bilibili.com/video/BV1Dq4y1L7o5/
  helloacm: https://helloacm.com/teaching-kids-programming-swap-characters-to-equalize-strings/
  practice: https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/
  related: [239, 644]
---

What stays constant when letters are exchanged between two strings?

Swaps can move letters around, but the [combined count of each letter](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) never changes. Two identical final strings require every combined count to be even. For `aa` and `bb`, exchanging one a for one b in the right positions gives `ab` twice.

With unlimited cross-string swaps we can also rearrange one string using the other as temporary storage.

Choose one temporary position in the other string. Swap the first selected letter with that position, then the second, then the first again. The two original letters trade places and the temporary position gets its original letter back.

Compare `ab` and `ba`. Swapping within one string makes them equal, but swapping one position with the corresponding position of the other string cannot do it in one move. The allowed swap matters.
