---
title: Modular Arithmetic
author: Pasit
---

โจทย์นับจำนวนวิธีมักมีคำตอบใหญ่เกิน `long long` จึงให้ตอบเป็นเศษจากการหารด้วย $M$ ซึ่งมักเป็น $10^9 + 7$ หรือ $998244353$

การบวก ลบ และคูณ จะ mod ตอนไหนก็ได้ เศษสุดท้ายยังเท่าเดิม

$$
\begin{aligned}
(a + b) \bmod M &= ((a \bmod M) + (b \bmod M)) \bmod M \\
(a - b) \bmod M &= ((a \bmod M) - (b \bmod M)) \bmod M \\
(a \times b) \bmod M &= ((a \bmod M) \times (b \bmod M)) \bmod M
\end{aligned}
$$

เราจึง mod ทุกครั้งที่คำนวณ ค่าจะได้ไม่ overflow

```cpp
const long long M = 1e9 + 7;
long long add = (a + b) % M;
long long sub = (a - b + M) % M;  // ถ้า a - b ติดลบ เศษจะติดลบด้วย
long long mul = a * b % M;
```

ส่วนการหารต้องใช้ [Modular Inverse](#modular-inverse)

## [Binary Exponentiation](https://cses.fi/problemset/task/1095)

ให้หา $a^b \bmod (10^9 + 7)$ โดยที่ $a, b \le 10^9$ และมีคำถาม $2 \times 10^5$ ข้อ

ถ้าคูณทีละครั้งจะใช้เวลา $\mathcal{O}(b)$ ต่อข้อ ซึ่งช้าเกินไป

ให้เขียน $b$ เป็นเลขฐานสอง เช่น $13 = 1101_2 = 8 + 4 + 1$ จะได้

$$
a^{13} = a^8 \times a^4 \times a^1
$$

ค่า $a^1, a^2, a^4, a^8, \ldots$ หาได้จากการยกกำลังสองตัวก่อนหน้า ถ้าบิตไหนของ $b$ เป็น 1 ก็คูณตัวนั้นเข้าไปในคำตอบ

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long M = 1e9 + 7;

long long binexp(long long a, long long b){
    long long res = 1;
    a %= M;
    while(b > 0){
        if(b % 2 == 1) res = res * a % M; 
        a = a * a % M;
        b /= 2;
    }
    return res;
}

int main(){
    int q;
    cin >> q;
    while(q--){
        long long a, b;
        cin >> a >> b;
        cout << binexp(a, b) << '\n';
    }
}
```

ใช้เวลา $\mathcal{O}(\log b)$ ต่อคำถาม

## Modular Inverse

การหารจะ mod ก่อนไม่ได้ เช่น $8 / 4 = 2$ แต่ถ้า mod 7 ก่อนจะกลายเป็น $1 / 4$

เราเปลี่ยนการหารด้วย $b$ เป็นการคูณด้วย **modular inverse** ของ $b$ เขียนแทนด้วย $b^{-1}$ ซึ่งคือจำนวนที่ทำให้

$$
b \times b^{-1} \equiv 1 \pmod{M}
$$

ถ้า $M$ เป็นจำนวนเฉพาะและหาร $b$ ไม่ลงตัว Fermat's little theorem บอกว่า $b^{M-1} \equiv 1 \pmod{M}$ จึงได้

$$
b^{-1} \equiv b^{M-2} \pmod{M}
$$

จากตัวอย่างเดิม $4^{-1} \equiv 4^5 = 1024 \equiv 2 \pmod 7$ ดังนั้น $8 / 4 \equiv 1 \times 2 = 2 \pmod 7$

```cpp
long long inverse(long long b){
    return binexp(b, M - 2);
}

long long divide(long long a, long long b){
    return a % M * inverse(b) % M;
}
```

ใช้เวลา $\mathcal{O}(\log M)$

## โจทย์ฝึกฝน (Practice Problems)

- [Bit Strings](https://cses.fi/problemset/task/1617)
- [Exponentiation](https://cses.fi/problemset/task/1095)
- [CF 185A: Plant](https://codeforces.com/problemset/problem/185/A)
- [ABC178 C: Ubiquity](https://atcoder.jp/contests/abc178/tasks/abc178_c)
- [CF 1279D: Santa's Bot](https://codeforces.com/problemset/problem/1279/D)
- [Exponentiation II](https://cses.fi/problemset/task/1712)
