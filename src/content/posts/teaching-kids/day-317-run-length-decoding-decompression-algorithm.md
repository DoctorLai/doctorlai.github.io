---
slug: teaching-kids-day-317-run-length-decoding-decompression-algorithm
title: "Run-Length Decoding/Decompression Algorithm"
description: "A run length can contain more than one digit."
date: 2021-10-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Run-length decoding, Decompression, Parsing]
lesson:
  day: 317
  titleZh: "行程解码/解压缩算法 (Run-Length)"
  seconds: 1260
  youtube: "eDTS0GrKMC8"
  bilibili: https://www.bilibili.com/video/BV1f44y1v78h/
  xigua: https://www.ixigua.com/7024214454866805255
  helloacm: https://helloacm.com/teaching-kids-programming-run-length-decoding-decompression-algorithm/
  practice: https://leetcode.com/problems/decompress-run-length-encoded-list/
  related: [318]
---

A run length can contain more than one digit.

In the notation `12a3b`, the first two characters describe a single count of twelve. [Accumulate the count](/posts/teaching-kids-day-192-check-if-word-equals-summation-of-two-words) with `count = 10 * count + digit` until the letter arrives. Emit that many copies and reset the count.

Check the decoded length before inspecting the letters. This example should produce fifteen characters, not six.

Here the digits are collected before each letter is expanded. Clearing the count after a letter prevents the previous run length leaking into the next one.

```python
count = 0
pieces = []
for c in "12a3b":
    if c.isdigit():
        count = count * 10 + int(c)
    else:
        pieces.append(c * count)
        count = 0
print(len("".join(pieces)))  # 15
```

For the list version the counts and values already occupy separate slots. Pairs `(2, 7)` and `(3, 4)` expand to `[7, 7, 4, 4, 4]`. The sum of the counts predicts the output length before expansion.
