---
title: Prime Numbers
author: Pasit
---

**จำนวนเฉพาะ (prime)** คือจำนวนเต็มที่มากกว่า 1 และมีแค่ 1 กับตัวเองที่หารลงตัว เช่น 2, 3, 5, 7, 11

## เช็กจำนวนเฉพาะ

ลองหาร $n$ ด้วยทุกตัวตั้งแต่ 2 ถึง $n - 1$ ถ้ามีตัวไหนหารลงตัว $n$ ก็ไม่เป็นจำนวนเฉพาะ ใช้เวลา $\mathcal{O}(n)$

```cpp
bool is_prime(long long n){
    if(n < 2) return false;
    for(long long i = 2; i < n; i++){
        if(n % i == 0) return false;
    }
    return true;
}
```

### Improving Time Complexity

ตัวหารของ $n$ จับคู่กันได้เสมอ เช่น $n = 36$

$$
36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6
$$

ถ้า $n = a \times b$ โดยที่ $a \le b$ จะได้ $a \times a \le n$ ดังนั้น $a \le \sqrt{n}$ ตัวที่น้อยกว่าในแต่ละคู่จึงไม่เกิน $\sqrt{n}$

ถ้าลองตั้งแต่ 2 ถึง $\sqrt{n}$ แล้วไม่มีตัวไหนหารลงตัว ตัวที่มากกว่า $\sqrt{n}$ และน้อยกว่า $n$ ก็หารไม่ลงตัวเช่นกัน เราจึงหยุดที่ $\sqrt{n}$ ได้

```cpp
bool is_prime(long long n){
    if(n < 2) return false;
    for(long long i = 2; i * i <= n; i++){  // i <= sqrt(n)
        if(n % i == 0) return false;
    }
    return true;
}
```

ลด Time complexity เหลือ $\mathcal{O}(\sqrt{n})$

## Prime Factorization

แยก $n$ เป็นผลคูณของจำนวนเฉพาะ เช่น $60 = 2 \times 2 \times 3 \times 5$

ลองหารด้วย 2, 3, 4, ... ถ้าหารลงตัวก็หารออกจนหมดก่อนไปตัวถัดไป ตัวที่หารลงตัวจะเป็นจำนวนเฉพาะเสมอ เพราะเราหารตัวประกอบที่เล็กกว่าออกไปหมดแล้ว

```cpp
vector<long long> factorize(long long n){
    vector<long long> res;
    for(long long p = 2; p * p <= n; p++){
        while(n % p == 0){
            res.push_back(p);
            n /= p;
        }
    }
    if(n > 1) res.push_back(n);  // ตัวที่เหลือเป็นจำนวนเฉพาะ
    return res;
}
```

ใช้เวลา $\mathcal{O}(\sqrt{n})$

## Sieve of Eratosthenes

ถ้าต้องหาจำนวนเฉพาะทุกตัวตั้งแต่ 1 ถึง $N$ ให้เขียนเลข 2 ถึง $N$ แล้วไล่จากน้อยไปมาก ตัวที่ยังไม่ถูกขีดฆ่าเป็นจำนวนเฉพาะ จากนั้นขีดฆ่าพหุคูณของตัวนั้นทั้งหมด

เช่น $N = 20$

- 2 เป็นจำนวนเฉพาะ ขีดฆ่า 4, 6, 8, 10, 12, 14, 16, 18, 20
- 3 เป็นจำนวนเฉพาะ ขีดฆ่า 9, 15 (12 และ 18 ถูกขีดไปแล้ว)
- 5 เป็นจำนวนเฉพาะ แต่ $5 \times 5 > 20$ จึงไม่เหลือตัวที่ต้องขีดฆ่าแล้ว

จำนวนเฉพาะคือ 2, 3, 5, 7, 11, 13, 17, 19

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int N;
    cin >> N;
    vector<bool> prime(N + 1, true);
    for(long long p = 2; p * p <= N; p++){
        if(!prime[p]) continue;
        for(long long x = p * p; x <= N; x += p) prime[x] = false;
    }
    for(int i = 2; i <= N; i++){
        if(prime[i]) cout << i << ' ';
    }
}
```

ใช้เวลา $\mathcal{O}(N \log \log N)$

!!! info "ทำไมถึงเป็น $\mathcal{O}(N \log \log N)$"
     [This is left as an exercise for the reader](https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html#asymptotic-analysis)

### Smallest Prime Factor

ถ้าต้องแยกตัวประกอบของหลายจำนวน ให้เก็บจำนวนเฉพาะที่น้อยที่สุดที่หาร $x$ ลงตัวไว้ใน `spf[x]` ตอนทำ sieve

```cpp
vector<int> spf(N + 1, 0);
for(int p = 2; p <= N; p++){
    if(spf[p] != 0) continue;  // p is not prime
    for(int x = p; x <= N; x += p){
        if(spf[x] == 0) spf[x] = p;
    }
}
```

จากนั้นแยกตัวประกอบของ $x$ โดยหารด้วย `spf[x]` ไปเรื่อย ๆ จนเหลือ 1

```cpp
while(x > 1){
    cout << spf[x] << ' ';
    x /= spf[x];
}
```

$x$ ลดลงอย่างน้อยครึ่งหนึ่งทุกครั้ง จึงใช้เวลา $\mathcal{O}(\log x)$ ต่อตัว

## [Counting Divisors](https://cses.fi/problemset/task/1713)

มีจำนวนเต็ม $n$ ตัว แต่ละตัวไม่เกิน $10^6$ ให้ตอบว่าแต่ละตัวมีตัวหารกี่ตัว

ไล่ตัวหาร $d$ ตั้งแต่ 1 ถึง $10^6$ แล้วบวก 1 ให้พหุคูณของ $d$ ทุกตัว

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    const int N = 1000000;
    vector<int> cnt(N + 1, 0);
    for(int d = 1; d <= N; d++){
        for(int x = d; x <= N; x += d) cnt[x]++;
    }

    int n;
    cin >> n;
    while(n--){
        int x;
        cin >> x;
        cout << cnt[x] << '\n';
    }
}
```

loop ข้างในทำงาน $\frac{N}{1} + \frac{N}{2} + \frac{N}{3} + \cdots + \frac{N}{N}$ ครั้ง ซึ่งรวมเป็น $\mathcal{O}(N \log N)$

## โจทย์ฝึกฝน (Practice Problems)

!problems [prog-0018]

- [Prime Palindrome](https://programming.in.th/tasks/1035)
- [Count Primes](https://leetcode.com/problems/count-primes/)
- [จำนวนเฉพาะ (TOI10)](https://programming.in.th/tasks/toi10_prime)
- [CF 26A: Almost Prime](https://codeforces.com/problemset/problem/26/A)
- [CF 230B: T-primes](https://codeforces.com/problemset/problem/230/B)
- [Counting Divisors](https://cses.fi/problemset/task/1713)
- [Common Divisors](https://cses.fi/problemset/task/1081)
- [ABC215 D: Coprime 2](https://atcoder.jp/contests/abc215/tasks/abc215_d)
- [CF 546D: Soldier and Number Game](https://codeforces.com/problemset/problem/546/D)
