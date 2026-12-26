---
slug: teaching-kids-day-573-second-highest-distinct-record-using-sql-and-python
title: "Second Highest Distinct Record using SQL and Python"
description: "What does “second highest” mean if the top salary occurs twice?"
date: 2023-03-02
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, DISTINCT, Ranking, Python]
lesson:
  day: 573
  titleZh: "SQL/Python找数据库中第二高的记录"
  seconds: 712
  youtube: "nBH1yvM3xwM"
  bilibili: https://www.bilibili.com/video/BV1e8411c7Vn/
  xigua: https://www.ixigua.com/7208607340424233530
  helloacm: https://helloacm.com/teaching-kids-programming-second-highest-distinct-record-using-sql/
  leetcode: https://leetcode.com/problems/second-highest-salary/
  related: [517, 597, 288]
---

What does “second highest” mean if the top salary occurs twice?

For `[90, 90, 75, 60]`, the second row after sorting still holds 90. The second distinct value is 75. In SQL remove duplicates before skipping the first row; in Python [sort a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) or track two distinct leaders.

If every salary is equal, the result should indicate a missing value rather than repeat the maximum.

A set removes the tie at the top before we select a position. Test both a real runner-up and a table with only one distinct salary.

```python
def second(values):
    ranked = sorted(set(values), reverse=True)
    return ranked[1] if len(ranked) >= 2 else None


print(second([90, 90, 75, 60]), second([90, 90]))  # 75 None
```

A second way to phrase the query is to find the largest salary **below** the maximum. Every copy of the top salary is then excluded by the same strict comparison.
