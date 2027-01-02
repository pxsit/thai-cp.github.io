---
title: Two Pointers
author: Pasit
---

ควรอ่าน [Sorting Algorithms](../dsa-basic/sorting.md) มาก่อน

**Two Pointers** คือการใช้ตัวชี้สองตัวไล่ไปบน array โดยแต่ละตัวเดินไปทางเดียวและไม่ย้อนกลับ

## [Sum of Two Values](https://cses.fi/problemset/task/1640)

มีจำนวนเต็ม $n$ ตัว โดยที่ $n \le 2 \times 10^5$ ให้หาสองตัวที่บวกกันได้ $x$ แล้วตอบตำแหน่งของทั้งสองตัว

ถ้าลองทุกคู่จะใช้เวลา $\mathcal{O}(n^2)$ ซึ่งช้าเกินไป

ให้เรียงข้อมูลจากน้อยไปมากก่อน แล้วให้ `l` ชี้ตัวแรกและ `r` ชี้ตัวสุดท้าย แต่ละรอบดูผลบวก `a[l] + a[r]`

- น้อยกว่า $x$: เลื่อน `l` ไปทางขวา เพราะ `a[l]` บวกกับตัวที่มากที่สุดที่เหลืออยู่แล้วยังไม่ถึง $x$
- มากกว่า $x$: เลื่อน `r` ไปทางซ้าย เพราะ `a[r]` บวกกับตัวที่น้อยที่สุดที่เหลืออยู่แล้วยังเกิน $x$
- เท่ากับ $x$: ได้คำตอบ

เช่น `a = [1, 3, 4, 6, 9]` และ $x = 9$

| `a[l]` | `a[r]` | ผลบวก | ทำอะไรต่อ |
| --- | --- | --- | --- |
| 1 | 9 | 10 | เลื่อน `r` |
| 1 | 6 | 7 | เลื่อน `l` |
| 3 | 6 | 9 | ได้คำตอบ |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n, x;
    cin >> n >> x;
    vector<pair<int, int>> a(n);  // {ค่า, ตำแหน่งเดิม}
    for(int i = 0; i < n; i++){
        cin >> a[i].first;
        a[i].second = i + 1;
    }
    sort(a.begin(), a.end());

    int l = 0, r = n - 1;
    while(l < r){
        int sum = a[l].first + a[r].first;
        if(sum == x){
            cout << a[l].second << ' ' << a[r].second;
            return 0;
        }
        if(sum < x) l++;
        else r--;
    }
    cout << "IMPOSSIBLE";
}
```

ใช้เวลา $\mathcal{O}(n \log n)$ จากการเรียงข้อมูล ส่วนการเลื่อนตัวชี้ใช้ $\mathcal{O}(n)$

## Sliding Window

ถ้าตัวชี้ทั้งสองเดินไปทางขวาเหมือนกัน ส่วนที่อยู่ระหว่างสองตัวจะเป็นช่วงที่เลื่อนไปบน array เรียกว่า **sliding window**

### ความยาวคงที่

หาผลรวมที่มากที่สุดของ $k$ ตัวที่อยู่ติดกัน

เมื่อเลื่อนช่วงไปทางขวาหนึ่งช่อง จะมีตัวใหม่เข้ามาหนึ่งตัวและตัวเก่าออกไปหนึ่งตัว

```cpp
long long sum = 0, best = LLONG_MIN;
for(int r = 0; r < n; r++){
    sum += a[r];                 // ตัวที่เข้ามา
    if(r >= k) sum -= a[r - k];  // ตัวที่ออกไป
    if(r >= k - 1) best = max(best, sum);
}
```

ใช้เวลา $\mathcal{O}(n)$

### [ความยาวไม่คงที่](https://codeforces.com/problemset/problem/279/B)

มีหนังสือ $n$ เล่ม เล่มที่ $i$ ใช้เวลาอ่าน $a_i$ นาที ถ้ามีเวลา $t$ นาทีและต้องอ่านเล่มที่อยู่ติดกัน จะอ่านจบได้มากที่สุดกี่เล่ม

ให้ช่วงปัจจุบันคือ `l` ถึง `r` แล้วเพิ่ม `r` ทีละหนึ่ง ถ้าผลรวมเกิน $t$ ก็เลื่อน `l` ไปทางขวาจนกว่าจะไม่เกิน ช่วงที่ได้คือช่วงที่ยาวที่สุดที่จบที่ `r`

เช่น `a = [3, 1, 2, 1]` และ $t = 5$

| `r` | `l` | ช่วง | ผลรวม | ความยาว |
| --- | --- | --- | --- | --- |
| 0 | 0 | 3 | 3 | 1 |
| 1 | 0 | 3 1 | 4 | 2 |
| 2 | 1 | 1 2 | 3 | 2 |
| 3 | 1 | 1 2 1 | 4 | 3 |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    long long t;
    cin >> n >> t;
    vector<int> a(n);
    for(int &x : a) cin >> x;

    long long sum = 0;
    int best = 0;
    for(int l = 0, r = 0; r < n; r++){
        sum += a[r];
        while(sum > t) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best;
}
```

ถึงจะมี `while` ซ้อนอยู่ใน `for` แต่ `l` เดินหน้าอย่างเดียว รวมทุกรอบแล้วจึงเลื่อนไม่เกิน $n$ ครั้ง ใช้เวลา $\mathcal{O}(n)$

ถ้าโจทย์ให้นับว่ามีกี่ช่วงที่ผลรวมไม่เกิน $t$ ให้บวก `r - l + 1` ในแต่ละรอบ เพราะทุกช่วงที่จบที่ `r` และเริ่มตั้งแต่ `l` เป็นต้นไปใช้ได้ทั้งหมด

!!! warning "ใช้กับค่าติดลบไม่ได้"
    ถ้ามีค่าติดลบ ช่วงที่ผลรวมเกิน $t$ อาจกลับมาไม่เกินได้เมื่อเพิ่ม `r` เราจึงทิ้งตัวที่ `l` ไม่ได้

## โจทย์ฝึกฝน (Practice Problems)

### Two Pointers

- [Sum of Two Values](https://cses.fi/problemset/task/1640)
- [Ferris Wheel](https://cses.fi/problemset/task/1090)
- [Sum of Three Values](https://cses.fi/problemset/task/1641)

### Sliding Window

- [CF 279B: Books](https://codeforces.com/problemset/problem/279/B)
- [Subarray Sums I](https://cses.fi/problemset/task/1660)
- [สามเหลี่ยมอีกครั้ง (triagain)](https://programming.in.th/tasks/1080)
- [Deciphering the Mayan Writing (IOI 2006)](https://programming.in.th/tasks/2007)
- [Playlist](https://cses.fi/problemset/task/1141) (ใช้ [Set & Map](set-map.md))
- [Distinct Values Subarrays II](https://cses.fi/problemset/task/2428) (ใช้ [Set & Map](set-map.md))
- [Humanity Has Declined](https://programming.in.th/tasks/codecube_225)
