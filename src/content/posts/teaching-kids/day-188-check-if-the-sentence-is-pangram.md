---
slug: teaching-kids-day-188-check-if-the-sentence-is-pangram
title: "Check if the Sentence Is Pangram"
description: "How can we prove that a sentence contains every English letter?"
date: 2021-05-26
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 188
  titleZh: "判别是否是Pangram字符串"
  seconds: 646
  youtube: "qkvXNFjbtmE"
  bilibili: https://www.bilibili.com/video/BV1L5411g7Eq/
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-the-sentence-is-pangram/
  leetcode: https://leetcode.com/problems/check-if-the-sentence-is-pangram/
---

How can we prove that a sentence contains every English letter?

Insert the lowercase letters of `the quick brown fox jumps over the lazy dog` into a set. Repeated letters occupy no extra positions. After filtering to a through z, a set of size 26 is sufficient.

Without filtering, spaces or punctuation could take the place of a missing letter in the count.
