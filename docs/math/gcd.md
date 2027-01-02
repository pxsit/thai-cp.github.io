---
title: GCD & LCM
author: Pasit
---

ควรอ่าน [Recursion](../dsa-basic/recursion.md) มาก่อน

- **GCD** (ห.ร.ม.) ของ $a$ และ $b$ คือจำนวนที่มากที่สุดที่หารทั้งสองตัวลงตัว เช่น $\gcd(48, 18) = 6$
- **LCM** (ค.ร.น.) ของ $a$ และ $b$ คือจำนวนเต็มบวกที่น้อยที่สุดที่ทั้งสองตัวหารลงตัว เช่น $\text{lcm}(48, 18) = 144$

ถ้าลองหารทุกตัวตั้งแต่ 1 ถึง $\min(a, b)$ จะใช้เวลา $\mathcal{O}(\min(a, b))$ ซึ่งช้าเกินไปเมื่อ $a$ และ $b$ ใหญ่ถึง $10^9$

## Euclidean Algorithm

$$
\gcd(a, b) = \begin{cases}
a & \text{if } b = 0 \\
\gcd(b, a \bmod b) & \text{otherwise}
\end{cases}
$$

$a \bmod b$ คือ $a$ ที่ลบ $b$ ออกไปหลายครั้ง ตัวที่หารทั้ง $a$ และ $b$ ลงตัวจึงหาร $a \bmod b$ ลงตัวด้วย และตัวที่หารทั้ง $b$ และ $a \bmod b$ ลงตัวก็หาร $a$ ลงตัวเช่นกัน ทั้งสองคู่จึงมี GCD เท่ากัน

$$
\gcd(48, 18) = \gcd(18, 12) = \gcd(12, 6) = \gcd(6, 0) = 6
$$

```cpp
long long gcd(long long a, long long b){
    if(b == 0) return a;
    return gcd(b, a % b);
}
```

ใช้เวลา $\mathcal{O}(\log \min(a, b))$

ใน C++ ใช้ `__gcd(a, b)` ได้เลย

## LCM

$$
\text{lcm}(a, b) = \frac{a \times b}{\gcd(a, b)}
$$

```cpp
long long lcm(long long a, long long b){
    return a / __gcd(a, b) * b;
}
```

ตั้งแต่ C++17 ใช้ `lcm(a, b)` ได้เลย

## หลายจำนวน

$$
\gcd(12, 18, 30) = \gcd(\gcd(12, 18), 30) = \gcd(6, 30) = 6
$$

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    long long g = 0, l = 1;  // gcd(0, x) = x
    for(int i = 0; i < n; i++){
        long long x;
        cin >> x;
        g = __gcd(g, x);
        l = l / __gcd(l, x) * x;
    }
    cout << g << ' ' << l;
}
```

## โจทย์ฝึกฝน (Practice Problems)

!problems [prog-0014]

- [Greatest Common Divisor](https://programming.in.th/tasks/codecube_002)
- [Least Common Multiple](https://programming.in.th/tasks/codecube_003)
- [Least Common Multiplier](https://programming.in.th/tasks/1025)
- [ABC276 D: Divide by 2 or 3](https://atcoder.jp/contests/abc276/tasks/abc276_d)
- [ABC125 C: GCD on Blackboard](https://atcoder.jp/contests/abc125/tasks/abc125_c)
- [CF 1349A: Orac and LCM](https://codeforces.com/problemset/problem/1349/A)
- [น้องออโต้กับตัวหารร่วมมาก (TUMSO 17)](https://programming.in.th/tasks/tumso17_gcdarray)
