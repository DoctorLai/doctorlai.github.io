---
slug: teaching-kids-day-318-run-length-encoding-compression-algorithm
title: "Run-Length Encoding/Compression Algorithm"
description: "Run-length encoding records changes instead of writing every repeated character."
date: 2021-10-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Run-length encoding, Compression, Character counting]
lesson:
  day: 318
  titleZh: "行程编码/压缩算法 (Run-Length)"
  seconds: 956
  youtube: "MxSQUKiipng"
  bilibili: https://www.bilibili.com/video/BV1sP4y1b7gi/
  xigua: https://www.ixigua.com/7024483044316840456
  helloacm: https://helloacm.com/teaching-kids-programming-run-length-encoding-compression-algorithm/
  practice: https://leetcode.com/problems/string-compression/
  related: [317, 154]
---

Run-length encoding records changes instead of writing every repeated character.

For `aaaabbc`, count four a's, two b's and one c. With [count-first notation](/posts/teaching-kids-day-530-recursive-algorithm-to-count-and-say-a-number-string) this becomes `4a2b1c`. A change of letter tells us when to finish the previous run.

Remember to flush the last run even though no new letter follows it. Would this representation save space for `abcdef`?

Six different letters need twelve characters with this count-first spelling. A useful test for any encoder is to decode its output and compare it with the input, even when the encoded result is larger.

The linked in-place version writes the letter first and omits a count of one. A run of twelve b's becomes `b12`. Its three output characters fit inside the twelve input slots.
