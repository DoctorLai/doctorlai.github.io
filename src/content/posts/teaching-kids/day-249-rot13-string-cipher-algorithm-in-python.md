---
slug: teaching-kids-day-249-rot13-string-cipher-algorithm-in-python
title: "ROT13 String Cipher Algorithm in Python"
description: "A rotating alphabet is a useful exercise in wraparound arithmetic."
date: 2021-07-26
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 249
  titleZh: "Python 中的 ROT13 字符串密码算法"
  seconds: 1018
  youtube: "eXSeyolqo6s"
  bilibili: https://www.bilibili.com/video/BV16q4y1X7NR/
  helloacm: https://helloacm.com/teaching-kids-programming-rot13-string-cipher-algorithm-in-python/
  practice: https://leetcode.com/problems/shifting-letters/
---

A rotating alphabet is a useful exercise in wraparound arithmetic.

Number the lowercase letters from zero to 25. Adding 13 to the position of `a` gives `n`; applying the same rule to `z` wraps around to `m`. Use the remainder modulo 26 to stay inside the alphabet.

Handle uppercase letters relative to their own starting point and copy punctuation unchanged. Check that `Az!` becomes `Nm!`.
