---
slug: teaching-kids-day-186-largest-anagram-group
title: "Largest Anagram Group"
description: "An anagram group needs a name that ignores letter order but remembers multiplicity."
date: 2021-05-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Anagrams, Sorting, Frequency counting]
lesson:
  day: 186
  titleZh: "最大的Anagram组的字符串数"
  seconds: 1071
  youtube: "osI8ViUY3Ic"
  bilibili: https://www.bilibili.com/video/BV19o4y117Jj/
  helloacm: https://helloacm.com/teaching-kids-programming-largest-anagram-group/
  practice: https://leetcode.com/problems/group-anagrams/
  related: [464, 12]
---

An anagram group needs a name that ignores letter order but remembers multiplicity.

The words `tea`, `ate` and `eat` all sort to `aet`. The word `teat` has a different key because of the extra t. Count how often each key occurs and keep the largest count.

For a small fixed alphabet, try a tuple of letter counts instead of sorting every word.

The sorted letters can be stored as a tuple so that the key can be used in a [dictionary](/posts/teaching-kids-day-298-introduction-to-hash-function). The [largest frequency](/posts/teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number) is enough if we do not need the words themselves.

```python
from collections import Counter
words = ["tea", "ate", "eat", "teat"]
groups = Counter(tuple(sorted(word)) for word in words)
print(max(groups.values(), default=0))  # 3
```

A frequency key can avoid sorting. For words over a fixed alphabet, put the count of a in slot zero, b in slot one and so on. Including the zero counts keeps different letters in different slots.
