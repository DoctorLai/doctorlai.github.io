---
slug: teaching-kids-day-397-top-down-and-bottom-up-recursive-algorithms-to-determine-a-balanced-binary-tree
title: "Top Down and Bottom Up Recursive Algorithms to Determine a Balanced Binary Tree"
description: "Checking balance can take much longer if we repeatedly measure the same branches."
date: 2022-02-01
tags: [Teaching Kids Programming, Trees]
lesson:
  day: 397
  titleZh: "平衡二叉树的二种递归算法: 自上而下和自下而上"
  seconds: 1338
  youtube: "sNR7phz7ku4"
  bilibili: https://www.bilibili.com/video/BV1AR4y1M7et/
  xigua: https://www.ixigua.com/7059876415855919630
  helloacm: https://helloacm.com/teaching-kids-programming-top-down-and-bottom-up-recursive-algorithms-to-determine-a-balanced-binary-tree/
  leetcode: https://leetcode.com/problems/balanced-binary-tree/
---

Checking balance can take much longer if we repeatedly measure the same branches.

A top-down solution compares the heights at each node and then checks the children. A bottom-up solution returns the height it has just computed, or a special value if any imbalance was found.

Try a three-node chain. Its root sees heights two and zero, so the failure must propagate even if a larger enclosing tree looks balanced at the top.

A sentinel such as -1 works because a real height is never negative. Test for that sentinel before adding one. Otherwise an unbalanced child could appear to be an ordinary empty branch at its parent.
