---
slug: teaching-kids-day-625-count-servers-that-communicate-hash-map-counter
title: "Count Servers that Communicate (Hash Map - Counter)"
description: "A server communicates if another server shares its row or column."
date: 2023-08-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Matrices, Rows and columns, Frequency counting]
lesson:
  day: 625
  titleZh: "对通信的服务器进行计数(哈希表 - 计数器)"
  seconds: 1070
  youtube: "MZuSkZSmc2w"
  bilibili: https://www.bilibili.com/video/BV1zp4y177pJ/
  xigua: https://www.ixigua.com/7275043133857989183
  helloacm: https://helloacm.com/teaching-kids-programming-count-servers-that-communicate-hash-map-counter/
  leetcode: https://leetcode.com/problems/count-servers-that-communicate/
  related: [512, 681]
---

A server communicates if another server shares its row or column.

In the grid with rows `110`, `000` and `001`, the top pair can communicate, but the bottom server is alone. Count the occupied cells per row and per column first.

On a second pass, count a server when either total is greater than one. If both are greater, it still [contributes just once](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm).

A server that is alone in its row may still have a partner in its column. Try appending `001` as a fourth row in the example. The two servers in the last column now join the communicating count, bringing it to four.

A server with neighbours in both directions is still one communicating server. In a full two-by-two grid the answer is four, even though each server finds two partners.
