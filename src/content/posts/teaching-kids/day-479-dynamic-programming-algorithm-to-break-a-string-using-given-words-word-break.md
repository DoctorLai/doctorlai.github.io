---
slug: teaching-kids-day-479-dynamic-programming-algorithm-to-break-a-string-using-given-words-word-break
title: "Dynamic Programming Algorithm to Break a String using Given Words (Word Break)"
description: "A prefix table can decide whether a string splits into dictionary words."
date: 2022-05-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Word Break, Strings, Tabulation]
lesson:
  day: 479
  titleZh: "动态规划算法(由底至上)将字符串分解为单词"
  seconds: 809
  youtube: "Iqs2Xalej4o"
  bilibili: https://www.bilibili.com/video/BV1dg411R7k5/
  xigua: https://www.ixigua.com/7103936298078962213
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-break-a-string-using-given-words-word-break/
  leetcode: https://leetcode.com/problems/word-break/
  related: [477, 478]
---

A prefix table can decide whether a string splits into dictionary words.

Mark the [empty prefix](/posts/teaching-kids-day-415-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm) as valid. For `applepen`, the word `apple` makes position 5 reachable. Because that position is reachable, `pen` takes us to 8.

A matching word is useful only when everything before it also works. This is why finding a dictionary suffix alone is insufficient.

Try `xapplepen` with only `apple` and `pen` in the dictionary. The two familiar words are still present, but the prefix table cannot cross the initial x. The final entry must remain false.

The empty prefix starts as reachable. Without that first true entry, even a dictionary containing the entire input would fail: there would be no reachable boundary from which to take the first word.
