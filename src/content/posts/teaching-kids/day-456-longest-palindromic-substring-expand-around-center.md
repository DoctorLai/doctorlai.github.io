---
slug: teaching-kids-day-456-longest-palindromic-substring-expand-around-center
title: "Longest Palindromic Substring (Expand Around Center)"
description: "A palindrome can be centred on a letter or in the gap between two letters."
date: 2022-04-25
tags: [Teaching Kids Programming, Two pointers]
lesson:
  day: 456
  titleZh: "最长回文子串(围绕中心展开)"
  seconds: 947
  youtube: "dxpKR6tBPnM"
  bilibili: https://www.bilibili.com/video/BV1SL4y1F7wM/
  xigua: https://www.ixigua.com/7090647103177032223
  helloacm: https://helloacm.com/teaching-kids-programming-longest-palindromic-substring-expand-around-center/
  leetcode: https://leetcode.com/problems/longest-palindromic-substring/
---

A palindrome can be centred on a letter or in the gap between two letters.

In `racecar`, expand around e. In `noon`, start between the two o's. Step outwards until the letters differ or the string ends, then record the successful interval.

For a word of length `n`, try its `n` letters and `n - 1` internal gaps. Ignoring gaps would miss every even-length winner.
