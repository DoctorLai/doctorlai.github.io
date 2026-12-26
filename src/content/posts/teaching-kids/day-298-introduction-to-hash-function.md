---
slug: teaching-kids-day-298-introduction-to-hash-function
title: "Introduction to Hash Function"
description: "How does a dictionary decide where to look for a key?"
date: 2021-10-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Hash functions, Collisions, Modular arithmetic]
lesson:
  day: 298
  titleZh: "哈希函数简介"
  seconds: 1205
  youtube: "m6q7Ig8U4Hg"
  bilibili: https://www.bilibili.com/video/BV1fq4y1o7aP/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-hashing-function/
  practice: https://leetcode.com/problems/design-hashmap/
  related: [299]
---

How does a dictionary decide where to look for a key?

Imagine ten numbered buckets and place integer key 23 in bucket `23 % 10 = 3`. Key 43 also belongs there, so a bucket number alone cannot identify the stored entry.

Keep the original key alongside its value and check equality inside the bucket. Try updating 23 without disturbing the value stored for 43.

A bucket is more like a shelf number than a book title. The number gets us to the right shelf, but we still check the label on each book there before choosing one.

Try keys 3, 13, 23 and 33. Ten buckets send all four to one place. With eleven buckets they land at 3, 2, 1 and 0. The spacing of the keys matters as well as the number of buckets.
