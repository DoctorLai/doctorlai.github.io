---
slug: teaching-kids-day-157-remove-vowels-from-a-string
title: "Remove Vowels from a String"
description: "Deleting letters is easier if we collect the characters we want to keep."
date: 2021-04-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Vowels, Character filtering, Sets]
lesson:
  day: 157
  titleZh: "删除字符串中的元音字符的算法"
  seconds: 755
  youtube: "5bLCOQhEa9c"
  bilibili: https://www.bilibili.com/video/BV1fK4y1o74u/
  helloacm: https://helloacm.com/teaching-kids-programming-remove-vowels-from-a-string/
  practice: https://leetcode.com/problems/remove-vowels-from-a-string/
  related: [591, 161, 598]
---

Deleting letters is easier if we collect the characters we want to keep.

For `sequoia`, test each character against a [set of vowels](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). Only s and q survive, in that order. Joining the survivors avoids rebuilding the string after every deletion.

Try `Apple` next. Should a capital A be treated like a lowercase a? Make that decision explicit in the membership test.

Lowercase only the character used in the test. That way an uppercase consonant survives with its original spelling.

```python
text = "Apple Pie"
print("".join(c for c in text if c.lower() not in "aeiou"))  # ppl P
```

Try deleting the vowels twice. The second pass must leave the first result unchanged. If it removes another letter, the first pass probably [skipped a neighbour after a deletion](/posts/teaching-kids-day-254-inplace-algorithms-to-remove-elements).
