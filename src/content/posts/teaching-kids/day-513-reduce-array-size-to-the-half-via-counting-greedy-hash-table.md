---
slug: teaching-kids-day-513-reduce-array-size-to-the-half-via-counting-greedy-hash-table
title: "Reduce Array Size to The Half via Counting (Greedy, Hash Table)"
description: "If removing one value deletes all its copies, which value should go first?"
date: 2022-08-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Arrays, Frequency counting, Hash tables]
lesson:
  day: 513
  titleZh: "通过计数(哈希表, 贪心)将数组大小减少到一半"
  seconds: 624
  youtube: "5c37oB9sTzc"
  bilibili: https://www.bilibili.com/video/BV1aG4y1r7Hd/
  xigua: https://www.ixigua.com/7134428053148533284
  helloacm: https://helloacm.com/teaching-kids-programming-reduce-array-size-to-the-half-via-counting-hash-table/
  leetcode: https://leetcode.com/problems/reduce-array-size-to-the-half/
  related: [669, 443, 674]
---

If removing one value deletes all its copies, which value should go first?

For frequencies 5, 3, 2 and 2, the original length is twelve. Removing the [most frequent value](/posts/teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number) deletes five entries, and removing the next deletes another three. No single value removes six.

Order the counts from largest to smallest and stop once their [running sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) reaches half the array.

If two values occur equally often, choosing either removes the same number of entries. The names of those values can therefore disappear from the calculation once the counts have been collected.

Suppose a proposed answer removes a group of two but keeps a group of five. Exchanging those choices removes three extra entries at the same cost of one distinct value. Repeating the exchange explains the descending order.
