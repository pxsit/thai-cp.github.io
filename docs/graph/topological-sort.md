---
title: Topological Sort
author: Pasit Sangprachathanarak
---

ควรอ่าน [Graph Traversal](graph-traversal.md) มาก่อน

มีวิชา $n$ วิชา กับเงื่อนไข $m$ ข้อ แต่ละข้อบอกว่าต้องเรียนวิชา $u$ ก่อนวิชา $v$ ให้หาลำดับการเรียนที่ไม่ผิดเงื่อนไขเลย ([Course Schedule](https://cses.fi/problemset/task/1679))

ให้วิชาเป็น vertex และเงื่อนไขเป็น edge $u \to v$ เราต้องเรียง vertex ให้ทุก edge ชี้จากซ้ายไปขวา ลำดับแบบนี้เรียกว่า **topological order**

```mermaid
graph LR
    1((1)) --> 2((2))
    1 --> 6((6))
    4((4)) --> 2
    2 --> 3((3))
    6 --> 3
    6 --> 5((5))
```

กราฟนี้เรียงได้เป็น `1 4 6 2 5 3` หรือ `4 1 2 6 3 5` ก็ได้ คำตอบมีได้หลายแบบ

แต่ถ้ากราฟมี cycle จะเรียงไม่ได้ เพราะทุกวิชาใน cycle ต้องรอกันเอง กราฟที่เรียงได้จึงต้องเป็น [DAG](graph-terminology.md/#directed-acyclic-graph-dag) เท่านั้น

## Kahn's Algorithm

วิชาที่เรียนได้ทันทีคือวิชาที่ไม่มีอะไรต้องเรียนก่อน หรือ vertex ที่ **in-degree** (จำนวน edge ที่ชี้เข้า) เป็น 0 พอเรียนแล้วก็ลบออกจากกราฟ วิชาอื่นก็อาจเรียนได้เพิ่ม ทำแบบนี้ไปจนหมด

ถ้าวนหาตัวที่ in-degree เป็น 0 จากทุก vertex ใหม่ทุกครั้งจะใช้เวลา $\mathcal{O}(n^2)$ แต่ in-degree เปลี่ยนเฉพาะปลายทางของตัวที่เพิ่งลบ เราจึงเช็กแค่ตัวเหล่านั้น ตัวไหนลดเหลือ 0 ก็ใส่ [queue](../dsa-basic/queue.md) ไว้

| หยิบ | in-degree ที่ลด | queue หลังจบขั้น |
| --- | --- | --- |
| เริ่มต้น | | 1, 4 |
| 1 | `2` เหลือ 1, `6` เหลือ 0 | 4, 6 |
| 4 | `2` เหลือ 0 | 6, 2 |
| 6 | `3` เหลือ 1, `5` เหลือ 0 | 2, 5 |
| 2 | `3` เหลือ 0 | 5, 3 |
| 5 | | 3 |
| 3 | | ว่าง |

ได้ลำดับ `1 4 6 2 5 3`

<div class="widget" data-widget="topological-sort"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

ถ้ามี cycle ทุกตัวใน cycle จะมี in-degree อย่างน้อย 1 ตลอด จึงไม่มีตัวไหนได้เข้า queue สุดท้ายเราจะได้ลำดับที่ยาวไม่ถึง $n$ เช็กตรงนี้ก็รู้ว่ามี cycle

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for(int i = 0; i < m; i++){
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }

    queue<int> q;
    for(int i = 1; i <= n; i++){
        if(indeg[i] == 0) q.push(i);
    }

    vector<int> order;
    while(!q.empty()){
        int u = q.front();
        q.pop();
        order.push_back(u);
        for(int v : adj[u]){
            indeg[v]--;
            if(indeg[v] == 0) q.push(v);
        }
    }

    if((int)order.size() < n) cout << "IMPOSSIBLE\n";  // มี cycle
    else for(int u : order) cout << u << ' ';
}
```

ใช้เวลา $\mathcal{O}(n + m)$

### [Lexicographical Order](https://atcoder.jp/contests/abc223/tasks/abc223_d)

ทุกตัวใน queue หยิบก่อนได้ทั้งนั้น ถ้าโจทย์อยากได้ลำดับที่น้อยที่สุดตามพจนานุกรม ก็หยิบเลขน้อยสุดก่อน แค่เปลี่ยน `queue` เป็น [priority queue](../data-structures/priority-queue.md) แบบ min-heap

```cpp
priority_queue<int, vector<int>, greater<int>> q;
```

กราฟตัวอย่างจะได้ `1 4 2 6 3 5` โดยใช้เวลาเพิ่มเป็น $\mathcal{O}(m + n \log n)$

บางโจทย์ถามว่ามีลำดับที่ถูกต้องแบบเดียวหรือเปล่า ให้ดูว่ามีตอนไหนที่ queue มีมากกว่า 1 ตัวพร้อมกันไหม ถ้าไม่มีเลยและเรียงได้ครบ แปลว่ามีแบบเดียว

<!-- Someone add dfs, i dont know how to explain topo dfs -->

## DP on DAG

โจทย์ส่วนใหญ่ให้คำนวณอะไรบางอย่างบน DAG ต่อ ถ้าทำตาม topological order ตอนหยิบ $u$ ทุกตัวที่ชี้มาหา $u$ จะทำเสร็จแล้ว ค่าของ $u$ จึงเป็นค่าสุดท้าย เอาไปใช้ต่อได้เลย

### [Longest Path](https://atcoder.jp/contests/dp/tasks/dp_g)

หาจำนวน edge ของทางที่ยาวที่สุดใน DAG เริ่มและจบที่ไหนก็ได้

1. **State**: `dp[v]` = จำนวน edge ของทางที่ยาวที่สุดซึ่งจบที่ $v$
2. **Transition**: `dp[v] = max(dp[u] + 1)` จากทุก edge $u \to v$
3. **Base case**: `dp[v] = 0` ถ้าไม่มี edge ชี้เข้า $v$
4. **Answer**: ค่ามากสุดใน `dp`

กราฟตัวอย่างได้ `dp` ของ 1 และ 4 เป็น 0 ของ 2 และ 6 เป็น 1 ของ 3 และ 5 เป็น 2 คำตอบคือ 2

```cpp
// order มาจาก Kahn
vector<int> dp(n + 1, 0);
for(int u : order){
    for(int v : adj[u]) dp[v] = max(dp[v], dp[u] + 1);
}
cout << *max_element(dp.begin(), dp.end());
```

### [Count Paths](https://cses.fi/problemset/task/1681)

นับว่าเดินจาก 1 ไป $n$ ได้กี่วิธี เปลี่ยน `max` เป็นบวก แล้วเริ่มที่ `ways[1] = 1`

```cpp
vector<long long> ways(n + 1, 0);
ways[1] = 1;
for(int u : order){
    for(int v : adj[u]) ways[v] = (ways[v] + ways[u]) % MOD;
}
cout << ways[n];
```

vertex ที่ไปจาก 1 ไม่ถึงจะมี `ways` เป็น 0 จึงไม่กระทบคำตอบ แต่ถ้าหาทางที่ **ยาวที่สุดจาก 1 ไป $n$** ต้องให้ตัวอื่นเริ่มที่ $-\infty$ แล้วข้ามตัวที่ยังเป็น $-\infty$ ไม่อย่างนั้นทางที่เริ่มจากที่อื่นจะปนเข้ามา

## โจทย์ฝึกฝน (Practice Problems)

### Topological Sort

- [Course Schedule](https://cses.fi/problemset/task/1679)
- [Course Schedule II (LeetCode)](https://leetcode.com/problems/course-schedule-ii/)
- [ABC223 D: Restricted Permutation](https://atcoder.jp/contests/abc223/tasks/abc223_d)
- [CF 510C: Fox And Names](https://codeforces.com/problemset/problem/510/C)
- [ABC216 D: Pair of Balls](https://atcoder.jp/contests/abc216/tasks/abc216_d)
- [CF 1385E: Directing Edges](https://codeforces.com/problemset/problem/1385/E)
- [USACO Gold: Milking Order](http://www.usaco.org/index.php?page=viewproblem2&cpid=838)

### DP on DAG

- [EDPC G: Longest Path](https://atcoder.jp/contests/dp/tasks/dp_g)
- [Game Routes](https://cses.fi/problemset/task/1681)
- [Longest Flight Route](https://cses.fi/problemset/task/1680)
- [เรียงบนต้นไม้ (treeinc)](https://programming.in.th/tasks/1091)
- [USACO Gold: Timeline](http://www.usaco.org/index.php?page=viewproblem2&cpid=1017)
- [CF 919D: Substring](https://codeforces.com/problemset/problem/919/D)
- [Blind Ballot](https://programming.in.th/tasks/o62_mar_c2_blind)
- [Homework](https://programming.in.th/tasks/o66_oct_c1_homework)

## อ่านเพิ่มเติม

- [Topological Sort](https://usaco.guide/gold/toposort) (USACO Guide)
- [CP-Algorithms: Topological Sorting](https://cp-algorithms.com/graph/topological-sort.html) (ภาษาอังกฤษ)
