---
slug: teaching-kids-day-562-algorithms-to-solve-a-min-max-binary-tree-game-queue-recursion-in-place
title: "Algorithms to Solve a Min Max Binary Tree Game (Queue, Recursion, In-place)"
description: "Each round of the min-max game halves the number of entries."
date: 2023-01-30
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 562
  titleZh: "解决最小最大二叉树游戏的算法(队列, 递归, In-place)"
  seconds: 1303
  youtube: "2WXimXdtklQ"
  bilibili: https://www.bilibili.com/video/BV1Xe4y1N7mw/
  xigua: https://www.ixigua.com/7196636384403456572
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-solve-a-min-max-binary-tree-game/
  leetcode: https://leetcode.com/problems/min-max-game/
---

Each round of the min-max game halves the number of entries.

Take `[3, 5, 2, 8]`. The first pair contributes its minimum, 3. The second contributes its maximum, 8. The next round takes the minimum of those two, leaving 3.

Write results into the beginning of the same array. At each step the destination is no farther right than the pair we just finished reading.

Each round starts on a minimum again. Choosing the operation from the position in the new row, rather than the value at that position, keeps the pattern independent of the input.

```python
a = [3, 5, 2, 8]
while len(a) > 1:
    pairs = zip(a[::2], a[1::2])
    a = [(min if i % 2 == 0 else max)(x, y) for i, (x, y) in enumerate(pairs)]
print(a[0])  # 3
```
