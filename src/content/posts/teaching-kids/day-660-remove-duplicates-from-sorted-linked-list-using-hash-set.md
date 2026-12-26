---
slug: teaching-kids-day-660-remove-duplicates-from-sorted-linked-list-using-hash-set
title: "Remove Duplicates from Sorted Linked List (Using Hash Set)"
description: "A set can remove repeated list values even when matching nodes are not neighbours."
date: 2024-01-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Linked lists, Duplicate removal, Hash sets]
lesson:
  day: 660
  titleZh: "排序链表中删除重复项(哈希表)"
  seconds: 476
  youtube: "Mgktmc6kHI4"
  bilibili: https://www.bilibili.com/video/BV1M4421A781/
  xigua: https://www.ixigua.com/7329997925952520754
  helloacm: https://helloacm.com/teaching-kids-programming-remove-duplicates-from-sorted-linked-list-using-hash-set/
  leetcode: https://leetcode.com/problems/remove-duplicates-from-sorted-list/
  related: [659, 326]
---

A set can remove repeated list values even when matching nodes are not neighbours.

Scan `1 → 2 → 1 → 4`. Remember 1 and 2. At the second 1, point the [last retained node](/posts/teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list) directly to 4. Only advance that retained pointer when keeping a new value.

The exercise's sorted input makes the [extra set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) optional. Compare its memory cost with looking at adjacent values alone.

For a list containing a million copies of one number, the set holds just one key. For a million distinct values it holds a million. The neighbour comparison on a sorted input uses the same amount of extra space in both cases.

A set gives us a useful choice on unsorted input. Walking left to right and keeping only first sightings turns `3 → 1 → 3 → 2` into `3 → 1 → 2` without sorting the survivors.
