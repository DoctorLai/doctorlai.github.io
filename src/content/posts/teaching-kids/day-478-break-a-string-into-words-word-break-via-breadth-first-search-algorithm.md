---
slug: teaching-kids-day-478-break-a-string-into-words-word-break-via-breadth-first-search-algorithm
title: "Break a String into Words (Word Break) via Breadth First Search Algorithm"
description: "Imagine a word boundary as a vertex numbered by its position in the text."
date: 2022-05-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Word Break, Breadth-first search, Reachability]
lesson:
  day: 478
  titleZh: "广度优先搜索算法将字符串分解为单词"
  seconds: 905
  youtube: "BVS1XPdXht0"
  bilibili: https://www.bilibili.com/video/BV1qF41157Xw/
  xigua: https://www.ixigua.com/7103650062852424206
  helloacm: https://helloacm.com/teaching-kids-programming-break-a-string-into-words-word-break-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/word-break/
  related: [477, 479]
---

Imagine a word boundary as a vertex numbered by its position in the text.

For `catsand` with words `cat`, `cats`, `sand` and `and`, position 0 reaches both 3 and 4. Each of those can reach the final boundary 7.

A [breadth-first walk](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) marks each boundary once. If we also record levels, the first visit to the end uses the fewest dictionary words.

Keep the preceding boundary and the word that reached each new position. Starting at the final boundary, follow those records backwards and [reverse the words](/posts/teaching-kids-day-85-algorithm-to-reverse-words-in-a-sentence) to recover one shortest split rather than just a yes or no.

With `a` and `aa` in the dictionary, boundary 2 can be reached from 0 or from 1. Both arrivals leave the same text ahead. Keep one for a yes-or-no answer, but keep both predecessors if we want to print every split.
