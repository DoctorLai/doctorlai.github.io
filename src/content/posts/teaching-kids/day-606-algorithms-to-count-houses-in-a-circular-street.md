---
slug: teaching-kids-day-606-algorithms-to-count-houses-in-a-circular-street
title: "Algorithms to Count Houses in a Circular Street"
description: "How can we count the houses on a circular street without seeing any house numbers?"
date: 2023-06-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Circular traversal, Counting, State marking]
lesson:
  day: 606
  titleZh: "计算环形街道上房屋数的算法设计"
  seconds: 746
  youtube: "4gZTIGhFclU"
  bilibili: https://www.bilibili.com/video/BV1Lu411h7QX/
  xigua: https://www.ixigua.com/7250077730169946685
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-count-houses-in-a-circular-street/
  leetcode: https://leetcode.com/problems/count-houses-in-a-circular-street/
  related: [611]
---

How can we count the houses on a circular street without seeing any house numbers?

If we can open and close doors and know an upper bound `k`, walk `k` steps closing every door encountered. Even if we go around more than once, all doors are now closed.

Open the current door as a marker. Move at least once, then count the steps to the next open door. It must be our marker.

What if the street contains only one house? After opening the marker, one move brings us straight back to it. Testing the door before taking that first step would incorrectly report a street of length zero.

Once we have exactly one open door, we no longer need the upper bound. Count moves until the marked door reappears. The preparation may take longer than a lap, but the measuring walk takes exactly one.
