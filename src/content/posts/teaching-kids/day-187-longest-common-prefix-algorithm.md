---
slug: teaching-kids-day-187-longest-common-prefix-algorithm
title: "Longest Common Prefix Algorithm"
description: "What part of a word survives every comparison in a list?"
date: 2021-05-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Longest common prefix, Character comparison, Linear scan]
lesson:
  day: 187
  titleZh: "最长公共前缀字符串算法"
  seconds: 728
  youtube: "a3UcTYDst_I"
  bilibili: https://www.bilibili.com/video/BV1eh411Y7Vk/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-common-prefix-algorithm/
  practice: https://leetcode.com/problems/longest-common-prefix/
  related: [415, 112]
---

What part of a word survives every comparison in a list?

Start with `flower` as the tentative prefix. Comparing with `flow` shortens it to `flow`. Comparing with `flight` leaves `fl`.

The candidate can shrink but never needs to grow. An empty candidate ends the search immediately. Try adding `floor` and then `tree` to the example.

There is a shortcut after sorting the words alphabetically. Any prefix shared by the first and last words must also be shared by every word between them. Compare just `flight` with `flower` to check it.

An empty word forces the answer to be empty, even when all the other words are identical. As soon as the current prefix becomes empty we can stop: the next comparison can only shorten it.
