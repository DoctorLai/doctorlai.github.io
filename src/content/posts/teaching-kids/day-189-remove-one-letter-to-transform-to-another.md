---
slug: teaching-kids-day-189-remove-one-letter-to-transform-to-another
title: "Remove One Letter to Transform to Another"
description: "One deletion can put two strings back in step."
date: 2021-05-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Strings, Subsequences, Single deletion]
lesson:
  day: 189
  titleZh: "从一个字符串移除一个字符变成另一个字符串"
  seconds: 1225
  youtube: "-CWQ-Xr5EaY"
  bilibili: https://www.bilibili.com/video/BV1iB4y1u7w4/
  helloacm: https://helloacm.com/teaching-kids-programming-remove-one-letter/
  practice: https://leetcode.com/problems/one-edit-distance/
  related: [105, 169]
---

One deletion can put two strings back in step.

Compare `plane` with `pane`. After the matching p, the l disagrees with a. Skip just the l in the longer word and require all remaining letters to match.

First check that the lengths differ by exactly one. If all compared letters match, the [extra character](/posts/teaching-kids-day-243-find-the-difference-of-two-almost-same-strings) may simply be at the end.

A spare letter at the end is easy to overlook. If `s` has exactly one more character than `t`, checking that `t` is a subsequence of `s` already accounts for that case.

In the one-edit exercise the strings can also have the same length. Then deletion is impossible. Exactly one mismatched position permits a replacement, while two identical strings require zero edits.
