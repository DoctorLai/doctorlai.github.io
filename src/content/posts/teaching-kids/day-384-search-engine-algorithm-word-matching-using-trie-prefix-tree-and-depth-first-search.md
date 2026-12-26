---
slug: teaching-kids-day-384-search-engine-algorithm-word-matching-using-trie-prefix-tree-and-depth-first-search
title: "Search Engine Algorithm (Word Matching) using Trie (Prefix Tree) and Depth First Search"
description: "A dot in a search pattern gives a trie several possible next steps."
date: 2022-01-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Tries, Wildcard matching, Depth-first search, Strings]
lesson:
  day: 384
  titleZh: "搜索引擎匹配单词算法+前缀树/字典树(Trie)+深度优先算法(DFS)"
  seconds: 1853
  youtube: "YFBekbhXBFU"
  bilibili: https://www.bilibili.com/video/BV1xq4y1A7X1/
  xigua: https://www.ixigua.com/7053206707605864967
  helloacm: https://helloacm.com/teaching-kids-programming-search-engine-algorithm-using-trie-prefix-tree-and-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/design-add-and-search-words-data-structure/
  related: [112, 463]
---

A dot in a search pattern gives a trie several possible next steps.

Insert `cat`, `cot` and `cut`. For `c.t`, follow the c edge, try each child for the dot, then look for t. An ordinary character gives at most one branch to explore.

At the end of the pattern check the word-ending marker. A [matching prefix](/posts/teaching-kids-day-415-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm) such as `c.` is not automatically a complete word.

A dot stands for exactly one character. The pattern `c..` can match `cat`, but `c...` cannot match that same three-letter word. Check the pattern length when testing the wildcard branch.

A [failed branch](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) at a dot need not end the search. With `car` and `cut` stored, `c.t` fails down the a branch and succeeds down the u branch. Only one branch has to finish at a word.
