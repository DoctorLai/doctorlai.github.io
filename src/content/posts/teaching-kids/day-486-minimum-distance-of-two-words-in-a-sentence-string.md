---
slug: teaching-kids-day-486-minimum-distance-of-two-words-in-a-sentence-string
title: "Minimum Distance of Two Words in a Sentence/String"
description: "The most recent occurrence of the other word is the only one that can give the closest match so far."
date: 2022-06-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Word distance, Strings, Index tracking]
lesson:
  day: 486
  titleZh: "一个句子中两个单词的最小距离"
  seconds: 622
  youtube: "sBTCt-TYK4A"
  bilibili: https://www.bilibili.com/video/BV1Dr4y137xk/
  xigua: https://www.ixigua.com/7109220412810068516
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-distance-of-two-words-in-a-sentence-string/
  practice: https://leetcode.com/problems/shortest-word-distance/
  related: [388, 85]
---

The most recent occurrence of the other word is the only one that can give the closest match so far.

In `red green blue red`, the first red and blue have one word between them. The final red sits next to blue, improving the distance to zero.

Keep two [last-seen indices](/posts/teaching-kids-day-487-longest-substring-without-repeating-characters-another-version-of-two-pointer-sliding-window-algorithm). Subtract one from their absolute difference when measuring intervening words rather than steps between positions.

If one word never appears, no finite gap is meaningful. Keep the best result unset until a pair has actually been seen. In particular, zero is a valid result for neighbouring words and cannot [signal failure](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index).

In the linked problem, adjacent words have distance one because it asks for the difference between indices. The number of words **between** them is zero. The same two positions answer both questions.
