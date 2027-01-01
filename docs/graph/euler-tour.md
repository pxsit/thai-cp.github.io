---
title: Euler Tour
author: Pasit Sangprachathanarak
---

ควรอ่าน [Graph Traversal](graph-traversal.md) และ [Prefix Sum](../dsa-basic/prefix-sum.md) มาก่อน

มี tree $n$ vertex มี 1 เป็น root แต่ละ vertex มีค่า $v_i$ มีคำถาม $q$ ข้อ แต่ละข้อถามผลรวมของค่าทั้งหมดใน **subtree** ของ $s$ (ตัว $s$ เองและทุกตัวที่อยู่ใต้ $s$)

```mermaid
graph TB
    1((1)) --- 2((2))
    1 --- 3((3))
    2 --- 4((4))
    2 --- 5((5))
    5 --- 7((7))
    3 --- 6((6))
```

| vertex | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ค่า | 3 | 1 | 4 | 1 | 5 | 9 | 2 |

subtree ของ 2 มี 2, 4, 5, 7 ผลรวมคือ $1 + 1 + 5 + 2 = 9$

ถ้า DFS ใหม่ทุกคำถาม ข้อหนึ่งอาจต้องเดินเกือบทั้ง tree รวมเป็น $\mathcal{O}(nq)$

แต่ถ้าเป็น array เราถามผลรวมของช่วงด้วย prefix sum ได้ทันที **Euler tour** จึงแปลง tree ให้เป็น array โดยทำให้ทุก subtree กลายเป็นช่วงติดกัน

!!! note "ระวังสับสนกับ Eulerian circuit"
    Eulerian path และ Eulerian circuit คือการเดินผ่านทุก edge ของกราฟครั้งเดียว เป็นคนละเรื่องกับบทนี้

## แปลง tree เป็น array

DFS จาก root แล้วแจกหมายเลขตามลำดับที่เข้าเยี่ยม แต่ละ vertex จำเลขสองตัว

- `tin[u]` = หมายเลขของ $u$ ได้ตอนเข้า `dfs(u)`
- `tout[u]` = หมายเลขล่าสุดที่แจกไป ตอนที่ `dfs(u)` เสร็จ

```cpp
int timer = 0;

void dfs(int u, int p){
    tin[u] = ++timer;
    for(int v : adj[u]){
        if(v != p) dfs(v, u);
    }
    tout[u] = timer;
}
```

ระหว่างที่ `dfs(u)` ทำงาน DFS จะเดินอยู่ใน subtree ของ $u$ เท่านั้น และจะไม่ออกไปจนกว่าจะเยี่ยมครบทุกตัว หมายเลขที่แจกในช่วงนี้จึงเป็นของ subtree ของ $u$ ทั้งหมด

| ตำแหน่ง | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| vertex | 1 | 2 | 4 | 5 | 7 | 3 | 6 |
| ค่า | 3 | 1 | 1 | 5 | 2 | 4 | 9 |

`tin[2] = 2` และ `tout[2] = 5` ช่วงนี้มี 2, 4, 5, 7 ตรงกับ subtree ของ 2

กด "ขั้นถัดไป" ดูได้เลย ทุกครั้งที่ `dfs` เสร็จ ช่วงของ subtree นั้นจะถูกไฮไลต์

<div class="widget" data-widget="euler-tour"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## สมบัติสำคัญ

!!! warning "ใช้กับ rooted tree เท่านั้น"
    subtree และ ancestor มีความหมายก็ต่อเมื่อ tree มี root ถ้าโจทย์ไม่ได้กำหนดมา ต้องเลือก root ก่อน และถ้าเปลี่ยน root ต้องทำ Euler tour ใหม่

1. **subtree property**: $v$ อยู่ใน subtree ของ $u$ ก็ต่อเมื่อ $tin[u] \le tin[v] \le tout[u]$
2. **subtree range**: subtree ของ $u$ คือช่วง $[tin[u],\ tout[u]]$ พอดี คำถามบน subtree จึงกลายเป็นคำถามบนช่วงของ array (subtree query = range query)
3. **subtree size**: $tout[u] - tin[u] + 1$
4. **ancestor**: $u$ เป็น ancestor ของ $v$ ก็ต่อเมื่อ $tin[u] \le tin[v]$ และ $tout[v] \le tout[u]$ คือช่วงของ $v$ ซ้อนอยู่ในช่วงของ $u$ (นับว่า $u$ เป็น ancestor ของตัวเองด้วย)

ช่วงของสอง vertex จะซ้อนกันหรือแยกกันเลยเท่านั้น ไม่มีทางเหลื่อมกันบางส่วน

## ผลรวมของ subtree

ทำ prefix sum ตามลำดับของ `tin` แล้วผลรวมของ subtree คือ `pre[tout[s]] - pre[tin[s] - 1]`

input บรรทัดแรกคือ `n q` ตามด้วยค่าของแต่ละ vertex, edge อีก $n - 1$ บรรทัด แล้วคำถามบรรทัดละตัว

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> adj;
vector<int> tin, tout;
int timer = 0;

void dfs(int u, int p){
    tin[u] = ++timer;
    for(int v : adj[u]){
        if(v != p) dfs(v, u);
    }
    tout[u] = timer;
}

int main(){
    int n, q;
    cin >> n >> q;
    vector<long long> val(n + 1);
    for(int i = 1; i <= n; i++) cin >> val[i];
    adj.resize(n + 1);
    for(int i = 0; i < n - 1; i++){
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    tin.resize(n + 1);
    tout.resize(n + 1);
    dfs(1, 0);

    vector<long long> pre(n + 1, 0);
    for(int i = 1; i <= n; i++) pre[tin[i]] = val[i];  // วางค่าตามตำแหน่งใหม่
    for(int i = 1; i <= n; i++) pre[i] += pre[i - 1];

    while(q--){
        int s;
        cin >> s;
        cout << pre[tout[s]] - pre[tin[s] - 1] << '\n';
    }
}
```

DFS และ prefix sum ใช้ $\mathcal{O}(n)$ แต่ละคำถามใช้ $\mathcal{O}(1)$ รวมเป็น $\mathcal{O}(n + q)$

ถ้า tree เป็นเส้นตรง DFS จะลึกถึง $n$ ชั้น เครื่องตัวเองอาจ stack เต็มแม้บน grader จะผ่าน ถ้าโปรแกรมพังเฉพาะเคสนี้ให้สงสัยเรื่อง stack ก่อน

## เช็กว่าเป็น ancestor ไหม

ใช้สมบัติข้อ 4 ได้ตรง ๆ

```cpp
bool isAncestor(int u, int v){
    return tin[u] <= tin[v] && tout[v] <= tout[u];
}
```

ตอบได้ใน $\mathcal{O}(1)$ จากตัวอย่าง ช่วงของ 7 คือ $[5, 5]$

- 2 มีช่วง $[2, 5]$ ครอบช่วงของ 7 จึงเป็น ancestor ของ 7
- 3 มีช่วง $[6, 7]$ ไม่ครอบ จึงไม่ใช่

## [นับตัวที่ความลึก d ใน subtree](https://atcoder.jp/contests/abc202/tasks/abc202_e)

ถามว่าใน subtree ของ $u$ มีกี่ตัวที่อยู่ลึกจาก root เท่ากับ $d$

เก็บ `tin` แยกตามความลึก `at[d]` คือรายการ `tin` ของทุกตัวที่ลึก $d$ แล้วนับว่ามีกี่ตัวที่อยู่ในช่วง `tin[u]` ถึง `tout[u]`

DFS แจก `tin` จากน้อยไปมาก ถ้าใส่ `at` ตอนเข้า `dfs` แต่ละรายการจะเรียงอยู่แล้ว ใช้ [binary search](../dsa-basic/binary-search.md) ได้ทันที

```cpp
vector<vector<int>> at;               // ต้องมีขนาด n เพราะความลึกไม่เกิน n - 1

void dfs(int u, int p, int depth){
    tin[u] = ++timer;
    at[depth].push_back(tin[u]);
    for(int v : adj[u]){
        if(v != p) dfs(v, u, depth + 1);
    }
    tout[u] = timer;
}

int countAtDepth(int u, int d){
    auto l = lower_bound(at[d].begin(), at[d].end(), tin[u]);
    auto r = upper_bound(at[d].begin(), at[d].end(), tout[u]);
    return r - l;
}
```

แต่ละคำถามใช้เวลา $\mathcal{O}(\log n)$

## โจทย์ฝึกฝน (Practice Problems)

- [Subordinates](https://cses.fi/problemset/task/1674)
- [CF 1328E: Tree Queries](https://codeforces.com/problemset/problem/1328/E)
- [ABC202 E: Count Descendants](https://atcoder.jp/contests/abc202/tasks/abc202_e)
- [CF 570D: Tree Requests](https://codeforces.com/problemset/problem/570/D)

## อ่านเพิ่มเติม

- [Euler Tour Technique](https://usaco.guide/gold/tree-euler) (USACO Guide)
