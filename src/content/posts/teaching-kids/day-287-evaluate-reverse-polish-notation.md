---
slug: teaching-kids-day-287-evaluate-reverse-polish-notation
title: "Evaluate Reverse Polish Notation"
description: "A postfix expression tells us when both operands are ready."
date: 2021-09-16
tags: [Teaching Kids Programming, Stacks and queues]
lesson:
  day: 287
  titleZh: "通过堆栈计算逆波兰表达式(RPN)的算法"
  seconds: 1065
  youtube: "fOd-7zMRwi8"
  bilibili: https://www.bilibili.com/video/BV13f4y1w78P/
  helloacm: https://helloacm.com/teaching-kids-programming-evaluate-reverse-polish-notation/
  leetcode: https://leetcode.com/problems/evaluate-reverse-polish-notation/
---

A postfix expression tells us when both operands are ready.

Read `8 3 - 2 *`. Push 8 and 3, then pop twice for subtraction. The first value removed is the right operand, so compute `8 - 3`. Push 5 and multiply by 2 to get 10.

Swapping the pop order can go unnoticed with addition. Test subtraction and division as well.
