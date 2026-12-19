---
slug: teaching-kids-day-291-all-odd-palindrome-substrings
title: "All Odd Palindrome Substrings"
description: "Can a long even palindrome exist without an equal adjacent pair?"
date: 2021-09-23
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 291
  titleZh: "所有奇数回文子串"
  seconds: 1303
  youtube: "srN-pjYhTL8"
  bilibili: https://www.bilibili.com/video/BV1nq4y1o7Uq/
  helloacm: https://helloacm.com/teaching-kids-programming-all-odd-palindrome-substrings/
  practice: https://leetcode.com/problems/palindromic-substrings/
---

Can a long even palindrome exist without an equal adjacent pair?

Its two middle characters must mirror each other. Conversely, two equal neighbours already form a palindrome of length two. So checking whether all palindromic substrings have odd length takes only one pass over adjacent pairs.

Compare `ababa` with `abba`. There is no need to enumerate every odd palindrome.
