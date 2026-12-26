---
slug: teaching-kids-day-239-redistribute-characters-to-make-all-strings-equal
title: "Redistribute Characters to Make All Strings Equal"
description: "Moving characters between words preserves the total count of every letter."
date: 2021-07-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Frequency counting, Divisibility]
lesson:
  day: 239
  titleZh: "重新分配字符以使所有字符串相等"
  seconds: 642
  youtube: "Kske_Wmnuyc"
  bilibili: https://www.bilibili.com/video/BV1jb4y1k7a5/
  helloacm: https://helloacm.com/teaching-kids-programming-redistribute-characters-to-make-all-strings-equal/
  leetcode: https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/
  related: [481, 214, 12]
---

Moving characters between words preserves the total count of every letter.

For three words, six copies of a can be shared two per word. A total of four b's cannot be shared equally. Check divisibility by the number of words for every character.

If all [counts](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) divide, build one word from the quotients. Its copies use exactly the original supply.

If one letter fails the [division test](/posts/teaching-kids-day-231-group-integers), we can stop immediately. In the example below, three copies of each letter are just enough to make three copies of `ab`.

```python
from collections import Counter
words = ["aa", "bb", "ab"]
counts = Counter("".join(words))
print(all(n % len(words) == 0 for n in counts.values()))  # True
```

Divisibility gives a recipe for building the result. With six a's and three b's across three words, give each word two a's and one b. Writing them in the same order makes all three words `aab`.
