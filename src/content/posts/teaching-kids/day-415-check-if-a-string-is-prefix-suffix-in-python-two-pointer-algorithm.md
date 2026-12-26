---
slug: teaching-kids-day-415-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm
title: "Check if a String is Prefix/Suffix in Python (Two Pointer Algorithm)"
description: "A prefix comparison ends as soon as a character differs or the whole prefix has matched."
date: 2022-02-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Strings, Prefixes and suffixes, Python]
lesson:
  day: 415
  titleZh: "前缀/后缀字符串算法(双指针)"
  seconds: 606
  youtube: "f5wTFjS-rZ4"
  bilibili: https://www.bilibili.com/video/BV1d44y1T7KV/
  xigua: https://www.ixigua.com/7069500120164893215
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/counting-words-with-a-given-prefix/
  related: [187, 250]
---

A prefix comparison ends as soon as a character differs or the whole prefix has matched.

For `sun`, the words `sunny` and `sunset` qualify, but `Sunday` fails a [case-sensitive comparison](/posts/teaching-kids-day-72-introduction-to-ascii). A word shorter than the required prefix cannot qualify.

Try the same idea from the right for suffixes. In Python, compare your loop with `startswith` and `endswith`, including the empty string.

The empty prefix and suffix both match every word. Be careful with a handwritten suffix check using `word[-n:]`: when `n` is zero, Python treats `-0` as zero and returns the entire word.

For prefix `app`, both `apple` and `application` qualify but `pineapple` does not. A search that accepts a match halfway through a word is checking a substring instead.
