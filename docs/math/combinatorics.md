---
title: Combinatorics
author: Pasit
---

ควรอ่าน [Modular Arithmetic](modular-arithmetic.md) มาก่อน

- เรียงของ $n$ ชิ้นที่ต่างกัน ได้ $n!$ วิธี
- เลือกของ $r$ ชิ้นจาก $n$ ชิ้นโดยไม่สนลำดับ ได้ $\binom{n}{r}$ วิธี

$$
\binom{n}{r} = \frac{n!}{r!\,(n - r)!}
$$

เช่น เลือก 2 คนจาก 5 คน ได้ $\binom{5}{2} = \frac{120}{2 \times 6} = 10$ วิธี

## Pascal's Triangle

พิจารณาของชิ้นที่ $n$ ถ้าเลือก ต้องเลือกอีก $r - 1$ ชิ้นจากที่เหลือ ถ้าไม่เลือก ต้องเลือก $r$ ชิ้นจากที่เหลือ

$$
\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}
$$

```cpp
vector<vector<long long>> C(N + 1, vector<long long>(N + 1, 0));
for(int n = 0; n <= N; n++){
    C[n][0] = 1;
    for(int r = 1; r <= n; r++) C[n][r] = (C[n - 1][r - 1] + C[n - 1][r]) % M;
}
```

ใช้เวลาและหน่วยความจำ $\mathcal{O}(N^2)$ วิธีนี้ไม่มีการหาร จึงใช้ได้แม้ $M$ ไม่เป็นจำนวนเฉพาะ

## [Binomial Coefficients](https://cses.fi/problemset/task/1079)

ให้หา $\binom{a}{b} \bmod (10^9 + 7)$ โดยที่ $a \le 10^6$ และมีคำถาม $10^5$ ข้อ

ให้คำนวณ factorial และ inverse ของ factorial เก็บไว้ก่อน แล้วตอบแต่ละข้อด้วยการคูณสามตัว

inverse ของ $N!$ หาด้วย `binexp` และตัวที่เหลือได้จาก

$$
\frac{1}{(i - 1)!} = \frac{1}{i!} \times i
$$

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long M = 1e9 + 7;
const int N = 1000000;

vector<long long> fact(N + 1), inv(N + 1);  // inv[i] = inverse of fact[i]

long long binexp(long long a, long long b){
    long long res = 1;
    while(b > 0){
        if(b % 2 == 1) res = res * a % M;
        a = a * a % M;
        b /= 2;
    }
    return res;
}

long long C(int n, int r){
    if(r < 0 || r > n) return 0;
    return fact[n] * inv[r] % M * inv[n - r] % M;
}

int main(){
    fact[0] = 1;
    for(int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % M;
    inv[N] = binexp(fact[N], M - 2);
    for(int i = N; i >= 1; i--) inv[i - 1] = inv[i] * i % M;

    int q;
    cin >> q;
    while(q--){
        int a, b;
        cin >> a >> b;
        cout << C(a, b) << '\n';
    }
}
```

Precompute ใช้เวลา $\mathcal{O}(N)$ หลังจากนั้นตอบข้อละ $\mathcal{O}(1)$

## [Creating Strings](https://cses.fi/problemset/task/1715)

จากข้อความ `aabac` สร้างข้อความที่ต่างกันได้กี่แบบ

ถ้ามองว่าทุกตัวต่างกันจะได้ $5!$ แบบ แต่ `a` สามตัวสลับกันเองได้ $3!$ แบบโดยที่ข้อความเหมือนเดิม<br>จึงต้องหารออก เหลือ $5! / 3! = 20$ แบบ

ถ้ามีตัวอักษรแต่ละชนิด $c_1, c_2, \ldots, c_k$ ตัว และรวมกันได้ $n$ ตัว คำตอบคือ

$$
\frac{n!}{c_1!\,c_2! \cdots c_k!}
$$

## [Stars and Bars](https://cses.fi/problemset/task/1716)

แจกแอปเปิลที่เหมือนกัน $m$ ลูกให้เด็ก $n$ คน โดยบางคนอาจไม่ได้เลย มีกี่วิธี

ให้แทนแอปเปิลด้วย `*` แล้วใช้ `|` จำนวน $n - 1$ อันกั้นระหว่างเด็กแต่ละคน เช่น $n = 3$ และ $m = 2$

| รูปแบบ | คนที่ 1 | คนที่ 2 | คนที่ 3 |
| --- | --- | --- | --- |
| `**||` | 2 | 0 | 0 |
| `*|*|` | 1 | 1 | 0 |
| `|*|*` | 0 | 1 | 1 |

แต่ละวิธีแจกตรงกับการเรียง `*` และ `|` หนึ่งแบบ จึงเหลือแค่เลือกว่า `|` อยู่ตำแหน่งไหนจากทั้งหมด $m + n - 1$ ตำแหน่ง

$$
\binom{m + n - 1}{n - 1}
$$

ตัวอย่างนี้ได้ $\binom{4}{2} = 6$ วิธี ตอนเขียนโค้ดต้องเตรียม factorial ถึง $m + n - 1$

## โจทย์ฝึกฝน (Practice Problems)

- [CF 131C: The World is a Theatre](https://codeforces.com/problemset/problem/131/C)
- [Binomial Coefficients](https://cses.fi/problemset/task/1079)
- [Creating Strings II](https://cses.fi/problemset/task/1715)
- [Distributing Apples](https://cses.fi/problemset/task/1716)
- [ABC145 D: Knight](https://atcoder.jp/contests/abc145/tasks/abc145_d)
- [ABC156 D: Bouquet](https://atcoder.jp/contests/abc156/tasks/abc156_d)
- [CF 300C: Beautiful Numbers](https://codeforces.com/problemset/problem/300/C)
- [CF 888D: Almost Identity Permutations](https://codeforces.com/problemset/problem/888/D)
