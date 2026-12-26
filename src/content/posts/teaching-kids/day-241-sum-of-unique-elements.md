---
slug: teaching-kids-day-241-sum-of-unique-elements
title: "Sum of Unique Elements"
description: "A unique element contributes its value, not its frequency."
date: 2021-07-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Unique elements, Frequency counting, Arrays]
lesson:
  day: 241
  titleZh: "唯一元素的总和"
  seconds: 297
  youtube: "-2xFTHxQcGg"
  bilibili: https://www.bilibili.com/video/BV16w41197dh/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-unique-elements/
  practice: https://leetcode.com/problems/sum-of-unique-elements/
  related: [251, 437]
---

A unique element contributes its value, not its frequency.

In `[4, 1, 4, 2, 3, 3]`, only 1 and 2 occur once, so the sum is 3. A frequency table lets us decide which keys to add after the final occurrence is known.

For a streaming version, add a value on its first appearance and subtract it on its second. Later copies change nothing.

Follow the [running total](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) for `[5, 2, 5, 5]`: it goes 5, 7, 2, 2. The third appearance of 5 does nothing because that value has already lost its unique status.

Negative numbers make a useful check. In `[-4, 2]` the unique sum is `-2`. Appending another `-4` removes its contribution and raises the sum to 2.
