---
slug: teaching-kids-day-599-introduction-to-units-of-information-byte-kb-mb-gb-tb-pb
title: "Introduction to Units of Information (Byte, KB, MB, GB, TB, PB)"
description: "Why can two programs report different sizes for the same file?"
date: 2023-05-31
updated: 2026-12-28
tags: [Teaching Kids Programming, Data formats, Bits and bytes, Storage units, Binary prefixes]
lesson:
  day: 599
  titleZh: "字节(Byte)等信息单元简介"
  seconds: 370
  youtube: "QgLCqIoufAw"
  bilibili: https://www.bilibili.com/video/BV17W4y1X7Qo/
  xigua: https://www.ixigua.com/7240900779622531596
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-units-of-information-byte-kb-mb-gb-tb-pb/
  practice: https://leetcode.com/problems/utf-8-validation/
  related: [35, 72]
---

Why can two programs report different sizes for the same file?

A byte contains eight bits. A decimal kilobyte is 1,000 bytes, while a kibibyte is 1,024. At the next level, a megabyte is 1,000,000 bytes and a mebibyte is 1,048,576.

Convert a file of 2,097,152 bytes both ways. It is exactly two mebibytes but a little over two megabytes. The UTF-8 exercise explores another distinction: one character can occupy several bytes.

A network speed in megabits per second uses bits, whereas a file size in megabytes uses bytes. Ignoring overhead, a 10 MB file contains 80 megabits and takes four seconds to transfer at 20 megabits per second.

In UTF-8, a euro sign uses three bytes and an ordinary digit uses one. A file containing just `€5` takes four bytes before any line ending. Counting visible characters would predict the wrong size.

MS-DOS counted in steps of 1,024. It reported [640 KB of memory](/posts/2026/joining-my-dream-company-microsoft) as 655,360 bytes.
