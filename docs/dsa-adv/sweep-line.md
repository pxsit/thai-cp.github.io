---
title: Sweep Line
author: Pasit
---

ควรอ่าน [Sorting Algorithms](../dsa-basic/sorting.md) มาก่อน

## [Restaurant Customers](https://cses.fi/problemset/task/1619)

มีลูกค้า $n$ คน คนที่ $i$ เข้าร้านเวลา $a_i$ และออกเวลา $b_i$ โดยที่ $n \le 2 \times 10^5$ และ $1 \le a_i < b_i \le 10^9$ เวลาทั้งหมดไม่ซ้ำกัน ให้หาว่ามีลูกค้าอยู่ในร้านพร้อมกันมากที่สุดกี่คน

จำนวนคนในร้านจะเปลี่ยนเฉพาะตอนที่มีคนเข้าหรือออก จึงแปลงลูกค้าแต่ละคนเป็น **event** สองตัว คือ `{a, +1}` และ `{b, -1}`

เรียง event ตามเวลา แล้วไล่ไปทีละตัวพร้อมกับนับจำนวนคนใน `cnt` เหมือนมีเส้นกวาดจากซ้ายไปขวา วิธีนี้จึงเรียกว่า **sweep line**

เช่น ลูกค้า 3 คนอยู่ในร้านช่วงเวลา 5 ถึง 8, 2 ถึง 4 และ 3 ถึง 9

| เวลา | 2 | 3 | 4 | 5 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- |
| event | +1 | +1 | -1 | +1 | -1 | -1 |
| `cnt` | 1 | 2 | 1 | 2 | 1 | 0 |

คำตอบคือ 2

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<pair<int, int>> events;
    for(int i = 0; i < n; i++){
        int a, b;
        cin >> a >> b;
        events.push_back({a, 1});
        events.push_back({b, -1});
    }
    sort(events.begin(), events.end());

    int cnt = 0, best = 0;
    for(auto [x, type] : events){
        cnt += type;
        best = max(best, cnt);
    }
    cout << best;
}
```

ใช้เวลา $\mathcal{O}(n \log n)$

## Event ที่เวลาเท่ากัน

ถ้าคนแรกอยู่เวลา 1 ถึง 3 และคนที่สองอยู่เวลา 3 ถึง 5 จะถือว่าอยู่พร้อมกันหรือไม่ ขึ้นอยู่กับว่าโจทย์นับเวลาที่ออกด้วยไหม

- **ไม่นับเวลาที่ออก** $[a, b)$: ต้องทำ -1 ก่อน +1 โค้ดข้างบนทำแบบนี้อยู่แล้ว เพราะ `sort` เรียง `{3, -1}` ก่อน `{3, 1}`
- **นับเวลาที่ออกด้วย** $[a, b]$: ต้องทำ +1 ก่อน -1 ถ้าเวลาเป็นจำนวนเต็ม ให้ใช้ `{b + 1, -1}` แทน

## ความยาวรวมของช่วง

มีช่วง $n$ ช่วงบนเส้นจำนวน ให้หาความยาวรวมของส่วนที่มีช่วงทับอยู่อย่างน้อยหนึ่งช่วง เช่น 1 ถึง 4, 3 ถึง 6 และ 8 ถึง 9 ได้ $5 + 1 = 6$

ระหว่าง event สองตัวที่อยู่ติดกัน `cnt` จะคงที่ ถ้า `cnt` มากกว่า 0 ก็บวกระยะระหว่างสองตัวนั้น

```cpp
long long total = 0;
int cnt = 0;
for(int i = 0; i + 1 < (int)events.size(); i++){
    cnt += events[i].second;
    if(cnt > 0) total += events[i + 1].first - events[i].first;
}
```

## โจทย์ฝึกฝน (Practice Problems)

- [Restaurant Customers](https://cses.fi/problemset/task/1619)
- [CF 845C: Two TVs](https://codeforces.com/problemset/problem/845/C)
- [ABC188 D: Snuke Prime](https://atcoder.jp/contests/abc188/tasks/abc188_d)
- [ABC256 D: Union of Interval](https://atcoder.jp/contests/abc256/tasks/abc256_d)
- [CF 1000C: Covered Points Count](https://codeforces.com/problemset/problem/1000/C)
- [Room Allocation](https://cses.fi/problemset/task/1164)
- [Nested Ranges Check](https://cses.fi/problemset/task/2168)
- [Lifeguards (USACO 2018 January Silver)](https://usaco.org/index.php?page=viewproblem2&cpid=786)
