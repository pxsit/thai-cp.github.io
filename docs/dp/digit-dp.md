---
title: Digit DP
author: Pasit Sangprachathanarak
---

ควรอ่าน [Introduction to DP](intro.md) และ [Recursion](../dsa-basic/recursion.md) มาก่อน

Digit DP ใช้นับจำนวนเต็มในช่วงกว้าง ๆ ที่มีสมบัติบางอย่างเกี่ยวกับ **เลขโดด** เช่น ผลรวมเลขโดดหารด้วย 7 ลงตัว หรือไม่มีเลขโดดซ้ำติดกัน แทนที่จะไล่ดูทีละจำนวน เราจะสร้างจำนวนขึ้นมาทีละหลักจากซ้ายไปขวา

## โจทย์

เรียกจำนวนที่ไม่มีเลข `4` และไม่มี `13` อยู่ติดกันว่า **เลขนำโชค** มีเลขนำโชคตั้งแต่ $L$ ถึง $R$ กี่จำนวน เมื่อ $0 \le L \le R \le 10^{18}$

เช่น ตั้งแต่ 0 ถึง 20 มีทั้งหมด 21 จำนวน ตัด 4, 13 และ 14 ออก เหลือ 18 จำนวน

ถ้าวนเช็กทีละจำนวน กรณีแย่สุดต้องวน $10^{18}$ รอบ

กำหนดให้ $F(N)$ คือจำนวนเลขนำโชคตั้งแต่ 0 ถึง $N$ คำตอบของช่วง $[L, R]$ ก็คือ

$$F(R) - F(L - 1)$$

แบบเดียวกับ [Prefix Sum](../dsa-basic/prefix-sum.md)

## สร้างทีละหลัก

สมมติ $N = 9999$ แล้วเราเลือกสองหลักแรกไปแล้ว ลองเทียบ `52__` กับ `72__`

สองหลักที่เหลือของทั้งคู่เติมได้เหมือนกันทุกแบบ เพราะกฎดูแค่ว่ามี `4` ไหม และมี `3` ตามหลัง `1` ไหม หลักถัดไปจึงต้องรู้แค่ว่าหลักก่อนหน้าคือเลขอะไร ซึ่งเป็น `2` ทั้งคู่ ปัญหาย่อยซ้ำกันแบบนี้ คำนวณครั้งเดียวแล้วจำไว้ได้

อีกอย่างที่ต้องรู้คือหลักถัดไปใส่เลขได้ถึงเท่าไร ถ้า $N = 213$

- เลือกหลักแรกเป็น `1` จำนวนนี้น้อยกว่า $N$ แน่นอนแล้ว หลักที่เหลือใส่ 0 ถึง 9 ได้อิสระ
- เลือกหลักแรกเป็น `2` ยังเท่ากับ $N$ อยู่ หลักถัดไปจึงใส่ได้แค่ 0 ถึง 1

เราเก็บเรื่องนี้ไว้ใน `tight` ซึ่งเป็น `true` เมื่อทุกหลักที่เลือกมายังตรงกับ $N$ พอเลือกเลขที่น้อยกว่าเมื่อไร `tight` ก็เป็น `false` ไปจนจบ

ส่วนจำนวนที่สั้นกว่า $N$ ให้เติม 0 ข้างหน้าจนยาวเท่ากัน เช่น 7 กลายเป็น `007`

1. **State**: `dp(i, last, tight)` = จำนวนวิธีเติมตั้งแต่หลักที่ $i$ ไปจนจบ เมื่อหลักก่อนหน้าคือ `last`
2. **Transition**: ลองใส่เลข $d$ ตั้งแต่ 0 ถึง `limit` โดย `limit` คือหลักที่ $i$ ของ $N$ ถ้า `tight` และเป็น 9 ถ้าไม่ `tight` ข้าม $d$ ที่ผิดกฎ แล้วบวก `dp(i + 1, d, tight && d == limit)`
3. **Base case**: เติมครบทุกหลักแล้ว นับเป็น 1 วิธี
4. **Answer**: `dp(0, 0, true)` ให้ `last` เริ่มที่ 0 ได้เพราะ 0 ไม่เกี่ยวกับกฎข้อไหน

## ตัวอย่าง N = 213

ทุกครั้งที่ใส่เลขน้อยกว่าหลักของ $N$ หลักที่เหลือจะเป็นอิสระทั้งก้อน เราจึงแบ่งจำนวนตั้งแต่ 0 ถึง 213 ได้ตามนี้ (`?` คือหลักที่ใส่อะไรก็ได้)

| กลุ่ม | จำนวนเลขนำโชค | ที่มา |
| --- | --- | --- |
| `0??` | 80 | หลักกลางเป็น `1` ได้ 8 วิธี เป็นเลขอื่นที่ไม่ใช่ `4` อีก 8 ตัว ได้ตัวละ 9 วิธี |
| `1??` | 71 | เหมือนแถวบน แต่หลักกลางเป็น `3` ไม่ได้ หายไป 9 วิธี |
| `20?` | 9 | หลักท้ายเป็นอะไรก็ได้ ยกเว้น `4` |
| `210` ถึง `213` | 3 | `213` มี `13` |

รวมได้ $F(213) = 80 + 71 + 9 + 3 = 163$

ลองเปลี่ยน $N$ แล้วกดดูทีละกลุ่ม ช่อง `↓` คือเลขที่ตรงกับ $N$ ต้องลงไปดูหลักถัดไปต่อ ส่วน `✗` คือเลขที่ผิดกฎ

<div class="widget" data-widget="digit-dp"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## โค้ด

```cpp
#include <bits/stdc++.h>
using namespace std;

string s;
long long memo[20][10];  // memo[จำนวนหลักที่เหลือ][last]

long long dp(int i, int last, bool tight){
    if (i == (int)s.size()) return 1;
    int left = s.size() - i;
    if (!tight && memo[left][last] != -1) return memo[left][last];

    int limit = tight ? s[i] - '0' : 9;
    long long res = 0;
    for (int d = 0; d <= limit; d++){
        if (d == 4 || (last == 1 && d == 3)) continue;
        res += dp(i + 1, d, tight && d == limit);
    }
    if (!tight) memo[left][last] = res;
    return res;
}

long long F(long long n){
    if (n < 0) return 0;
    s = to_string(n);
    return dp(0, 0, true);
}

int main(){
    memset(memo, -1, sizeof(memo));
    long long L, R;
    cin >> L >> R;
    cout << F(R) - F(L - 1);
}
```

เราจำเฉพาะ state ที่ `tight` เป็น `false` เพราะค่าพวกนี้ไม่ขึ้นกับ $N$

`memo` ใช้ **จำนวนหลักที่เหลือ** เป็น index แทน `i` ตารางเดียวจึงใช้ได้กับทุก $N$ และ reset ครั้งเดียวตอนเริ่มโปรแกรมก็พอ ถ้าใช้ `i` เป็น index ต้อง reset ทุกครั้งที่ความยาวของ $N$ เปลี่ยน

ถ้า $N$ มี $m$ หลัก จะมี state ประมาณ $10m$ แต่ละ state ลองเลขได้ไม่เกิน 10 ตัว จึงใช้เวลา $\mathcal{O}(100m)$ เมื่อ $N = 10^{18}$ ก็แค่ประมาณ 2,000 ขั้นตอน

## Leading Zeros

ข้อ [Counting Numbers](https://cses.fi/problemset/task/2220) ให้นับจำนวนที่ไม่มีเลขโดดซ้ำติดกัน ถ้าเติม 0 แบบเดิม 5 จะกลายเป็น `005` แล้วโดนตัดทิ้งเพราะมี `00` ทั้งที่ 5 ถูกกฎ

จึงต้องรู้เพิ่มว่า **จำนวนจริงเริ่มแล้วหรือยัง** หลายคนเพิ่มตัวแปร `started` เข้าไปใน state ข้อนี้ทำให้สั้นลงได้อีก โดยให้ `last = 10` แปลว่ายังไม่เริ่ม เพราะไม่มีเลขโดดตัวไหนเท่ากับ 10

```cpp
#include <bits/stdc++.h>
using namespace std;

string s;
long long memo[20][11];  // last = 10 คือยังไม่เริ่ม

long long dp(int i, int last, bool tight){
    if (i == (int)s.size()) return 1;
    int left = s.size() - i;
    if (!tight && memo[left][last] != -1) return memo[left][last];

    int limit = tight ? s[i] - '0' : 9;
    long long res = 0;
    for (int d = 0; d <= limit; d++){
        if (d == last) continue;
        int nextLast = (last == 10 && d == 0) ? 10 : d;  // ยังเป็น 0 ข้างหน้าอยู่
        res += dp(i + 1, nextLast, tight && d == limit);
    }
    if (!tight) memo[left][last] = res;
    return res;
}

long long F(long long n){
    if (n < 0) return 0;
    s = to_string(n);
    return dp(0, 10, true);
}

int main(){
    memset(memo, -1, sizeof(memo));
    long long a, b;
    cin >> a >> b;
    cout << F(b) - F(a - 1);
}
```

จำนวน 0 คือกรณีที่ไม่เริ่มเลยจนจบ โค้ดนี้นับ 0 ด้วย ถ้าโจทย์ไม่ให้นับ ต้องลบออกเอง

ก่อนเขียนทุกข้อ ให้ลองถามว่า `007` กับ `7` ได้ผลเหมือนกันไหม ถ้าไม่เหมือน ต้องเก็บว่าเริ่มหรือยัง

## [Digit Sum](https://atcoder.jp/contests/dp/tasks/dp_s)

นับจำนวนตั้งแต่ 1 ถึง $K$ ที่ผลรวมเลขโดดหารด้วย $D$ ลงตัว ตอบ $\bmod\ 10^9 + 7$ โดย $K < 10^{10000}$ และ $D \le 100$

$K$ ยาวได้ถึง 10,000 หลัก ต้องอ่านเป็น `string` ข้อนี้เขียนแบบวน loop ก็สั้นดี และไม่ต้อง recursion ลึกเป็นหมื่นชั้น

1. **State**: `dp[r]` = จำนวนวิธีเลือกหลักที่ผ่านมา ซึ่งน้อยกว่า $K$ แน่นอนแล้ว และผลรวม $\bmod D$ เป็น $r$ ส่วนทางที่ยังตรงกับ $K$ มีทางเดียว เก็บแค่เศษของทางนั้นไว้ใน `same`
2. **Transition**: เมื่อหลักถัดไปของ $K$ คือ $x$
    - จาก `dp[r]` ใส่ $d$ ได้ตั้งแต่ 0 ถึง 9 ไปที่ `(r + d) % D`
    - จาก `same` ใส่ $d < x$ แล้วหลุดไปอยู่ใน `dp` หรือใส่ $d = x$ แล้วยังอยู่ใน `same`
3. **Base case**: ยังไม่เลือกหลักไหน `dp` เป็น 0 ทุกช่อง และ `same = 0`
4. **Answer**: `dp[0]` บวก 1 ถ้า `same` เป็น 0 (ตัว $K$ เอง) แล้วลบ 1 เพราะโจทย์ไม่นับ 0

```cpp
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1e9 + 7;

int main(){
    string K;
    int D;
    cin >> K >> D;

    vector<long long> dp(D, 0);
    int same = 0;
    for (char ch : K){
        int x = ch - '0';
        vector<long long> nxt(D, 0);
        for (int r = 0; r < D; r++){
            for (int d = 0; d <= 9; d++){
                nxt[(r + d) % D] += dp[r];
            }
        }
        for (int d = 0; d < x; d++) nxt[(same + d) % D]++;
        for (int r = 0; r < D; r++) nxt[r] %= MOD;
        same = (same + x) % D;
        dp = nxt;
    }
    cout << (dp[0] + (same == 0) - 1 + MOD) % MOD;
}
```

ถ้า $K$ มี $m$ หลัก ใช้เวลา $\mathcal{O}(10mD)$ หรือประมาณ $10^7$ ขั้น ตอนลบ 1 ต้องบวก `MOD` ก่อน เพราะ `dp[0]` ที่ mod แล้วอาจเป็น 0 ได้

## หาจำนวนตัวที่ k

[Unlucky Floors](https://codebreaker.xyz/problem/unluckyfloors) ถามกลับด้านด้วยว่า เลขนำโชคตัวที่ $k$ คืออะไร ถ้าเริ่มนับจาก 1 จะได้ 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 15 ตัวที่ 12 จึงเป็น 15

จะ binary search หา $N$ ที่น้อยที่สุดซึ่ง $F(N)$ มากพอก็ได้ แต่มีวิธีที่เร็วกว่าคือเลือกทีละหลักจากซ้าย โดยดูว่าแต่ละเลขมีเลขนำโชคอยู่กี่ตัว

ให้ `dp[left][last]` = จำนวนวิธีเติมอีก `left` หลัก เมื่อหลักก่อนหน้าคือ `last` (ค่าเดียวกับ `memo`) ที่แต่ละหลักลอง $d$ จากน้อยไปมาก

- ถ้ากลุ่มที่ขึ้นต้นด้วย $d$ มีไม่ถึง $k$ ตัว ให้ข้ามทั้งกลุ่ม แล้วลบจำนวนนั้นออกจาก $k$
- ถ้ามีพอ คำตอบอยู่ในกลุ่มนี้ เลือก $d$ แล้วไปหลักถัดไป

ลองหาตัวที่ 12 แบบสองหลัก ตารางนับ 0 ด้วย เลยต้องหาตัวที่ 13 แทน

- กลุ่ม `0?` มี 9 ตัว ไม่พอ ข้ามไป เหลือ $k = 4$
- กลุ่ม `1?` มี 8 ตัว พอแล้ว หลักแรกคือ `1`
- ในกลุ่มนี้มี `10`, `11`, `12`, `15` เรียงกัน ตัวที่ 4 คือ `15`

```cpp
const int LEN = 18;
long long dp[LEN + 1][10];

bool ok(int last, int d){
    return d != 4 && !(last == 1 && d == 3);
}

void build(){
    for (int last = 0; last <= 9; last++) dp[0][last] = 1;
    for (int left = 1; left <= LEN; left++){
        for (int last = 0; last <= 9; last++){
            for (int d = 0; d <= 9; d++){
                if (ok(last, d)) dp[left][last] += dp[left - 1][d];
            }
        }
    }
}

long long kth(long long k){
    k++;  // ตารางนับ 0 ด้วย
    long long x = 0;
    int last = 0;
    for (int left = LEN - 1; left >= 0; left--){
        for (int d = 0; d <= 9; d++){
            if (!ok(last, d)) continue;
            if (dp[left][d] < k){  // คำตอบไม่อยู่ในกลุ่มนี้
                k -= dp[left][d];
                continue;
            }
            x = x * 10 + d;
            last = d;
            break;
        }
    }
    return x;
}
```

เรียก `build()` ครั้งเดียว แล้วตอบแต่ละคำถามได้ใน $\mathcal{O}(10 \cdot \text{LEN})$

## เพิ่มเติม

- [Digit DP](https://usaco.guide/gold/digit-dp) (USACO Guide)

## โจทย์ฝึกฝน (Practice Problems)

- [EDPC S: Digit Sum](https://atcoder.jp/contests/dp/tasks/dp_s)
- [CF 1036C: Classy Numbers](https://codeforces.com/problemset/problem/1036/C)
- [Counting Numbers](https://cses.fi/problemset/task/2220)
- [Palindrome-Free Numbers (Baltic OI 2013)](https://dmoj.ca/problem/btoi13p2)
- [Unlucky Floors (NOI 2016 สิงคโปร์)](https://codebreaker.xyz/problem/unluckyfloors)
- [Writing Numbers](https://cses.fi/problemset/task/1086)
- [CF 431D: Random Task](https://codeforces.com/problemset/problem/431/D)
- [USACO Silver: Odometer](https://usaco.org/index.php?page=viewproblem2&cpid=435)
- [CF 628D: Magic Numbers](https://codeforces.com/problemset/problem/628/D)
- [USACO Gold: Piling Papers](https://usaco.org/index.php?page=viewproblem2&cpid=1307) (ใช้คู่กับ [Interval DP](interval.md))
- [USACO Gold: Count the Cows](https://usaco.org/index.php?page=viewproblem2&cpid=1115)
