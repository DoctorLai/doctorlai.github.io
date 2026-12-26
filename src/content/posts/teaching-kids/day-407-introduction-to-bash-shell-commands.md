---
slug: teaching-kids-day-407-introduction-to-bash-shell-commands
title: "Introduction to BASH shell/commands"
description: "A terminal prompt has a location, even when no folder window is open."
date: 2022-02-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Bash, Command line, Directory navigation]
lesson:
  day: 407
  titleZh: "BASH命令简介"
  seconds: 950
  youtube: "0JJCRJxWQ8Q"
  bilibili: https://www.bilibili.com/video/BV1QS4y1G7z2/
  xigua: https://www.ixigua.com/7064677146798588424
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-bash-commands/
  practice: https://leetcode.com/problems/tenth-line/
  related: [311]
---

A terminal prompt has a location, even when no folder window is open.

Use `pwd` to see the current directory and `ls` to list its contents. In a practice folder with a subdirectory named `notes`, `cd notes` changes the location and `cd ..` returns to the parent.

Compare the two outputs of `pwd`. Why does the same relative filename refer to different places after changing directories?

A path starting with a slash is measured from the filesystem root. A relative path starts in the current directory instead. Try predicting where `cd ..` will take you before checking with `pwd`.

For the tenth-line exercise, count line breaks rather than words. A blank line still takes a position. A file with nine lines should produce no tenth line at all.
