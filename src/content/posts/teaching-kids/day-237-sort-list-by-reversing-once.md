---
slug: teaching-kids-day-237-sort-list-by-reversing-once
title: "Sort List by Reversing Once"
description: "Can a single reversal put an array in sorted order?"
date: 2021-07-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Subarray reversal, Sorting, Order validation]
lesson:
  day: 237
  titleZh: "反转一次子序列使之排序"
  seconds: 778
  youtube: "Ccvv5csjFlU"
  bilibili: https://www.bilibili.com/video/BV1h44y127uG/
  helloacm: https://helloacm.com/teaching-kids-programming-sort-list-by-reversing-once/
  practice: https://leetcode.com/problems/shortest-unsorted-continuous-subarray/
  related: [228, 4]
---

Can a single reversal put an array in sorted order?

Compare `[1, 4, 3, 2, 5]` with its sorted copy. The first and last differences enclose `[4, 3, 2]`. Reversing that block repairs every mismatch.

Repeat with `[3, 1, 2]`. Finding the boundaries only proposes a candidate; the reversed result must still be checked.

A reversal cannot change any entry outside the selected block. Inside it, each value has exactly one possible destination, so there is no freedom to rearrange the middle after the endpoints are chosen.

The related problem lets us **sort** the middle block. For `[1, 4, 2, 3, 5]` sorting the middle three fixes the list, but reversing them gives `[1, 3, 2, 4, 5]`. The two operations have different limits.
