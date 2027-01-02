---
title: Coordinate Compression
author: Pasit
---

ควรอ่าน [Sorting Algorithms](../dsa-basic/sorting.md), [Binary Search](../dsa-basic/binary-search.md) และ [Prefix Sum](../dsa-basic/prefix-sum.md) มาก่อน

บางโจทย์มีข้อมูลแค่ $2 \times 10^5$ ตัว แต่ค่าใหญ่ถึง $10^9$ จึงใช้ค่าเป็น index ของ array ตรง ๆ ไม่ได้

ถ้าโจทย์สนใจแค่ว่าตัวไหนน้อยกว่าหรือมากกว่ากัน เราเปลี่ยนแต่ละค่าเป็นลำดับของค่านั้นแทนได้ วิธีนี้เรียกว่า **coordinate compression**

| ค่าเดิม | 50 | 1000000000 | 7 | 50 |
| --- | --- | --- | --- | --- |
| ค่าใหม่ | 1 | 2 | 0 | 1 |

1. คัดลอกทุกค่าไปไว้ใน `v` แล้วเรียงจากน้อยไปมาก
2. ตัดตัวซ้ำออก
3. ค่าใหม่ของ `x` คือตำแหน่งของ `x` ใน `v` ซึ่งหาได้ด้วย `lower_bound`

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<int> a(n);
    for(int &x : a) cin >> x;

    vector<int> v = a;
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());  // ตัดตัวซ้ำ
    for(int &x : a) x = lower_bound(v.begin(), v.end(), x) - v.begin();

    for(int x : a) cout << x << ' ';
}
```

ใช้เวลา $\mathcal{O}(n \log n)$ ถ้าต้องการค่าเดิมของ `a[i]` ให้ดูที่ `v[a[i]]`

## [Covered Points Count](https://codeforces.com/problemset/problem/1000/C)

มีช่วง $[l_i, r_i]$ จำนวน $n$ ช่วง โดยที่ $n \le 2 \times 10^5$ และ $0 \le l_i \le r_i \le 10^{18}$ สำหรับทุก $k$ ตั้งแต่ 1 ถึง $n$ ให้ตอบว่ามีจำนวนเต็มกี่ตัวที่อยู่ใน $k$ ช่วงพอดี

ถ้าพิกัดเล็ก เราใช้ [Difference Array](../dsa-basic/prefix-sum.md#difference-array) ได้ โดยบวก 1 ที่ $l_i$ และลบ 1 ที่ $r_i + 1$

จำนวนช่วงที่ทับกันจะเปลี่ยนเฉพาะที่ $l_i$ กับ $r_i + 1$ เท่านั้น จึง compress แค่จุดพวกนี้ ซึ่งมีไม่เกิน $2n$ จุด

หลัง compress แล้ว index `i` จะแทนจำนวนเต็มตั้งแต่ `v[i]` ถึง `v[i + 1] - 1` รวม `v[i + 1] - v[i]` ตัว

เช่น ช่วง $[0, 3]$, $[1, 3]$ และ $[3, 8]$ จะได้ `v = [0, 1, 3, 4, 9]`

| `i` | จำนวนเต็ม | กี่ตัว | ทับกันกี่ช่วง |
| --- | --- | --- | --- |
| 0 | 0 | 1 | 1 |
| 1 | 1 ถึง 2 | 2 | 2 |
| 2 | 3 | 1 | 3 |
| 3 | 4 ถึง 8 | 5 | 1 |

คำตอบของ $k = 1, 2, 3$ จึงเป็น 6, 2, 1

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<long long> l(n), r(n), v;
    for(int i = 0; i < n; i++){
        cin >> l[i] >> r[i];
        r[i]++;  // จุดที่ออกจากช่วงคือ r + 1
        v.push_back(l[i]);
        v.push_back(r[i]);
    }
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());

    vector<int> d(v.size(), 0);
    for(int i = 0; i < n; i++){
        d[lower_bound(v.begin(), v.end(), l[i]) - v.begin()]++;
        d[lower_bound(v.begin(), v.end(), r[i]) - v.begin()]--;
    }

    vector<long long> ans(n + 1, 0);
    int cover = 0;
    for(int i = 0; i + 1 < (int)v.size(); i++){
        cover += d[i];
        ans[cover] += v[i + 1] - v[i];
    }
    for(int k = 1; k <= n; k++) cout << ans[k] << ' ';
}
```

ใช้เวลา $\mathcal{O}(n \log n)$

## โจทย์ฝึกฝน (Practice Problems)

- [Rank Transform of an Array](https://leetcode.com/problems/rank-transform-of-an-array/)
- [ABC213 C: Reorder Cards](https://atcoder.jp/contests/abc213/tasks/abc213_c)
- [Restaurant Customers](https://cses.fi/problemset/task/1619)
- [ABC188 D: Snuke Prime](https://atcoder.jp/contests/abc188/tasks/abc188_d)
- [CF 1000C: Covered Points Count](https://codeforces.com/problemset/problem/1000/C)
