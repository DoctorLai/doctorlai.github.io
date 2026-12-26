---
slug: teaching-kids-day-619-faulty-keyboard-with-an-inverse-key-two-algorithms
title: "Faulty Keyboard with an Inverse Key (Two Algorithms)"
description: "An unusual keyboard reverses everything typed so far whenever it sees i."
date: 2023-08-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, String reversal, Deque, Simulation]
lesson:
  day: 619
  titleZh: "带有反向键的故障键盘/两种算法/双头队列"
  seconds: 977
  youtube: "hvh-aBlNTVw"
  bilibili: https://www.bilibili.com/video/BV1sj411B7jE/
  xigua: https://www.ixigua.com/7267674853518344716
  helloacm: https://helloacm.com/teaching-kids-programming-faulty-keyboard-with-an-inverse-key-two-algorithms/
  leetcode: https://leetcode.com/problems/faulty-keyboard/
  related: [460, 285]
---

An unusual keyboard reverses everything typed so far whenever it sees `i`.

Typing `abi` produces `ba`. Append c, then press i once more, and the text becomes `cab`. Reversing the whole buffer each time works but can revisit many characters.

A [deque](/posts/teaching-kids-day-51-double-ended-queue-to-perform-a-bfs-to-sum-nodes-in-a-tree) and a direction flag avoid those repeated reversals. Insert at the active end and read in the final direction once.

For short strings, the direct simulation makes a useful check on the deque solution. Each occurrence of `i` reverses only the characters already typed.

```python
typed = ""
for key in "abici":
    typed = typed[::-1] if key == "i" else typed + key
print(typed)  # cab
```

Two consecutive presses of the reverse key cancel. Inserting `ii` anywhere in the input must leave the final text unchanged. This gives a test for the direction flag even when the buffer is empty.
