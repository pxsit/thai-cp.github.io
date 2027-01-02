---
title: Monotonic Deque
author: Pasit
---

ควรอ่าน [Deque](../dsa-basic/queue.md#deque), [Sliding Window](two-pointers.md#sliding-window) และ [Monotonic Stack](monotonic-stack.md) มาก่อน

## [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)

มีจำนวนเต็ม $n$ ตัว ให้หาค่ามากที่สุดของทุกช่วงที่ยาว $k$

ถ้าไล่ดูทุกตัวในแต่ละช่วงจะใช้เวลา $\mathcal{O}(nk)$

ถ้า $j < i$ และ $a_j \le a_i$ ตำแหน่ง $j$ จะไม่เป็นค่ามากที่สุดอีก เพราะ $i$ มีค่าไม่น้อยกว่าและออกจากช่วงทีหลัง เราจึงทิ้ง $j$ ได้เหมือนใน monotonic stack แต่ครั้งนี้ต้องเอาตัวที่หลุดจากช่วงออกทางด้านหน้าด้วย จึงใช้ deque แทน

เมื่อมาถึง $i$

1. pop ด้านหลังออกจนกว่าค่าของตัวหลังสุดจะมากกว่า $a_i$ แล้ว push $i$
2. ถ้าตัวหน้าสุดหลุดจากช่วงแล้ว ให้ pop ด้านหน้าออก
3. ตัวหน้าสุดคือค่ามากที่สุดของช่วง

เช่น `a = [1, 3, -1, -3, 5, 3]` และ $k = 3$

| $i$ | $a_i$ | ค่าใน deque | ค่ามากที่สุด |
| --- | --- | --- | --- |
| 0 | 1 | 1 | |
| 1 | 3 | 3 | |
| 2 | -1 | 3 -1 | 3 |
| 3 | -3 | 3 -1 -3 | 3 |
| 4 | 5 | 5 | 5 |
| 5 | 3 | 5 3 | 5 |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for(int &x : a) cin >> x;

    deque<int> dq;
    for(int i = 0; i < n; i++){
        while(!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if(dq.front() <= i - k) dq.pop_front();
        if(i >= k - 1) cout << a[dq.front()] << ' ';
    }
}
```

แต่ละตำแหน่งเข้าและออกจาก deque ไม่เกินอย่างละครั้ง จึงใช้เวลา $\mathcal{O}(n)$

## [Maximum Subarray Sum II](https://cses.fi/problemset/task/1644)

มีจำนวนเต็ม $n$ ตัว ให้หาผลรวมที่มากที่สุดของช่วงที่ยาวตั้งแต่ $a$ ถึง $b$

ให้ `p` เป็น [prefix sum](../dsa-basic/prefix-sum.md) ผลรวมของช่วงที่จบที่ $r$ คือ $p_r - p_l$ โดยที่ $r - b \le l \le r - a$

เมื่อ $r$ คงที่ เราต้องการ $p_l$ ที่น้อยที่สุด และเมื่อ $r$ เพิ่มขึ้น 1 ช่วงของ $l$ ก็เลื่อนไปทางขวา 1 จึงใช้ monotonic deque เก็บค่าน้อยที่สุดได้

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n, a, b;
    cin >> n >> a >> b;
    vector<long long> p(n + 1, 0);
    for(int i = 1; i <= n; i++){
        cin >> p[i];
        p[i] += p[i - 1];
    }

    deque<int> dq;
    long long best = LLONG_MIN;
    for(int r = a; r <= n; r++){
        int l = r - a;
        while(!dq.empty() && p[dq.back()] >= p[l]) dq.pop_back();
        dq.push_back(l);
        if(dq.front() < r - b) dq.pop_front();
        best = max(best, p[r] - p[dq.front()]);
    }
    cout << best;
}
```

ใช้เวลา $\mathcal{O}(n)$

## โจทย์ฝึกฝน (Practice Problems)

- [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)
- [Maximum Subarray Sum II](https://cses.fi/problemset/task/1644)
- [เขื่อนกันคลื่น (TOI12)](https://programming.in.th/tasks/toi12_barrier)
- [Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/)
- [พิสัยพิเศษ (range)](https://programming.in.th/tasks/2030)
- [Jump Game VI](https://leetcode.com/problems/jump-game-vi/) (ใช้ [DP](../dp/intro.md))
- [ส่งกระแสไฟฟ้า (TOI8)](https://programming.in.th/tasks/toi8_electricity) (ใช้ [DP](../dp/intro.md))
