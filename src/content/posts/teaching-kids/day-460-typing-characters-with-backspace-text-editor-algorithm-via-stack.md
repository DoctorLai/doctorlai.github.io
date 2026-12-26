---
slug: teaching-kids-day-460-typing-characters-with-backspace-text-editor-algorithm-via-stack
title: "Typing Characters with Backspace (Text Editor Algorithm via Stack)"
description: "An editor's backspace operation acts on the most recent surviving character."
date: 2022-04-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Text editing, Backspace, Stacks]
lesson:
  day: 460
  titleZh: "使用退格键敲入字符(文本编辑器, 堆栈)"
  seconds: 796
  youtube: "6TkKXYOU7iQ"
  bilibili: https://www.bilibili.com/video/BV1t34y1a7Um/
  xigua: https://www.ixigua.com/7092658621544301063
  helloacm: https://helloacm.com/teaching-kids-programming-typing-characters-with-backspace-text-editor-algorithm/
  practice: https://leetcode.com/problems/backspace-string-compare/
  related: [690, 109]
---

An editor's backspace operation acts on the most recent surviving character.

Read `ab<-c` as a, b, a backspace token and c. Push ordinary characters onto a [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) and pop for the two-character token. The remaining text is `ac`.

Advance the input pointer past both characters of the token. A backspace at the beginning should not try to pop an empty stack.

Treating the backspace token as two ordinary characters would put both of them into the result. Read the input position separately from the output stack size so one token can consume two input characters and remove one output character.

To compare two edited strings, we can also read backwards. Each backspace adds one letter to skip. Once the skip count reaches zero, the next ordinary letter is a surviving character to compare.
