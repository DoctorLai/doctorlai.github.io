---
slug: teaching-kids-day-299-design-a-hash-table
title: "Design a Hash Table"
description: "A useful hash table needs different behaviour for inserting and replacing."
date: 2021-10-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Collision handling, Separate chaining, Key-value pairs]
lesson:
  day: 299
  titleZh: "设计一个哈希表"
  seconds: 2332
  youtube: "hpY7lHvICpI"
  bilibili: https://www.bilibili.com/video/BV1r34y1U7dE/
  helloacm: https://helloacm.com/teaching-kids-programming-design-a-hash-table/
  leetcode: https://leetcode.com/problems/design-hashmap/
  related: [298]
---

A useful hash table needs different behaviour for inserting and replacing.

With five buckets, keys 2 and 7 share a bucket. Store both key-value pairs there. Putting a new value for 2 should replace its old pair, not append a third entry.

Remove 2, then look up 7. This test checks that deletion does not discard an unrelated neighbour.

Try inserting the same key twice with different values. A lookup should return the second value and the table size should stay the same. This separates replacement from the case of two distinct keys sharing a bucket.

Delete one of two keys sharing a bucket and immediately look up the other. Clearing the whole bucket would make the first test pass and the second fail.
