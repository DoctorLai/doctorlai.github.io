---
slug: teaching-kids-day-431-back-tracking-depth-first-search-algorithm-to-restore-ip-addresses
title: "Back-tracking Depth First Search Algorithm to Restore IP Addresses"
description: "Where can we place three dots to turn a digit string into an IPv4 address?"
date: 2022-03-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, IPv4, Depth-first search, Pruning]
lesson:
  day: 431
  titleZh: "回溯深度优先搜索算法恢复IP地址"
  seconds: 1160
  youtube: "OP2REpqgDVM"
  bilibili: https://www.bilibili.com/video/BV1fY411n7X4/
  xigua: https://www.ixigua.com/7079561070586626590
  helloacm: https://helloacm.com/teaching-kids-programming-back-tracking-depth-first-search-algorithm-to-restore-ip-addresses/
  leetcode: https://leetcode.com/problems/restore-ip-addresses/
  related: [80, 209]
---

Where can we place three dots to turn a digit string into an IPv4 address?

For `1111` each of the four fields must take one digit. A longer string offers choices of one, two or three digits per field. Reject numbers above 255 and multi-digit fields starting with zero.

If two fields remain but seven digits are unused, no arrangement can work. [Prune that branch](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations) before trying another cut.

With input `0000`, all four fields must be the single digit 0. With `00000`, every split would give at least one field a leading zero. Converting fields to integers before checking their spelling would hide this difference.

If two fields remain, they must use between two and six digits altogether. Seeing seven digits left is enough to abandon that branch before trying any of the possible values.
