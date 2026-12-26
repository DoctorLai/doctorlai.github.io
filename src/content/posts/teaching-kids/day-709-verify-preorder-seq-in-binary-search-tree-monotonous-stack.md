---
slug: teaching-kids-day-709-verify-preorder-seq-in-binary-search-tree-monotonous-stack
title: "Verify Preorder Seq in Binary Search Tree (Monotonous Stack)"
description: "How can a stack expose an impossible preorder traversal without rebuilding the tree?"
date: 2025-06-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Binary search trees, Preorder traversal, Monotonic stack]
lesson:
  day: 709
  titleZh: "单调栈验证二叉搜索树BST先序遍历"
  seconds: 1148
  youtube: "IfY0idcvxmI"
  bilibili: https://www.bilibili.com/video/BV1kL566sEku/
  weibo: https://weibo.com/1858482220/QFyGqe5s1
  facebook: https://www.facebook.com/reel/945908175096147
  helloacm: https://helloacm.com/teaching-kids-programming-verify-preorder-sequence-in-binary-search-tree-monotonous-stack/
  leetcode: https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/
  related: [147, 28, 425]
---

How can a stack expose an impossible preorder traversal without rebuilding the tree?

Read `5, 2, 1, 3, 6, 4`. When 3 arrives, pop 1 and 2. The walk has entered a right branch and cannot go below 2 again. Reading 6 pops 3 and 5, raising that lower bound to 5.

The final 4 violates the new bound. Keep the last popped ancestor as the lower bound and reject any smaller value, assuming distinct keys.

The bound survives even after its owner has [left the stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack). Compare the sequence just before and just after the offending 4 arrives.

```python
def valid(order):
    lower = float("-inf")
    stack = []
    for x in order:
        if x < lower:
            return False
        while stack and stack[-1] < x:
            lower = stack.pop()
        stack.append(x)
    return True


print(valid([5, 2, 1, 3, 6]), valid([5, 2, 1, 3, 6, 4]))  # True False
```

Move the 4 just before the 6 to get `5, 2, 1, 3, 4, 6`. Now 4 is still [allowed in the left subtree](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) of 5. The values are unchanged, but the moment we enter the right subtree has moved.
