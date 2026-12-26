---
slug: teaching-kids-day-608-find-maximum-number-of-string-pairs-fixed-size-hash-set-and-distinct-groups
title: "Find Maximum Number of String Pairs (Fixed-size Hash Set and Distinct Groups)"
description: "Can we count reversed pairs by giving both spellings the same key?"
date: 2023-06-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, String reversal, Grouping, Pair counting]
lesson:
  day: 608
  titleZh: "查找最大字符串对数(固定大小哈希集+分组)"
  seconds: 1088
  youtube: "h9iEtiFmV2E"
  bilibili: https://www.bilibili.com/video/BV1Ja4y1F7R9/
  xigua: https://www.ixigua.com/7252019803345388069
  helloacm: https://helloacm.com/teaching-kids-programming-find-maximum-number-of-string-pairs-fixed-size-hash-set-and-distinct-groups/
  leetcode: https://leetcode.com/problems/find-maximum-number-of-string-pairs/
  related: [607, 550]
---

Can we count reversed pairs by giving both spellings the same key?

For two letters, put the smaller first. Both `za` and `az` now use the key `az`. Since the input words are distinct, a group of size two must consist of opposite spellings.

A fixed table indexed by the two letters is enough for a fixed alphabet. What changes if repeated words are allowed?

With repeated input words, the pair `ab, ab` would use the [same sorted key](/posts/teaching-kids-day-464-two-algorithms-to-group-anagrams) but would not be a reversal. To handle that variation, keep separate counts for each spelling and take the smaller of the two counts.

For distinct lowercase two-letter words, a group with two different letters can have at most two members. There are [only two orders](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) for those letters. That is why one full group contributes exactly one pair.
