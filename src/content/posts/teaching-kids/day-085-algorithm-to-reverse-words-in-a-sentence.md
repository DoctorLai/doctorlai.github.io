---
slug: teaching-kids-day-85-algorithm-to-reverse-words-in-a-sentence
title: "Algorithm to Reverse Words in a Sentence"
description: "Reversing the order of words should leave every word readable."
date: 2021-02-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Word reversal, Tokenization, Whitespace]
lesson:
  day: 85
  titleZh: "反转单词算法"
  seconds: 1027
  youtube: "BBEcz_7UbGI"
  bilibili: https://www.bilibili.com/video/BV1zv411a7qS/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithm-to-reverse-words-in-a-sentence/
  practice: https://leetcode.com/problems/reverse-words-in-a-string/
  related: [351, 285]
---

Reversing the order of words should leave every word readable.

Split `red   blue green` into words, [reverse the list](/posts/teaching-kids-day-4-reversing-a-list-using-stack) and join with single spaces. The result is `green blue red`, not a sentence written backwards character by character.

Compare Python's `split()` with `split(' ')` on a string with leading spaces. Which one produces empty words?

With no argument, `split` treats runs of whitespace as separators and trims them at the ends. Splitting on a literal space also reports the empty pieces.

```python
s = "  red   blue "
print(s.split(), s.split(" "))  # ['red', 'blue'] ['', '', 'red', '', '', 'blue', '']
```

Reversing twice restores the word order. It also shows us what the operation loses: after splitting and joining, a tab between words has already become a single space.
