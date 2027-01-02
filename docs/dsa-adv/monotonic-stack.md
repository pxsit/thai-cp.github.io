---
title: Monotonic Stack
author: Pasit
---

ควรอ่าน [Stack](../dsa-basic/stack.md) มาก่อน

## [Nearest Smaller Values](https://cses.fi/problemset/task/1645)

มีจำนวนเต็ม $n$ ตัว โดยที่ $n \le 2 \times 10^5$ สำหรับแต่ละตำแหน่ง $i$ ให้หาตำแหน่งที่ใกล้ที่สุดทางซ้ายที่มีค่าน้อยกว่า $a_i$ ถ้าไม่มีให้ตอบ 0

ถ้าไล่ไปทางซ้ายทีละตำแหน่งจะใช้เวลา $\mathcal{O}(n^2)$

ถ้า $j < i$ และ $a_j \ge a_i$ ตำแหน่ง $j$ จะไม่เป็นคำตอบของตัวที่อยู่ทางขวาของ $i$ อีก เพราะ $i$ อยู่ใกล้กว่าและมีค่าไม่มากกว่า เราจึงทิ้ง $j$ ได้

เก็บตำแหน่งที่เหลือไว้ใน stack เมื่อมาถึง $i$

1. pop ตัวบนสุดออกจนกว่าค่าของตัวบนสุดจะน้อยกว่า $a_i$
2. ตัวบนสุดที่เหลือคือคำตอบของ $i$ ถ้า stack ว่างให้ตอบ 0
3. push $i$

ค่าใน stack จะเรียงจากน้อยไปมากเสมอ จึงเรียกว่า **monotonic stack**

เช่น `a = [2, 5, 1, 4, 8, 3, 2, 5]`

| $i$ | $a_i$ | ค่าที่ pop | คำตอบ | ค่าใน stack |
| --- | --- | --- | --- | --- |
| 1 | 2 | | 0 | 2 |
| 2 | 5 | | 1 | 2 5 |
| 3 | 1 | 5 2 | 0 | 1 |
| 4 | 4 | | 3 | 1 4 |
| 5 | 8 | | 4 | 1 4 8 |
| 6 | 3 | 8 4 | 3 | 1 3 |
| 7 | 2 | 3 | 3 | 1 2 |
| 8 | 5 | | 7 | 1 2 5 |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for(int i = 1; i <= n; i++) cin >> a[i];

    stack<int> st;
    for(int i = 1; i <= n; i++){
        while(!st.empty() && a[st.top()] >= a[i]) st.pop();
        cout << (st.empty() ? 0 : st.top()) << ' ';
        st.push(i);
    }
}
```

แต่ละตำแหน่งเข้าและออกจาก stack ไม่เกินอย่างละครั้ง จึงใช้เวลา $\mathcal{O}(n)$

ถ้าต้องการตัวที่ **มากกว่า** ให้เปลี่ยน `>=` เป็น `<=` ถ้าต้องการตัวที่ใกล้ที่สุด **ทางขวา** ให้ไล่จาก $n$ ลงมา 1

## [Largest Rectangle](https://cses.fi/problemset/task/1142)

มีแผ่นไม้ $n$ แผ่นเรียงติดกัน แต่ละแผ่นกว้าง 1 และแผ่นที่ $i$ สูง $h_i$ ให้หาพื้นที่ของสี่เหลี่ยมผืนผ้าที่ใหญ่ที่สุดที่วางบนแผ่นไม้ได้โดยไม่เกินขอบ

สี่เหลี่ยมที่ใหญ่ที่สุดต้องสูงเท่ากับแผ่นใดแผ่นหนึ่ง ถ้าให้สูงเท่ากับแผ่นที่ $i$ จะขยายไปทางซ้ายและขวาได้จนกว่าจะเจอแผ่นที่เตี้ยกว่า $h_i$

ให้ $L_i$ และ $R_i$ เป็นตำแหน่งที่ใกล้ที่สุดทางซ้ายและทางขวาที่เตี้ยกว่า $h_i$ ถ้าไม่มีให้เป็น 0 และ $n + 1$ พื้นที่คือ

$$
h_i \times (R_i - L_i - 1)
$$

เช่น `h = [4, 1, 5, 3, 3, 2, 4, 1]` แผ่นที่ 6 สูง 2 มี $L_6 = 2$ และ $R_6 = 8$ ได้พื้นที่ $2 \times 5 = 10$ ซึ่งมากที่สุด

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<long long> h(n + 1);
    for(int i = 1; i <= n; i++) cin >> h[i];

    vector<int> L(n + 1), R(n + 1);
    stack<int> st;
    for(int i = 1; i <= n; i++){
        while(!st.empty() && h[st.top()] >= h[i]) st.pop();
        L[i] = st.empty() ? 0 : st.top();
        st.push(i);
    }
    st = stack<int>();
    for(int i = n; i >= 1; i--){
        while(!st.empty() && h[st.top()] >= h[i]) st.pop();
        R[i] = st.empty() ? n + 1 : st.top();
        st.push(i);
    }

    long long best = 0;
    for(int i = 1; i <= n; i++) best = max(best, h[i] * (R[i] - L[i] - 1));
    cout << best;
}
```

ใช้เวลา $\mathcal{O}(n)$

## โจทย์ฝึกฝน (Practice Problems)

- [Nearest Smaller Values](https://cses.fi/problemset/task/1645)
- [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)
- [G - Maximum](https://programming.in.th/tasks/codecube_044)
- [Advertisement](https://cses.fi/problemset/task/1142)
- [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)
- [Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/)
- [CF 547B: Mike and Feet](https://codeforces.com/problemset/problem/547/B)
- [Maximum Building I](https://cses.fi/problemset/task/1147)
