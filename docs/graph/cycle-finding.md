---
title: Cycle Finding
author: Pasit Sangprachathanarak
---

ควรอ่าน [Graph Traversal](graph-traversal.md) มาก่อน

ให้กราฟมาหนึ่งกราฟ ถามว่ามี [cycle](graph-terminology.md/#cycle) ไหม ถ้ามีให้บอกมาหนึ่งวง

| กราฟ | เจอ cycle เมื่อ |
| --- | --- |
| ไม่มีทิศทาง | เจอ vertex ที่เยี่ยมแล้ว ผ่าน edge ที่ไม่ใช่เส้นที่เพิ่งเดินมา |
| มีทิศทาง | เจอ vertex ที่ยังอยู่บนทางเดินปัจจุบันของ DFS |
| ทุก vertex มีทางออกเส้นเดียว | เดินไปเรื่อย ๆ แล้วกลับมาที่เดิม |

## [กราฟไม่มีทิศทาง](https://cses.fi/problemset/task/1669)

```mermaid
graph LR
    1((1)) --- 2((2))
    2 --- 3((3))
    3 --- 4((4))
    4 --- 2
    4 --- 5((5))
```

DFS จาก 1 จะเดิน 1, 2, 3, 4 พออยู่ที่ 4 แล้วมองไปที่ 2 ก็พบว่าเคย visit แล้ว แปลว่ามีทางจาก 2 มาถึง 4 อยู่ก่อน (2, 3, 4) เมื่อรวมกับเส้น `4-2` จึงได้ cycle

แต่ถ้าเช็กแค่ว่า "เจอตัวที่ visit แล้ว" จะผิดทันที ตอนเดินจาก 1 ไป 2 แล้วมองกลับมา ก็เห็น 1 ที่ visit แล้วเหมือนกัน ทั้งที่เป็นเส้นเดิม เราจึงต้องข้ามเส้นที่เพิ่งเดินมา

เราจะจำ **หมายเลข edge** แทนการจำ parent เพราะถ้ามี edge สองเส้นเชื่อมคู่ vertex เดียวกัน สองเส้นนั้นก็เป็น cycle การข้ามทุกเส้นที่ไป parent จะทำให้พลาดกรณีนี้ได้

พอเจอ cycle ก็ไล่ `par` จากปลายเส้นย้อนขึ้นไปจนถึงจุดที่วนมาเจอ

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<vector<pair<int, int>>> adj;  // {ปลายทาง, หมายเลข edge}
vector<int> par;
vector<bool> vis;
int from = -1, to = -1;              // edge ที่ทำให้เกิด cycle

bool dfs(int u, int last){           // last = edge ที่ใช้เดินมาถึง u
    vis[u] = true;
    for(auto [v, id] : adj[u]){
        if(id == last) continue;
        if(vis[v]){
            from = u, to = v;
            return true;
        }
        par[v] = u;
        if(dfs(v, id)) return true;
    }
    return false;
}

int main(){
    int n, m;
    cin >> n >> m;
    adj.resize(n + 1);
    par.assign(n + 1, 0);
    vis.assign(n + 1, false);
    for(int i = 0; i < m; i++){
        int u, v;
        cin >> u >> v;
        adj[u].push_back({v, i});
        adj[v].push_back({u, i});
    }

    for(int s = 1; s <= n; s++){     // กราฟอาจมีหลาย component
        if(!vis[s] && dfs(s, -1)) break;
    }
    if(from == -1){
        cout << "IMPOSSIBLE\n";
        return 0;
    }

    vector<int> cycle = {to};
    for(int x = from; x != to; x = par[x]) cycle.push_back(x);
    cycle.push_back(to);
    cout << cycle.size() << '\n';
    for(int x : cycle) cout << x << ' ';
}
```

ใช้เวลา $\mathcal{O}(n + m)$

ถ้าโจทย์ถามแค่ว่ามีหรือไม่มี ยังมีอีกสองวิธีที่เขียนสั้นกว่า

- **นับ edge**: กราฟที่มี $c$ component และไม่มี cycle จะมี $n - c$ edge พอดี ถ้ามีมากกว่านั้นแปลว่ามี cycle
- **[DSU](dsu.md)**: เพิ่ม edge ทีละเส้น ถ้าปลายสองข้างอยู่กลุ่มเดียวกันอยู่แล้ว เส้นนี้จะทำให้เกิด cycle วิธีนี้เหมาะเมื่อโจทย์ถามว่า cycle แรกเกิดตอนเพิ่มเส้นไหน

## [กราฟมีทิศทาง](https://cses.fi/problemset/task/1678)

```mermaid
graph LR
    1((1)) --> 2((2))
    1 --> 3((3))
    2 --> 4((4))
    3 --> 4
```

กราฟนี้ไม่มี cycle แต่ DFS จะเจอ 4 สองครั้ง ครั้งแรกผ่าน 2 ครั้งที่สองผ่าน 3 ถ้าใช้เงื่อนไขเดิมเราจะตอบผิด

การเจอ 4 ซ้ำจะเป็น cycle ก็ต่อเมื่อ 4 มีทางเดินมาถึงจุดที่เรายืนอยู่ ตอนนั้น `dfs(4)` จะยังทำงานไม่เสร็จ เราจึงแบ่งสถานะเป็นสามแบบ

| `color` | ความหมาย | ถ้าเดินมาเจอ |
| --- | --- | --- |
| 0 | ยังไม่เคยเยี่ยม | DFS ต่อ |
| 1 | กำลังทำอยู่ (ยังอยู่ใน call stack) | เจอ cycle |
| 2 | ทำเสร็จแล้ว | ข้ามไป |

กด "ขั้นถัดไป" แล้วสังเกตว่าตอนเจอ 6 ครั้งที่สองไม่ใช่ cycle แต่ตอนเจอ 4 ครั้งที่สองใช่

<div class="widget" data-widget="directed-cycle"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

??? note "ทำไมวิธีนี้ไม่พลาด cycle"
    สมมติว่ามี cycle อยู่ ให้ $v$ เป็น vertex แรกใน cycle นั้นที่ DFS ไปถึง และให้ $u$ เป็นตัวก่อนหน้า $v$ ใน cycle

    ตอนเริ่ม `dfs(v)` ตัวอื่นใน cycle ยังเป็นสี 0 ทั้งหมด DFS จึงต้องไปถึง $u$ ก่อนที่ `dfs(v)` จะเสร็จ เว้นแต่จะเจอ cycle อื่นก่อน

    เมื่ออยู่ที่ $u$ แล้วมองเส้น $u \to v$ จะเห็น $v$ เป็นสี 1 จึงเจอ cycle แน่นอน

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> adj;
vector<int> par, color;
int from = -1, to = -1;

bool dfs(int u){
    color[u] = 1;                    // กำลังทำ
    for(int v : adj[u]){
        if(color[v] == 1){
            from = u, to = v;
            return true;
        }
        if(color[v] == 0){
            par[v] = u;
            if(dfs(v)) return true;
        }
    }
    color[u] = 2;                    // เสร็จแล้ว
    return false;
}

int main(){
    int n, m;
    cin >> n >> m;
    adj.resize(n + 1);
    par.assign(n + 1, 0);
    color.assign(n + 1, 0);
    for(int i = 0; i < m; i++){
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
    }

    for(int s = 1; s <= n; s++){
        if(color[s] == 0 && dfs(s)) break;
    }
    if(from == -1){
        cout << "IMPOSSIBLE\n";
        return 0;
    }

    vector<int> cycle = {to};
    for(int x = from; x != to; x = par[x]) cycle.push_back(x);
    cycle.push_back(to);
    reverse(cycle.begin(), cycle.end());  // par ไล่ย้อนทิศ edge จึงต้องกลับลำดับ
    cout << cycle.size() << '\n';
    for(int x : cycle) cout << x << ' ';
}
```

ใช้เวลา $\mathcal{O}(n + m)$ ถ้าไม่ต้องการตัว cycle แค่อยากรู้ว่ามีไหม ใช้ [Topological Sort](topological-sort.md) ได้

## [Functional Graph](https://atcoder.jp/contests/abc167/tasks/abc167_d)

มีเมือง $n$ เมือง เมืองที่ $i$ มีเครื่องเทเลพอร์ตไปเมือง $a_i$ เริ่มที่เมือง 1 แล้วเทเลพอร์ต $k$ ครั้ง จะไปอยู่ที่ไหน โดยที่ $k \le 10^{18}$

เดินทีละครั้งไม่ทันแน่นอน แต่ทุก vertex มีทางออกเส้นเดียว และมี vertex แค่ $n$ ตัว เดินไม่เกิน $n$ ครั้งก็ต้องเจอตัวที่เคยผ่าน หลังจากนั้นจะวนที่เดิมตลอด กราฟแบบนี้เรียกว่า **functional graph**

```mermaid
graph LR
    1((1)) --> 2((2))
    2 --> 3((3))
    3 --> 4((4))
    4 --> 5((5))
    5 --> 3
```

ในรูป ส่วนหางคือ 1, 2 ยาว 2 และ cycle คือ 3, 4, 5 ยาว 3

ถ้า $k = 100$ ให้หักหางออก 2 เหลือ 98 แล้ว $98 \bmod 3 = 2$ จึงไปหยุดที่ตำแหน่ง 2 ของ cycle (นับจาก 0) คือเมือง 5

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n + 1);
    for(int i = 1; i <= n; i++) cin >> a[i];

    vector<int> path, pos(n + 1, -1);  // pos[x] = เจอ x เป็นลำดับที่เท่าไร
    int x = 1;
    while(pos[x] == -1){
        pos[x] = path.size();
        path.push_back(x);
        x = a[x];
    }

    int tail = pos[x];                 // ความยาวหาง
    int len = path.size() - tail;      // ความยาว cycle
    if(k < tail) cout << path[k];
    else cout << path[tail + (k - tail) % len];
}
```

ใช้เวลา $\mathcal{O}(n)$

### หาทุก cycle

ถ้าต้องการทุกวงในกราฟ ให้เริ่มเดินจากทุก vertex แล้วจดว่าแต่ละตัวถูกเยี่ยมในรอบของใคร พอเดินจนเจอตัวที่เคยเยี่ยม มีได้สองกรณี

- ถูกเยี่ยมใน **รอบนี้**: เจอ cycle ใหม่
- ถูกเยี่ยมใน **รอบก่อน**: เดินเข้าไปในส่วนที่เคยทำแล้ว ไม่มีอะไรใหม่

```cpp
vector<int> seen(n + 1, 0);            // เยี่ยมในรอบที่เริ่มจากใคร
vector<bool> onCycle(n + 1, false);
int cycles = 0;
for(int s = 1; s <= n; s++){
    int x = s;
    while(seen[x] == 0){
        seen[x] = s;
        x = a[x];
    }
    if(seen[x] != s) continue;
    if(onCycle[x]) continue;
    cycles++;
    while(!onCycle[x]){
        onCycle[x] = true;
        x = a[x];
    }
}
```

แต่ละ vertex ถูกจดครั้งเดียว จึงใช้เวลารวม $\mathcal{O}(n)$

## โจทย์ฝึกฝน (Practice Problems)

### กราฟไม่มีทิศทาง

- [Round Trip](https://cses.fi/problemset/task/1669)
- [CF 510B: Fox And Two Dots](https://codeforces.com/problemset/problem/510/B) (หา cycle บนตาราง)
- [CF 263D: Cycle in Graph](https://codeforces.com/problemset/problem/263/D)

### กราฟมีทิศทาง

- [Round Trip II](https://cses.fi/problemset/task/1678)
- [ABC285 D: Change Usernames](https://atcoder.jp/contests/abc285/tasks/abc285_d)
- [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/)

### Functional Graph

- [CF 1020B: Badge](https://codeforces.com/problemset/problem/1020/B)
- [ABC167 D: Teleporter](https://atcoder.jp/contests/abc167/tasks/abc167_d)
- [ABC241 E: Putting Candies](https://atcoder.jp/contests/abc241/tasks/abc241_e)
- [Planets Cycles](https://cses.fi/problemset/task/1751)
- [อุปกรณ์แปลภาษา (THACO 2020)](https://programming.in.th/tasks/thaco_translator)
- [CF 711D: Directed Roads](https://codeforces.com/problemset/problem/711/D)
- [Ultimate Werewolf](https://programming.in.th/tasks/codecube_154)

## อ่านเพิ่มเติม

- [CP-Algorithms: Finding a cycle](https://cp-algorithms.com/graph/finding-cycle.html) (ภาษาอังกฤษ)
- [Introduction to Functional Graphs](https://usaco.guide/silver/func-graphs) (USACO Guide)
