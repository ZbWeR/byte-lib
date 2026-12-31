---
title: 密码学（暂无评论）（引用文献）
id: KaeqwWxcHi4Swek7A4kcpQSTn3d
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/KaeqwWxcHi4Swek7A4kcpQSTn3d"
objToken: OE1odAZCvoOwZQx7yRVc9jwFnoc
objType: docx
source: catalog
---

> 🏆 [**更多复习文档在这里\~**](https://uestc.feishu.cn/docx/D4s9d3FudokrdCxR9hcciRG4nZy)

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**密码学期末复习**文档
❤️（***~~Cyber Security is also CS~~***）
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运
🙍‍♂️合作者（排名不分先后）：

\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

> 📚 **带 ⭐ 的 Header 表明该部分为 24年 PPT 给出的重点**
> **⭐⭐ 的 Header 表明该部分为口述时强调掌握的重点**
> **不代表不是重点就不考**

**期末考试时间**

**第？周 星期五(2024-6-21) 16:20-18:20**

**热心人士的投稿：**

# 第零章

## 速通框架

## 标记说明

- **⭐考试重点**
- 核心重点标记
- 小标题——前后有对应的区分点
- [超链接](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-Np95dlBD0oRnJFx7GctcsaEBn9b)
- 重点——学习重点
- 定义或概念中的重点
- **定义或概念中的重点**
- 定义或概念中的重点

> 补充内容、注释、一些个人理解（可能有误）

> “引用内容”

# 第一章 密码学概述

区分攻击类型；密码体制评估模型；

## 1. 基本概念

- 明文 **P** (laintext)
- 密文 **C** (iphertext)
- 加密 **E** (ncryption)
- 解密 **D** (ecryption)
- 密钥 **K** (ey)——Public Key & Secret Key

**口令和密码的区别：**关键看是否真正对数据进行了加密。口令主要用于认证你的访问权限, 而加密主要是保护数据。常说的如支付宝密码、银行卡密码这些并**不是密码，而是口令**。

## 2. 密码算法（体制）

### 五部分组成

- 明文空间 **M** (essage)
- 密文空间 **C**
- 密钥空间 **K**
- 加密变换算法 **E**： $c=E_{k}(m)$
- 解密变换算法 **D**： $m=D_{k}(c)$

### 密码算法需求

通过密钥 $k$实现：

1. **可逆**：算法使用者可求出逆函数
2. **不可逆**：敌手无法将密文恢复成明文

### 好的密码算法评估条件

- 密钥已知，易加解密：

  - 在已知明文$m$和加密密钥$k_{1}$时, 计算$c = E_{k_{1}}(m)$容易;
  - 在已知密文$c$和解密密钥$k_{2}$时, 计算$m = D_{k_{2}}(c)$容易;
  -  $k_{1}$与 $k_{2}$可以相同（单钥）
- 密钥未知，不能恢复：

  - 在未知$k_{2}$时, 不可能由密文$c$恢复出明文$m$。

### 密码算法分类

#### 1. 根据功能

- 加密算法：用于**机密性**解决方案
- Hash 函数：用于**完整性**解决方案
- 数字签名：用于**认证性**和**不可否认性**

#### 2. 根据密钥特点

- 对称密码体制（单钥密码体制）
- 非对称密码体制（共钥、双钥密码体制）

#### 3. 根据加密方式

- 流密码
- 分组密码

## 3. 保密通信系统模型

![](https://feishu.cn/file/ISH6bvjpYomCTBxuY00cVwzdn1F)

- 被动攻击：窃听
- 主动攻击：更改

## 4. 安全性要求和密码分析

### **⭐**4.1 常见安全性要求

- **保密性** Confidentially：别人“看不到”或“看不懂”
- **完整性** Integrity：信息没有被篡改，系统未被非授权操纵
- **认证性** Authentication：消息认证，确保消息来源真实性；身份认证，确保通信实体真实性
- **不可否认性** Non-Repudiation：发送、接收方不能抵赖所进行的传输
- **可审计性**（可追溯性）Accountability：实体活动可被跟踪
- **可用性** Availability：信息和信息系统随时为授权者提供服务
- **可控性** Controllability：授权实体可以控制信息系统和信息使用的特性

### 4.2 Kerckhoffs 原则

对任何一种攻击，假设敌手知道所使用的密码算法细节。

即密码体制的安全性仅依赖于对**密钥**的保密, 而不应依赖于**算法**的保密。

### 4.3 **攻击方法**

- 穷举攻击
- 统计分析攻击
- 数学分析攻击

### **⭐**4.4 **常见攻击条件**

**由弱到强**依次为：

| 类型 | 已知信息 | 特点 |
|-|-|-|
| 唯密文攻击 | 密文 |  |
| 已知明文攻击 | 明密文对 | **被动**获得信息 |
| 选择明文攻击 | 选择的**明**文→对应的**密**文 | **主动**选择信息 |
| 选择密文攻击 | 选择的**密**文→对应的**明**文 |  |

### 4.5 密钥体制评估模型

1. 无条件安全性：使用**无限密文**不可破解（理论上的，实际不能满足）
2. 计算安全性：使用**有限资源（时间）**进行分析而未能破解
3. 可证明安全性（Provable Security）：密码体制的安全性可以**规约为某一个数学问题**，且这个数学问题是**难解**的

### 4.6 现代密码学目标：

设计满足如下条件的密码体制

1. 密钥可以重复使用，即不是每次使用后更换新密钥
2. 短密钥加密长明文
3. 满足计算安全性

# 第二章 古典密码

重点：代替密码与置换密码的类型与代表算法，并能加解密

## 2.0 密码分类

这里老师上课的时候有抽问过，可以稍微看一看

![](https://feishu.cn/file/CpCzbDn4eoYv9AxU7bWcFcxmnIc)

- 古典密码重要的两种构造方法: 置换密码和代换密码

  - 置换密码：字或字母本身不变, 但位置发生了改变
  - 代换密码

    - 单表代换密码
    - 多表代换密码

## 2.1 整除与同余

略，详见《信息安全数学基础》

(文末[【附录1：有限域基础】](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-Sglndm4qHoOF0TxvJ6DcZgPNnyb)有附文档链接)

## **⭐**2.2 代换密码（代替密码）

明表 → 密表的数字映射（A\~Z → 0\~25）

### **单表代换密码**

（明文$x$，密文$y$，密钥$k$）

#### 加法密码

- 加密: $y = x+k\quad(mod 26)$
- 解密: $x = y-k\quad(mod 26)$

例子：凯撒Caesar密码就是一种加法密码

#### 乘法密码

- 加密: $y = kx\quad(mod 26)$
- 解密: $x = k^{-1}y\quad(mod 26)$
- 条件: $(k,26)=1$（$k$对模 26 存在逆元$k^{-1}$）

#### 仿射密码

- 密钥：$a, b\quad(0 ≤ a,\ b ≤ 25)$
- 加密：$y=ax+b\quad(mod 26)$
- 解密：**$x=a^{-1}(y-b)\quad(mod 26)$**
- 条件：$(a,26)=1$

仿射密码是乘法密码和加法密码的结合

#### 密钥短语代替密码

- 密钥字（密钥短语）：英文短语/单词串

如 $\text{HAPPY NEW YEAR}\;\underrightarrow{\quad\small{去重}\quad}\;\text{HAPYNEWR}$，依次写在明文字母表下，之后将未出现的字母依次写下

| A | B | C | D | E | F | G | H | I | J | K | L | ... |
|-|-|-|-|-|-|-|-|-|-|-|-|-|
| H | A | P | Y | N | E | W | R | B | C | D | F | ... |

#### **⭐**缺陷：统计分析

- 密钥空间小，可穷举攻击
- 未隐藏明文字母出现频率，可以统计分析

![](https://feishu.cn/file/LLcMbpkTpoDk2bxPhlfcTye4nNe)

### **多表代换密码**

![](https://feishu.cn/file/Nx3fbuDPLojLMqxoSZacJcVYnSe)

## **⭐**2.3 置换密码（易位）

只改变位置的重新排列

### 步骤

1. 明文分块（固定长度 $d$）
2. 取置换函数 $f$ ，从  $1$\~$d$ 中选取整数排列
3. 每个块中的字母依据 $f$ 重新排列

![](https://feishu.cn/file/Fb3gbhkWeoypo7xSTL0cCylIn0e)

（下面的这个表格可能有点问题，和书、PPT上的不一样）

| 函数$f$ | 明、密文 |
|-|-|
| 1 2 3 4 5 | H E L L O |
| 3 5 1 2 4 | L O H E L |

### 攻击方式

- 唯密文攻击：查看密文块, **猜测**可能生成可读单词的排列方式。如果发现了某个块的置换方法, 就可以应用到密文的所有块中。
- 已知明文攻击：已知明文中的一个单词, **找出**包含已知单词的密文块, 通过比较已知单词与密文块, 确定置换方法。

## 2.4 常见古典密码

### 凯撒密码

加法密码， $k=3$

### 希尔密码

多表代换密码中 $\bold{B}=0$ 的情况

### 维吉尼亚密码

多表代换密码

![](https://feishu.cn/file/WFCVb0l6Sor7oHx3szJcSsX3nKd)

# 第三章 流密码

## 3.1 基本概念与原理

### 一次一密密码

- 明文：$x = x_{0}x_{1}x_{2}…$
- 密钥：$k = k_{0}k_{1}k_{2}…$
- 密文：$y = y_{0}y_{1}y_{2}…$
- 加密函数：$y_{i}=x_{i}+k_{i} (mod 26)$
- 解密函数：$x_{i}=y_{i}−k_{i} (mod 26)$

注：密钥为随机产生的, 而且只使用一次

**优点**

- 密钥随机产生, 仅使用一次
- 无条件安全
- 加密和解密为加法运算, 效率较高

**缺点**

- 密钥长度至少与明文长度一样长, 密钥共享困难, 不太实用

### **⭐**流密码基本概念

#### 基本思想

利用密钥 k 产生密钥流 $z=z_{0}z_{1}z_{2}\cdots$，并使用规则 $y_{i}=E_{z_{i}}(x_{i})$进行加密： $\color{red}{y=y_{0}y_{1}y_{2}{\cdots}=E_{z_{0}}(x_{0})E_{z_{1}}(x_{1})E_{z_{2}}(x_{2})\cdots}$

#### 密钥流

- 由密钥流发生器 $f$ 产生 $z_{i}=f(k,\sigma_{i})$
- $\sigma_{i}$ 是加密器中记忆元件（寄存器）在 $\color{red}{i}$ 时刻的状态

#### （自）同步流密码

- $\sigma_{i}$ 与密文无关的是同步流密码
- $\sigma_{i}$ 与密文有关的是自同步流密码，产生的错误会向后传播

## 3.2 线性反馈移位寄存器

### **GF(2)上 n 级 LFSR**

（感觉下边的图画得不太好，容易让人误以为$a_n$是输出，要记住$a_1$才是输出）

![](https://feishu.cn/file/X6ChbNyYQoEo6zxUWKpcvwCPnhh)

![](https://feishu.cn/file/SMlcbefKxo6GbWx19YmcsC1fn7d)

#### **⭐工作原理**

- 初始状态：用户确定
- 状态转移：

  - 时钟脉冲来临，将第 i 级寄存器内容传递给第 i-1 级寄存器 ($i=2,3,\dots,n$)
  - 第 1 级寄存器的内容作为输出
  - 反馈函数计算的值传递给第 n 级寄存器

#### **⭐反馈函数**

$$f(a_{1},a_{2},...,a_{n})=\color{red}{c_{n}a_{1}\oplus c_{n-1}a_{2}\oplus...\oplus c_{1}a_{n}}$$

注意：

- 系数不全为0，否则n个时钟脉冲后输出恒为0
- $\color{red}{c_{n}\ne0}$，否则第一级不起作用
- 这里也挺怪的，和$c_n$相乘的是$a_1$而不是$a_n$，需要注意一下。

#### **周期**

- 序列 $a$ 的周期记作 $p(a)$
- 对任意 ${k\in\bold{N}}$ 都有 $a_{k}=a_{k+l}$ 成立的最小正整数 $l$称为周期
- 周期达到最大$\color{red}{2^{n}-1}$（除全 0 状态）的序列称为 m 序列

#### \*特征多项式（课上没讲但21级期中考试考了）

$f(a)=1+c_{n}a^{1}+c_{n-1}a^{2}+...+c_{1}a^{n}$（对应反馈函数，即角标上移为幂次，末尾加1）

#### **游程与自相关函数**

- 游程：连续的 1 或 0
- 游程的长度：连续的 1/0 的个数
- 自相关函数:$R(τ)=\frac{1}{T}\sum_{k=1}^{T}(-1)^{\large a_{k}\,{\normalsize+}\,a_{k+τ}}\quad{(0\le τ\le T-1)}$

  - 和项表示一个周期内 $a_{k},a_{k+\tau}$ 移位比较，相同取1、不同取 -1
  - $\tau=0,R(\tau)=1$
  - $\tau\ne0,R(\tau)$为异相自相关函数

#### Golomb提出的随机性公设

1. 在序列的一个周期内, 0 与 1 的个数相差至多为 1。

说明 $\{a_{i}\}$ 中 0 与 1 出现的概率基本上相同

1. 在序列的一个周期内, 长为 $\mathsf{i}$的游程占游程总数的 $\frac{1}{2^{\mathsf{i}}}$ $(\mathsf{i}=1,2,\cdots)$，且在等长的游程中 0 的游程个数和 1 的游程个数相等。

说明 0 与 1 在序列中每一位置上出现的概率相同

1. 异相自相关函数是一个常数。

意味着通过对序列与其平移后的序列做比较，不能给出其他任何信息。

#### **⭐ m 序列性质：**

周期达到最大值$\color{red}{2^{n}-1}$

1. 一个周期内, 0,1 出现的次数分别为 $2^{n-1}-1$ 和 $2^{n-1}$。
2. 一个周期内，总游程数为 $2^{n-1}$

   1. 对 $1\le i\le{n-2}$，长为 $i$的游程有 $2^{n-i-1}$ 个, 且 0、1 游程各半
   2. 长为 $n-1$ 的 0 游程一个, 长为 $n$ 的 1 游程一个。
3. $\{a_{i}\}$的自相关函数为 $R(\tau)=\begin{cases}\qquad\quad\large1&,\tau=0\\\\\huge-\frac{1}{2^{n}-1}&,0\lt\tau\le2^{n}-2\end{cases}$

## \*3.3 A5/1和RC4（了解即可）

略

# 第四章 分组密码

## 4.1 分组密码概述

### **⭐分组密码设计原则**

- **混淆**原则 (Confusion)

是一种使密钥和密文之间的依赖关系尽可能模糊。即使敌手获取了一些密文的统计特性, 也无法推测密钥。常使用代替方法实现混淆（通常复杂代换）。

- **扩散**原则 (Diffusion)

使明文和密文的关系变得尽可能的复杂, 即密文中的每一位受明文中的许多位的影响。常使用置换方法实现扩散（通常是重复执行置换再加一个函数）

#### 乘积密码

也叫迭代密码, 通过轮函数的多次迭代, 对数据重复迭代操作, 实现扩散与混淆

#### 分组密码的迭代方式

- 代换 - 置换网络 (Substitution-Permutation)
- Feistel 网络

### **⭐**分组密码的迭代方式 — SP 网络

S表示代替, 又称为混淆层

P表示置换, 又称为扩散层

![](https://feishu.cn/file/Mn0DblPvgocEwvxgcY3cu0Munmb)

典型代表：AES

### **⭐**分组密码的迭代方式 — Feistel 网络

![](https://feishu.cn/file/RdHEbgS8loCjvRxxllQc9aI3nJb)

1. 明文分组
2. 输出$L_{i}=R_{i-1}\\R_{i}=L_{i-1}\oplus{f(R_{i-1},k_{i})}$，最后一轮输出互换（加解密结构一致）
3. 解密 子密钥逆序使用
4. 参数

   1. 明密文分组长度；密钥长度
   2. 子密钥生成
   3. 轮函数；轮数

典型代表：DES

## 4.2 DES数据加密标准

### **⭐**概述

DES是迭代型分组密码算法（Feistel 类型）

基本参数：

| **明、密文分组长度** | 64 bit |
|-|-|
| **密钥长度** | 64 bit（**有效 56** bit，**校验** **8** bit） |
| **迭代轮数** | 16 轮 |
| **子密钥长度** | 48 bit |

算法过程（每一组）：

![](https://feishu.cn/file/OtjdbNQHjouwTAxSBDKc4Mdxn9d)

- 初始置换 ***IP***
- **16** 轮迭代运算
- 逆初始置换 ***IP*(-1)**
- 子密钥产生

### **⭐**DES加密过程

核心是轮函数$f$

DES总览

#### 〇 分组填充

![](https://feishu.cn/file/JKLZbtGlJoHHhAxR3wUc2Rbkntd)

#### 一 初始置换 IP

对64位明文重新排列

##### 逆初始置换

初始置换的逆过程

> 最后一轮不左右交换（也可以理解成第十六轮后多一个左右交换），也就是执行的$IP^{-1}(R_{16}\parallel L_{16})$，这样可以让加解密使用同一个算法

![](https://feishu.cn/file/SgNabzu96ovn6ixU7ZrcbGA7n86)

#### 二 16轮迭代运算

##### 运算规则

$$\color{red}{L_{i}=R_{i-1}}\\{R_{i}=L_{i-1}\oplus f(R_{i-1},k_{i})}$$

![](https://feishu.cn/file/IrNqbX4NpoVhcAxl7CMcna55n4e)

**注意**：第十六轮不进行交换操作，目的是使加解密可以用同一个算法。

> 目前**轮函数$f$**和**（第$i$轮使用的）子密钥$k_{i}$**都还未知，接下来会重点说明轮函数$f$是什么过程，以及密钥$k_{i}$的生成过程

##### 轮函数 f

包含四个变换

![](https://feishu.cn/file/A6PIbgld8oAAmMx6J86cxGttnAb)

###### 扩展置换 EP（Expansion Permutation）

- 目的（位数变化）：32 位 输入 $\longrightarrow$ 48 位 输出（原因：与 48 位子密钥异或）
- 过程：将 32 位输入分成 8 组，每组 4 位。左边增加左侧相邻分组的最后一位（第一组左侧是第八组），右边增加右侧相邻分组的第一位，扩展成 6 位。

![扩展表格](https://feishu.cn/file/U3BhbUmkToSTcCxpfP6czBL4nZc)

![具体过程](https://feishu.cn/file/Csc3bjcwZoT7vCxtTJFcb2mTnce)

###### 子密钥异或

过程：将扩展置换得到的 48 位结果与子密钥 $k_{i}$ 进行异或

###### **⭐**S盒代替

概念：**非线性**运算，是DES的核心。即 $S(x)\oplus S(y) \ne S(x\oplus y)$

目的（位数变化）：48位 输入 $\longrightarrow$ 32 位 输出

过程：

- 分组：分为 8 组，每组 6 位$\longrightarrow\large x_{1}x_{2}x_{3}x_{4}x_{5}x_{6}$
- 输入处理：分别输入 8 个不同的S盒，将 $\color{blue}{x_{1}x_{6}}$ 转换成十进制数$0\sim 3$代表**行号**，再将 $\color{red}{x_{2}x_{3}x_{4}x_{5}}$ 转换成十进制数$0\sim 15$代表**列号**。
- 查表（S盒）：得到的行号和列号在对应的S盒查表得到输出结果。

![查表规则](https://feishu.cn/file/VcMSbi5AcoLs0rxmwEycld8Onse)

![示例](https://feishu.cn/file/DsxhbUhpxow7KpxhLJpcdztbnOg)

###### P盒置换

![](https://feishu.cn/file/DycgbFJmIoyYnPxL6yWcwoMGnBf)

说明：输出即为轮函数 $f(R_{i-1},k_{i})$ 的最终结果。

过程：32位根据P盒变换位置。

特点：

1. 一行中的数据来自不同行
2. 一行中的数据都不来自本行

#### 三 子密钥生成

![](https://feishu.cn/file/H5lHbGbuQonQ3DxInsCcwiN7nmh)

##### **1. 初始置换 PC-1**

目的（位数变化）：64位密钥 $\longrightarrow$ 56位，并重排

过程：根据PC-1表格，将密钥重新排列（同时去掉奇偶校验位）；分成左右两半$C_{0}$（前28位）和$D_{0}$（后28位）

**2. 循环左移位**

过程：根据轮数不同，每轮移位次数如表所示。循环移动的**总位数**为28位，刚好使得$C_{0}=C_{16},D_{0}=D_{16}$。

##### **3. 压缩置换 PC-2**

目的（位数变化）：56 位有效密钥 $\longrightarrow$ **48 位子密钥**。

过程：根据PC-2表，去掉了第9,18,22,25,35,38,43,54位。同时，$C_{i},D_{i}$还是**下一轮**子密钥计算的输入。

![](https://feishu.cn/file/F7dlbCJVsoRsasxHmI6cPFvjnid)

#### DES的雪崩效应

![](https://feishu.cn/file/DlJMbCztQoWaovxEm2GcUYLYnVc)

![](https://feishu.cn/file/TytPbvlTFoE9i4x9Rz0cyi9KnHf)

### DES解密过程

![](https://feishu.cn/file/X6CRbth98ooXMcx1WG7cJBbGn2c)

![](https://feishu.cn/file/CDDnb7o8LoF8yJx8REMcp7Iwnce)

### **⭐**DES的安全性

#### 互补性

DES算法具有互补性。若明文组x逐位取补, 密钥k逐位取补，即：$y=D_{k}(x)\longrightarrow\overline{y}=D_{\overline{k}}(\overline{x})$，使得选择明文破译的工作量减半

#### 弱密钥

##### 弱密钥

如果给定初始密钥k，得到的各轮子密钥相等，就称k为弱密钥。坏处：导致 $D(D(x))=x,D^{-1}(D^{-1}(x))=x$，加密或解密两次可恢复出明文。

##### 半弱密钥

使用某对子密钥可以互相解密， $D_{k1}(D_{k2}(x))=x$

#### 密钥搜索机

DES 由于密钥长度过短，可以暴力搜索破解

## 4.3 AES 高级加密标准

### 补充：有限域基础

见文末[【附录1：有限域基础】](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-Sglndm4qHoOF0TxvJ6DcZgPNnyb)（点此蓝字链接可跳转）

速查说明：

- 字节代替——[求逆元](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-Y83gdo9sToC88FxyyaIcSCMQnAe)
- 列混合——$GF(2^8)$[乘法计算技巧](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-Uzx1dWtjroIRc4xtoincDnS1njf)

### AES概述

AES算法也是**迭代性分组密码**算法。

#### **⭐**基本参数

| **明、密文分组长度** | 128 bit |
|-|-|
| **密钥长度** | 128/192/256 bit |
| **迭代轮数** | 10/12/14 轮 |
| **子密钥长度** | 128 bit |

#### AES的结构

##### 状态

算法中间的结果

**以字节为元素**的 $4\times4$**矩阵**阵列表示

![](https://feishu.cn/file/BU32bd7KCo2NkXxYlRScyp4xnEe)

![](https://feishu.cn/file/Bk1Kb5rmLoYTVaxn02Ucx3nsnTg)

##### 种子密钥

**以字节为元素的矩阵**阵列描述

阵列为4**行**,

**列**数为密钥长度除32, 即4列(128比特)、6列(192比特)、8列(256比特)。

##### **⭐**算法结构四个阶段

![](https://feishu.cn/file/JeNgb7GU2oAWPaxVNzOcZFw3n4f)

包括一个置换和三个代替：

- 轮密钥加（AddRoundKey）：当前分组和拓展密钥的一部分进行按位异或。
- 字节代替（Substitute bytes）：（**非线性**）用一个S盒完成分组的字节到字节的代替。
- 行移位（ShiftRows）：一个简单置换。
- 列混合（MixColumns）：（**线性**）利用有限域$GF(2^8)$算术特性的一个代替。

**每个阶段均可逆**：后三个阶段都有对应的逆函数，而轮密钥加的逆就是用同样的轮密钥和分组相异或（异或本来就是可逆的）。

> 如下图（左）所示，加密和解密的最后一轮只包括三个阶段（红字部分）。同样这也是因为AES的特定结构决定、以及算法可逆性要求的。

![AES步骤概览](https://feishu.cn/file/XgCOb1B0Loa5NoxpH1Gc4v7Anbf)

![AES一轮加密过程](https://feishu.cn/file/MvU1bSAQ7oAvx8xbcsncKkWknUf)

### AES的变换函数

4个阶段的加密、解密过程以及原理

> 个人认为列混合是最难理解的部分，所以写得详细，其他部分简略了一些。

#### 字节代替变换

**非线性变换** $Y=AX^{-1}+B\quad\left(\small XX^{-1}=1\;mod\;m(x)\right)$

> 为什么是非线性？
>
> ——因为使用了乘法逆元。

##### 正向字节代替变换

操作对象：状态的每个字节

操作过程：（即求出S盒每个对应字节的过程）

1. 求逆元：将字节看作有限域$GF(2^8)$上的元素, 映射到自己模$m(x)$的乘法逆元$(m(x)=x^8+x^4+x^3+x+1)$，$00$的逆为自身。
2. 仿射变换：对$(1)$中的结果（记为$x_7x_6x_5x_4x_3x_2x_1x_0$）做$GF(2)$上的可逆仿射变换：$y = Ax+B$，其中：

$A$是一个$GF(2)$上$8×8$的可逆矩阵，$B$是$GF(2)$上一个**8**位列向量。

变换公式：

$$y_i=y_i\oplus x_{i+4}\oplus x_{i+5}\oplus x_{i+6}\oplus x_{i+7}\oplus b_i$$

其中，$b_i$表示字节$B=01100011$的第$i$位

矩阵形式：

![](https://feishu.cn/file/SILibwwFjoz7h8xg0N6cSdUTn9e)

得到S盒：

![](https://feishu.cn/file/UoJobr7csoAWKTxYMy6cqZvanCd)

##### 逆向字节代替变换

变换公式：

$$x_i=y_{i+2}\oplus y_{i+5}\oplus y_{i+7}\oplus d_i$$

其中，$d_i$表示字节$D=00000101$的第$i$位

矩阵形式：

![](https://feishu.cn/file/ArIdb1RcOokzLTxuvkPcAlrdnKg)

逆S盒：

![](https://feishu.cn/file/FjgHbX1wOolgO4xZ8egcZD62nod)

##### 基本原理

> S盒被设计成能够抵抗已知的密码分析攻击，需要输入位与输出位之间相关性很低，且输出值不能是输入的线性数学函数。非线性度的产生是因为使用了乘法逆元。此外，在变换公式中选择的常量$B=01100011$使得在S盒中没有不动点（$Sbox(a)=a$）也没有“反不动点”（$Sbox(a)=\overline{a}$，其中$\overline{a}$表示$a$的逐位取反）。

#### 行移位变换

> 最简单的部分

##### 正向行移位变换

将状态阵列的各行进行循环左移, 不同行的移位量不同

- 第一行：不变
- 第二行：循环左移1字节
- 第三行：循环左移2字节
- 第三行：循环左移3字节

##### 逆向行移位变换

左移变右移

#### 列混合变换

##### 系数在$GF(2^8)$的多项式模运算（公式推导）

状态矩阵一列中的四个字节可以表示为系数在$GF(2^{8})$上的、次数小于4的多项式。

所有符合上述条件的多项式可以组成一个多项式环。

$$a(x)=a_{3}x^{3}+a_{2}x_{2}+a_{1}x+a_{0}\\b(x)=b_{3}x^{3}+b_{2}x_{2}+b_{1}x+b_{0}\\c(x)=c_{3}x^{3}+c_{2}x_{2}+c_{1}x+c_{0}$$

> 这些系数（$a_{0}$等），（还有不定元$x$）可以看作是有限域$GF(2^{8})$上代表一个字节的多项式（**系数**只能是0或者1，次数不大于7）；
>
> 而$a(x),b(x),c(x)$并不是有限**域**$GF(2^8)$上的多项式，而是构建出来的**系数**在$GF(2^{8})$上的、次数小于4的多项式**环**中的多项式。
>
> 接下来说明多项式$a(x),b(x),c(x)$的模运算——加法和乘法是如何实现的。

###### 加法

加法就是对应系数相加，也就是系数之间逐位异或。

> 也就是对应的系数多项式在$GF(2^{8})$上的加法，即异或。

###### 乘法（公式推导）

定义乘法为$c(x) = a(x)\otimes b(x)\quad{mod(x^{4}+1)}$

首先有如下公式：

$$x^{j}\ mod\ (x^{4}+1)=x^{j\ mod\ 4}$$

> 这个公式就是在$GF(2^{8})$上的多项式模运算，系数都是1或0（即$f(x)\ mod\ (x^{4}+1)=-f(x)$）。公式证明如下：$x^{j}\ mod\ (x^{4}+1) \\=(x^{j}+x^{j-4})+(x^{j-4}+x^{j-8})+...+(x^{(j\ mod\ 4)+4}+x^{j\ mod\ 4})+x^{j\ mod\ 4} \\=x^{j\ mod\ 4}$

利用这个公式，可以计算：

$$\begin{equation}\begin{split}c(x) = &a(x)\otimes b(x) \\= &(a_{3}x^{3}+a_{2}x_{2}+a_{1}x+a_{0})(b_{3}x^{3}+b_{2}x_{2}+b_{1}x+b_{0})\\= &a_{3}b_{3}x^{2}+a_{3}b_{2}x+a_{3}b_{1}+a_{3}b_{0}x^{3}\\+ &a_{2}b_{3}x+a_{2}b_{2}+a_{2}b_{1}x^{3}+a_{2}b_{0}x_{2}\\+ &a_{1}b_{3}+a_{1}b_{2}x^{3}+a_{1}b_{1}x_{2}+a_{1}b_{0}x\\+ &a_{0}b_{3}x^{3}+a_{0}b_{2}x_{2}+a_{0}b_{1}x+a_{0}b_{0}\\c_{0}= &a_{0}b_{0}+a_{3}b_{1}+a_{2}b_{2}+a_{1}b_{3}\\c_{1}= &a_{1}b_{0}+a_{0}b_{1}+a_{3}b_{2}+a_{2}b_{3} \\c_{2}= &a_{2}b_{0}+a_{1}b_{1}+a_{0}b_{2}+a_{3}b_{3} \\c_{3}= &a_{3}b_{0}+a_{2}b_{1}+a_{1}b_{2}+a_{0}b_{3} \end{split}\end{equation}$$

若将上述计算表示成矩阵就是：

$$\begin{pmatrix}c_{0}\\c_{1}\\c_{2}\\c_{3}\end{pmatrix}=\begin{pmatrix}a_{0}&a_{3}&a_{2}&a_{1}\\a_{1}&a_{0}&a_{3}&a_{2}\\a_{2}&a_{1}&a_{0}&a_{3}\\a_{3}&a_{2}&a_{1}&a_{0}\end{pmatrix}\begin{pmatrix}b_{0}\\b_{1}\\b_{2}\\b_{3}\end{pmatrix}$$

> 如果预习到这里还是看不懂，很正常。可以结合后面的具体例子来理解。
>
> （当然我写的注释仅仅是个人理解，也可能有错误或者疏漏的地方，欢迎指正）

##### 正向列混合变换

- 是一种**线性变换**，混淆状态矩阵的每一列。
- 作用是[**扩散**](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-DXqsdaWIxozBrMxVTpacem33nGe)。

将每列的四个字节都视为$GF(2^{8})$上多项式, 与固定的多项式$a(x)$进行模$x^{4}+1$乘法, 要求$a(x)$模$x^{4}+1$可逆。

> 注意，因为$x^{4}+1$并不是既约多项式（不可约多项式），$x^{4}+1=(x+1)(x^{3}+x^{2}+x+1)$
>
> 因此这个多项式$a(x)$需要满足$gcd[a(x),x^{4}+1]=1$

AES中这个固定的多项式是：

$$a(x)=\{03\}x^3+\{01\}x^2+\{01\}x+\{02\}$$

矩阵形式就是：

$$\begin{pmatrix}c_{0}\\c_{1}\\c_{2}\\c_{3}\end{pmatrix}=\begin{pmatrix}02&03&01&01\\01&02&03&01\\01&01&02&03\\03&01&01&02\end{pmatrix}\begin{pmatrix}b_{0}\\b_{1}\\b_{2}\\b_{3}\end{pmatrix}$$

过程举例：

> 这里就用PPT上的例子了，图上画的圈和标注都是和前面对应的个人理解

![](https://feishu.cn/file/RUkVb9bWgonXGOx6xjmcOlGrnTe)

##### 逆向列混合变换

逆向列混合变换需要一个多项式$b(x)$满足$b(x)=a^{-1}(x)\ mod\ (x^4+1)$

由此可得：

$$b(x)=\{0B\}x^3+\{0D\}x^2+\{09\}x+\{0E\}$$

矩阵形式：

$$\begin{pmatrix}c_{0}\\c_{1}\\c_{2}\\c_{3}\end{pmatrix}=\begin{pmatrix}0E&0B&0D&09\\09&0E&0B&0D\\0D&09&0E&0B\\0B&0D&09&0E\end{pmatrix}\begin{pmatrix}a_{0}\\a_{1}\\a_{2}\\a_{3}\end{pmatrix}$$

##### \*基本原理(补充)

正向列混淆变换可以由下列基于状态的矩阵乘法表示：\begin{pmatrix}
02&amp;03&amp;01&amp;01\\
01&amp;02&amp;03&amp;01\\
01&amp;01&amp;02&amp;03\\
03&amp;01&amp;01&amp;02
\end{pmatrix}
\begin{pmatrix}
s_{0,0}&amp;s_{0,1}&amp;s_{0,2}&amp;s_{0,3}\\
s_{1,0}&amp;s_{1,1}&amp;s_{1,2}&amp;s_{1,3}\\
s_{2,0}&amp;s_{2,1}&amp;s_{2,2}&amp;s_{2,3}\\
s_{3,0}&amp;s_{3,1}&amp;s_{3,2}&amp;s_{3,3}
\end{pmatrix}
=
\begin{pmatrix}
s'_{0,0}&amp;s'_{0,1}&amp;s'_{0,2}&amp;s'_{0,3}\\
s'_{1,0}&amp;s'_{1,1}&amp;s'_{1,2}&amp;s'_{1,3}\\
s'_{2,0}&amp;s'_{2,1}&amp;s'_{2,2}&amp;s'_{2,3}\\
s'_{3,0}&amp;s'_{3,1}&amp;s'_{3,2}&amp;s'_{3,3}
\end{pmatrix}
“在此式中，矩阵的系数基于码字间有最大距离的线性编码，这使得每列的所有字节具有良好的混淆性。”（看起来似乎是信息论相关，但我不会，丢个信息论文档在这里）

#### 轮密钥加变换

##### 正（逆）向轮密钥加

128位的状态与128位的轮密钥按位异或。

> 异或可逆，逆是自身。

##### 密钥扩展算法（子密钥生成）

总输入：4个字（即16个字节，128位）

总输出：44个字（因为有10轮，所以总共$(10+1)×4$个字）

生成过程

1. 初始子密钥

![](https://feishu.cn/file/T8B5b4dJBoHEtxxxagacwKwMnpf)

1. 1\~10 轮子密钥（前一个、上一个）

   1. 最左字 ${\color{red}{w_{4N}}}=w_{4(N-1)}\oplus{t_{4N}}$
   2. $t_{4n}=Sub(Rot(w_{4N-1}))\oplus{RC_{N/1}}$

      1. 字节旋转 Rot：循环左移1个字节
      2. 字节代替 Sub：对输入字中每个字节S盒代替
      3. **轮常量**异或：$RC_{N/1}$即轮常量，是一个字，右边3个字节恒为0.
   3. 其余字 ${\color{red}{w_{4N+j}}}=w_{4N+j-1}\oplus{w_{4(N-1)+j}}\quad (j=1,2,3)$

示例：

![](https://feishu.cn/file/SqqcbU7KFoe9NkxD0fbck9iGnOb)

##### \*基本原理（补充）

> 使用与轮相关的常量是为了防止不同轮的轮密钥生成方式上的对称性或相似性，参考标准如下：
>
> - 知道密钥或轮密钥的部分位不能算出轮密钥的其他位
> - 是一个可逆的变换（即知道扩展密钥中任何连续的$Nk$个字能够重新生成整个扩展密钥。$Nk$是构成密钥所需的字数。若知道的少于$Nk$位，就难以重建，知道位数越少越难）
> - 使用轮常量可消除对称性
> - 将密钥的差异扩散到轮密钥中的能力：即密钥的每个位会影响轮密钥的许多位
> - 足够的非线性能够阻止轮密钥的差异完全由密钥的差异决定

## 4.4 分组密码工作模式

![](https://feishu.cn/file/W89fb2OePoUgNmx4yNlcK3uAnih)

![](https://feishu.cn/file/Euo8bhw1JoTbzVxSJlucUgIHnHg)

### 多重加密（DES）

#### **⭐**双重DES

##### 概念

使用两个密钥进行两次加密

$$C=E(K_2,E(K_1,P))$$

解密时逆序使用两个密钥

$$P=D(K_1,D(K_2,C))$$

##### \*约化为单次加密（补充）

若给定两个密钥$K_1,K_2$，则可能存在$K_3$使得：

$$E(K_2,E(K_1,P))=E(K_3,P)$$

所以使用了两个密钥并没有提高太多安全性

##### 中途相遇攻击法Meet-in-the-Middle Attack

> 理解方式：用空间换时间

$$X=E(K_1,P)=D(K_2,C)$$

首先用全部可能的$K_1$值加密$P$得到所有的$X$，再用全部可能的$K_2$解密$C$并与$X$比较，如果配对那么密钥就是当前对应的两个$K_1,K_2$。

#### **⭐**三重DES

对付中间相遇攻击的方法：用三个密钥进行三次加密。

采用“加密-解密-加密”序列

$$C=E(K_1,D(K_2,E(K_3,P))),P=D(K_3,E(K_2,D(K_1,C)))$$

（也可以是使用两个密钥）

$$C=E(K_1,D(K_2,E(K_1,P))),P=D(K_1,E(K_2,D(K_1,C)))$$

### **⭐⭐**分组密码工作模式

注意结构（示意图）、表达式、优缺点

#### \*速通总结表

![](https://feishu.cn/file/HdIkbyJaKoF8LCx35iQcvM3gn7e)

#### ECB电码本模式

- 特点：等长划分明文块，分别加密，将密文块连接（分组密码的工作模式）
- 优点：可并行计算速度快，错误不传播
- 缺点：未隐藏统计规律，不能抵抗替换攻击

#### **CBC**密码分组链接模式

- 特点：引入初始向量 $IV$、记忆，同明文可产生不同密文
- 计算方式：当前明文块 $\oplus$前一密文块，使用初始向量 $IV$ 加密首块明文
- 优点：隐藏统计规律
- 缺点：错误传播

  - 加密时出错：向后影响全体
  - 解密时出错：至多有限传播 2 块

![](https://feishu.cn/file/KPWubYia8oN73ax91GaclwjLnJc)

#### **CFB**密码反馈模式

- 特点：可按字符、字节或 bit 处理
- 计算方式（见图）：

  - 使用密钥 $k$ 加密初始向量 $IV$ 得到 $n $ 比特序列
  - 序列高 $j$ 比特 $\oplus$ $j$ 比特明文块 $\longrightarrow$ 密文块
  - $IV$ 左移 $j$ 比特，将密文块接在 $IV$ 后，成为新 $IV$（ $\approx$ 密钥流生成器）
- 优点：适应多种格式
- 缺点：错误传播至多影响 $\color{red}\lceil n/j\rceil$ 块密文，加密效率低

![](https://feishu.cn/file/ElNmb0PwAoqxqdxdnmaclBlfnnc)

#### **OFB**输出反馈模式

- 特点：采用加密函数的输出反馈
- 计算方式同上
- 优点：预处理密钥流，错误不传播

![](https://feishu.cn/file/Zih0bkyqMorH49xaR0Rcz7fvnyh)

#### **CTR计算器模式**

- 特点：使用固定密钥 $k$ 分别加密 $t$ 个 $n$ 比特互异向量 $CTR_{i}$，作为密钥流
- 计算方式： ${\color{red}{c_{i}=E_{k}(CTR_{i})\oplus m_{i}}}\quad{1\le i \le t}$

![](https://feishu.cn/file/Bi75bXxHjoCW3KxxmW8cv6WKnqe)

![](https://feishu.cn/file/LPo5beYEXofNlhxMOgDcXBhOnwg)

#### 总结

![](https://feishu.cn/file/O6hvbjcrdocWaixl8hRcC3qGn1d)

![](https://feishu.cn/file/RSUibI9ZOo66hKxtLDOcHVuDnRf)

# 第五章 Hash 函数

## 5.1 Hash函数的概念

### 定义

- Hash函数也称杂凑函数、报文摘要函数或单向散列函数。
- 任意长消息 $m\longrightarrow$ 固定长输出 $h(m)$

![](https://feishu.cn/file/FkeqbcCf5oGjFFxLzCncuXIWnJh)

### **⭐**性质

1. **不定长**输入 $\longrightarrow$ **定长**输出
2. **计算高效**：对$\forall x$，计算$h(x)$比较容易
3. **单向性**（抗原像攻击）：对给定值$z$，找到满足$h(x)=z$的$x$在计算上是不可行的。
4. **抗弱碰撞性**（抗第二原像攻击）：对给定值$x$，找到$y(y\ne x)$满足$h(x)=h(y)$在计算上是不可行的。
5. **抗强碰撞性**（抗碰撞攻击）：找到一组$x,y$，满足$h(x)=h(y)$在计算上是不可行的。

> 1. （补充）伪随机性：$H$的输出满足伪随机性测试标准。

*碰撞性*：输入空间大 $\rightarrow$ 输出空间小，碰撞一定存在，但要求在多项式时间内找不到碰撞（计算安全）。

### 基本用法

> 图中符号说明：
>
> - M：Message明文
> - H：使用hash函数加密
>
>   - H(M)：M的hash值（消息摘要）
> - $\parallel$：将两段消息前后连接
> - E：加密（根据下标的密钥判断是对称还是非对称）
> - K：（对称）密钥
>
>   - $SK_{b}$：$Bob$的私钥Secret Key
>   - $PK_{b}$：$Bob$的公钥Public Key
> - C：密文
> - D：解密
> - S：秘密值

#### 消息认证

> “消息认证是用来验证消息完整性的一种机制或服务。消息认证确保收到的**数据**确实与发送时的一样（即没有修改、插入、删除和重放）。此外，通常还要求消息认证机制确保发送方声称的**身份**是真实的。”
>
> 当哈希函数用于提供消息认证功能时，哈希函数值通常称为**消息摘要**。

##### A.

提供认证：使用了对称加密算法$E$因为只有$A$和$B$共享密钥$K$，所以消息必定来自$Bob$且未被更改

> 哈希码提供实现认证所需的结构冗余。

提供保密：因为加密应用到了整个消息和哈希值，因此有保密性。

![](https://feishu.cn/file/XKf6boTkmoSxnsx0dFQcgFZdn05)

##### B.

提供认证：只使用对称密码加密哈希值，通过比较哈希码实现认证。

> 对于不要求保密性的应用，降低了加密和解密的开销。

![](https://feishu.cn/file/UNuJbHgOXoF6xRxrf6EcOhE0nGe)

##### C.

提供认证：不使用加密算法而只用哈希函数实现消息认证。**前提条件**是通信双方共享一个相同的**秘密值**$S$，$Bob$将消息$M$和秘密值$S$连接后计算哈希值，因为$Alice$拥有秘密值$S$，因此可以重新计算哈希值比较认证。

> 由于秘密值$S$本身未被发送，所以敌手无法修改截获的消息，也不能生成假消息。

![](https://feishu.cn/file/EIS1bCy3HoQlUnxonqbcMk5HnTe)

##### D.

提供认证：和方案C一样。

提供保密：在方案C的基础上对整个消息和哈希值进行加密，提供保密性。

![](https://feishu.cn/file/BJUKbGQ4DoFKfuxfTwvcutZVnFc)

#### 数字签名

> 数字签名与消息认证类似，但用途远不止消息认证。（详见第七章）
>
> “在数字签名的情形下，使用用户**私钥**加密消息的哈希值。知道该用户**公钥**的任何人都能验证与该数字签名关联的消息的完整性。此时，想要篡改消息的敌手需要知道用户**私钥**。”

##### E.

提供认证：使用了公钥加密算法。$Bob$用私钥加密哈希值，类似方案B。

> 提供数字签名：由于只有发送方能生成**加密**后的哈希码，所以这种方法还提供数字签名。

![](https://feishu.cn/file/BHfFb56SIouKmwxRNsEcduUXnee)

##### F.

（这种技术比较常用）

提供认证：和方案E一样。

> 提供数字签名：和方案E一样。

提供保密：在方案E的基础上，再使用一个**对称密钥加密**（（消息）与（用私钥加密后的哈希值）的连接）。

> （上面这句话有点长，手动用括号断句了一下方便理解。）

![](https://feishu.cn/file/FcM5bZk4ho7pd3xQ0Facho3bnne)

### **⭐**迭代型 Hash 函数

- 对输入 $m$ 分组，分为 $L$ 个 $b$ 比特长分组 $Y_{0},Y_{1},\dots,Y_{L-1}$
- 最后一个分组需要进行填充，且包括消息 $m$ 的长度（填充前）

![结构图示](https://feishu.cn/file/SZZEbgEBuon971xxmaUcrCm0n0d)

- 初始值：$CV_{0}=IV$
- 链接变量：$CV_{i-1}$
- 压缩函数：$f$（通常 $b\gt{n}$）

  - 第 1 轮需要一个初始值$IV$
  - 第 $i$轮输入：上一轮的输出（链接变量）$CV_{i-1}$，本轮的消息分组 $Y_{i-1}$
  - 第 $i$轮输出：$CV_{i}=f(CV_{i-1},Y_{i-1})\quad{1\le{i}\le{L}}$
  - $Hash$ 值 $H(m)=CV_{L}$最后一轮的输出

## 5.2 基于分组密码的Hash函数

- [CBC 和 CFB 模式](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-IcNAd2chSovI83xzIzuctFTnnXv) 的密文块依赖于明文块和前面的密文块，满足 Hash 函数的单向性和抗碰撞性；取最后一个密文块为 Hash 值，满足压缩性

### 基于分组密码 CBC 模式的 Hash 函数

![结构图示](https://feishu.cn/file/QpnUbLoBOoFmw3xZilectTATnZc)

- 输入 $m\longrightarrow$ $L$ 个 $n$ 长分组 $m_{0},m_{1},\dots,m_{L-1}$
- 初始值：$H_{0}=IV$
- 分组密码加密算法 $E_{k}$

  - 第 $i$轮输出： ${\color{red}{H_{i}=E_{H_{i-1}}(m_{i-1})\oplus{m_{i-1}}}}\quad{1\le{i}\le{L}}$
  - $Hash$ 值 $H(m)=H_{L}$最后一轮的输出

![](https://feishu.cn/file/HVwab8MEtoR2bBxzA36culGSn8b)

![](https://feishu.cn/file/Ix21b4Fv2oHGIbx6bzackJvuntx)

## 5.3 MD5 算法

### **⭐**概述

| **结构** | 迭代型 |
|-|-|
| **分组长度** | 512 比特 |
| **输入** | $\lt2^{64}$ 比特的任意长 |
| **输出** | 128 比特 |

### **⭐**处理过程

![](https://feishu.cn/file/BMNybsMKoocxWCxbBQ4cph6KnDh)

#### 消息填充

- 填充比特数： $1\le{i}\le512$（必须填充）

> 例如：消息长度为448 bit，则需填充512 bit 使其长度变为960 bit。

- 要求：填充后消息长度$K\ mod\ 512=448$，留出$\color{blue}{64}$bit 用于第二步。
- 内容：第一位是1，之后都是0 $\longrightarrow\underline{1000\cdots}$

#### 附加消息长度，划分消息

- 在留出的 64bit，以小端序little-endian方式（低地址存放低有效字节），以$2^{64}$为模数取模表示消息填充前的长度。
- 填充后的消息长度 $=L\times512=N\times32$
- 按字（32 bit）表示消息 $M[0,1,\dots,N-1]$

#### 对 MD 缓冲区初始化

- 长度：128 bit
- 划分：4 个字寄存器（32 bit），小端存储
- 初值：

| 字寄存器 | 存储取值 | 实际取值 |
|-|-|-|
| A | 01234567 | 67452301 |
| B | 89ABCDEF | EFCDAB89 |
| C | FEDCBA98 | 98BADCFE |
| D | 76543210 | 10325476 |

#### 处理消息

- 分组$Y_{q}(q=0,...,L-1)$经压缩函数 $H_{MD5}$ 处理。
- $H_{MD5}$是算法的核心，其中有四轮处理过程。

#### 输出

消息摘要 $MD=$ 第 $L$ 个（最后一个） $H_{MD5}$ 的输出

### 压缩函数$H_{MD5}$处理过程

- 初值 $IV$，第 $q$ 个分组 $Y_{q}$，分组数 $L$，链接变量 $CV_{q}$，最终摘要值 $MD$
- $CV_{0}=IV,\quad MD=CV_{L}$
- 轮函数：$RF_{x}$ ，使用基本逻辑函数
- $+$：字的模 $2^{32}$ 加法
- 整体计算： $CV_{q+1}=CV_{q}+RF_{I}(Y_{q},RF_{H}(Y_{q},RF_{G}(Y_{q},RF_{F}(Y_{q},CV_{q})))$

  -  $CV_{q+1}=$第 4 轮输出 $+$ 第 1 轮输入 $CV_{q}$
- 步进迭代过程： $\color{red}{}A\leftarrow{}B+CLS_{S}(T[i]+X[k]+g(B,C,D)+A)$

压缩函数 $H_{MD5}$ 由四轮运算组成，每轮由 16 步组成。在第 $q$ 轮：

- $A,B,C,D$：字缓冲区的值
- $g$：基本逻辑函数 $\{F,G,H,I\}$ 之一
- $X[k]$：第 $q$分组的第 $k$ 个字， $k=\rho_{j}(i)$ 为固定置换
- $T[i]$：$T$ 表的第 $i$ 个字
- $CLS_{S}$：循环左移 $S$ 位

![](https://feishu.cn/file/LWPabUzKho9e4Nxh83ycYaRHnGt)

![一步迭代结构图](https://feishu.cn/file/WbCpbqZtToIDqVxoganc1FxanIb)

**四轮中的四个不同点**：

- 逻辑函数$F,G,H,I$
- 消息分组使用顺序$X[i],X[\rho _{2}(i)],X[\rho _{3}(i)],X[\rho _{4}(i)]$
- 常数$T[i]$
- 循环移位次数

#### 逻辑函数$F,G,H,I$

3 个字→1 个字

$$F(B,C,D)=(B\land C)\lor(\overline{B}\land D)$$

$$G(B,C,D)=(B\land D)\lor(C\land\overline{D})$$

$$H(B,C,D)=(B\oplus C\oplus{}D)$$

$$\;\,I(B,C,D)=C\oplus(B\lor\overline{D})$$

#### 消息分组使用顺序

对于 $X[k]=m(16q+k)\quad{}(k=0,\dots,15)$

- 第 1 轮以初始次序使用
- 第 2\~4 轮做置换，以新次序使用

  - $\rho_{2}(i)=(1+5i)\quad {mod 16}$
  - $\rho_{3}(i)=(5+3i)\quad {mod 16}$
  - $\rho_{4}(i)=\qquad 7i\;\quad {mod 16}$

#### 抗碰撞性

- ***T*** 表中的每个字在每轮中恰好被使用一次
- 每步迭代只更新缓冲区中的一个字
- 因此, 缓冲区的每个字在每轮中被更新四次
- 每轮都使用了位数不同的循环左移

## 5.4 SHA-1 算法

### **⭐**概述

> 安全杂凑算法 1(Secure Hash Algorithm 1, SHA-1)由美国NIST设计, 于1993年作为联邦信息处理标准公布。
>
> SHA是基于MD4的算法, 其结构与MD4非常类似。

| **结构** | 迭代型 |
|-|-|
| **分组长度** | 512 比特 |
| **输入** | $\lt2^{64}$ 比特的任意长 |
| **输出** | 160 比特 |

- 框图：与MD5一样，但杂凑值与链接变量的长度为 160 bit

![](https://feishu.cn/file/EntzbYzDUoaff7xGfSlcW0VznId)

### **⭐**处理过程

#### 消息填充

与MD5完全相同

#### 附加消息长度

与MD5步骤类似

区别：以 **big-endian（高字节低地址）** 方式表示填充前消息的长度。

#### 缓冲区初始化

使用 160 比特长的缓冲区存储中间结果和最终杂凑值。

| 字寄存器 | 实际取值 |
|-|-|
| A | 67452301 |
| B | EFCDAB89 |
| C | 98BADCFE |
| D | 10325476 |
| E | C3D2E1F0 |

#### 以分组为单位处理消息

- 分组$m_{q}(q=0,...,L-1)$经压缩函数处理。

#### 输出

消息摘要 $H(m)=$ 第 $L$ 个（最后一个） 160 比特的输出

### 分组处理过程

![压缩函数结构图](https://feishu.cn/file/C3w9bO2sXoOUJ1xJRNccBahknrc)

![一步迭代结构图](https://feishu.cn/file/TYRebnCTyoJnXQxLKY4cnSdSnzf)

#### 过程总结

- 初值 $IV$，第 $q$ 个消息分组仅最后一轮处理的输出 $ABCDE_{q}$，分组数 $L$，最终摘要值 $MD$
- $CV_{0}=IV,\quad CV_{q+1}=SUM_{32}(CV_{q},ABCDE_{q}),\quad MD=CV_{L}$
- 步进迭代过程： $\color{red}{}(A,B,C,D,E)\leftarrow(E+f_{t}(B,C,D)+CLS_{5}(A)+W_{t}+K_{t},\;A,\;CLS_{30}(B),\;C,\;D)$

  - $t$：迭代的步数$\quad(0\le{t}\le79)$
  - $f_{t}(B,C,D)$：第 $t$步迭代时使用的基本逻辑函数
  - $CLS_{S}$：左循环移 $S$ 位
  - $W_{t}$：当前分组导出的 32 比特字
  - $K_{t}$：加法常量
  - $+$：模 $2^{32}$ 加法

#### 基本逻辑函数$f_t$

3 个字→1 个字

| **迭代步数 $t$** | **函数** | **定义** |
|-|-|-|
| $\;\;0\le{t}\le19$  | $f_{1}(B,C,D)$ | $(B\land C)\lor(\overline{B}\land D)$ |
| $20\le{t}\le39$ | $f_{2}(B,C,D)$ | $(B\oplus C\oplus{}D)$ |
| $40\le{t}\le59$ | $f_{3}(B,C,D)$ | $(B\land C)\lor(B\land D)\lor(C\land{}D)$ |
| $60\le{t}\le79$ | $f_{4}(B,C,D)$ | $(B\oplus C\oplus{}D)$ |

#### 加法常量 $K_{t}$

| **迭代步数 $t$** | 常量 $K_{t}$ （十六进制） | 常量 $K_{t}$ （十进制） |
|-|-|-|
| $\;\;0\le{t}\le19$  | $5A827999$ | $\lfloor2\times2^{30}\rfloor$ |
| $20\le{t}\le39$ | $6ED9EBA1$ | $\lfloor3\times2^{30}\rfloor$ |
| $40\le{t}\le59$ | $8F1BBCDC$ | $\lfloor5\times2^{30}\rfloor$ |
| $60\le{t}\le79$ | $CA62C1D6$ | $\lfloor10\times2^{30}\rfloor$ |

#### $W_{t}$ 导出处理

![](https://feishu.cn/file/H2YibuvbnoqEyHxGyHvcjm1OnPb)

### SHA-1与MD5的比较

- 抗穷搜索攻击的强度：由于SHA和MD5的消息摘要长度分别为160和128, SHA抗击穷搜索攻击的强度高于MD5抗击穷搜索攻击的强度。
- 抗击密码分析攻击的强度：由于SHA的设计准则未被公开, 所以它抗击密码分析攻击的强度较难判断, 似乎高于MD5的强度。
- 速度：SHA迭代80步, 缓冲区160bit,MD5迭代64步, 缓冲区128bit, 因此在相同硬件上实现时, SHA的速度要比MD5的速度慢。
- 简洁与紧致性：两个算法描述起来都较为简单, 实现起来也较为简单, 都不需要大的程序和代换表。
- 数据存储方式：MD5使用little-endian方式, SHA使用big-endian方式。看不出哪个更具优势。

## 5.5 SHA-512算法

### 概述

- 输入：长度小于$2^{128}$的消息
- 分组：1024bit
- 输出：512bit的消息摘要

![](https://feishu.cn/file/CmJzbXnp6onE8lxF9BpcCXDEnqf)

### 过程

#### 附加填充位

填充要求：填充消息使其长度满足$K\ mod\ 1024=896$, 即使以满足长度要求, 仍然需要进行填充。

填充长度：填充位在1\~1024之间。

填充内容：填充由1后面跟若干0**。**

#### 附加长度

在消息后附加一个**128bit**的块, 将其视为**128**位的无符号整数, 包含填充前消息的长度。

#### 初始化Hash缓冲区

![](https://feishu.cn/file/KMWLbqDxvo8VV1xybwUctSk4nGh)

#### 以1024bit的分组为单位处理

核心：具有80轮运算的模块$F$

![](https://feishu.cn/file/YxXXb4zs6oSwl5xFL0ocSojEnKc)

![](https://feishu.cn/file/I144bJJGRohPOkxDqJBcIiJkn9g)

#### 输出

所有的***N***个**1024**位分组都处理完以后, 从第***N***阶段输出的是**512**位的消息摘要。

### 分组处理过程

![](https://feishu.cn/file/AdrBbeL6zousPzxUuoychww7noc)

![](https://feishu.cn/file/IeZtbFooDoBuWPxQdB2cZf6Inkd)

![](https://feishu.cn/file/CnNbbqz9UoJCXXxmQq1c3WXOnhc)

## 5.6 Hash函数的分析方法

### 安全性分析

> 评价Hash函数的一个最好方法是看攻击者找到一对碰撞消息所花的代价有多大。
>
> 假设攻击者知道Hash算法, 攻击者的主要目标是找到一对或更多对的碰撞消息。

### **⭐⭐**生日攻击

#### 第一类生日攻击（生日悖论I——抗弱碰撞性）

在$k$个人中至少有一个人的生日与你相同的概率大于$0.5$时，$k$至少多大?

![](https://feishu.cn/file/Wyxnb4x7bogT13xE9Kmc5QDqngc)

![](https://feishu.cn/file/Y4hPbXRgWoMKFexItQMczRLMnbg)

#### 第二类生日攻击（生日悖论II——抗强碰撞性）

在$k$个人中至少有两个人相同的概率大于$0.5$时，$k$至少多大?

![](https://feishu.cn/file/L1VSbyKKAoCmHYxA91AcBrFDnOg)

![](https://feishu.cn/file/So2Ab1ArdoKG5NxULIkcob13nYb)

#### 推

![](https://feishu.cn/file/Q6QJbbSPIoeuwDxOAlTcmDQanPe)

#### 比较

第II类生日攻击需要的输入远远小于第I类生日攻击的输入, 所以第II类生日攻击问题要比第I类生日攻击问题容易。

抗强碰撞性比抗弱碰撞性要求更高。

### 其他攻击方法

![](https://feishu.cn/file/XkiKbmWK5ovZYLxsRSgcQbSvnIc)

# 第六章 公钥密码

## 6.1 公钥密码概述

### 对称密码的问题与公钥密码的提出

#### 对称密码体制存在的问题

![](https://feishu.cn/file/VfAGbO8m3oiLsKx8aLWcodN7njc)

- 能力捆绑：加解密能力的捆绑
- 安全信道：密钥的更换、传递和交换需要安全信道
- 密钥管理困难：产生、分发、存储。

  > 如在$n$个用户相互通信的系统中, 每个用户需要维护$n-1$个密钥。系统总共有$n(n－1)/2$个密钥,$n = 1000$时, 约需**50**万个密钥。
- 身份认证和不可否认性：不能实现

#### **⭐**公钥（非对称）密码体制的提出

![](https://feishu.cn/file/SVrybd9AjopX4cxidzhcK8bZndf)

- 数学函数：基本工具不再是替换和置换
- 公钥→私钥：是计算上困难的。
- 加、解密分离：公、私双钥各司其职，任一用来加密，另一用于解密
- 密钥易分发、管理：加密密钥可以公开。即任何人都可以用这个公开的密钥进行加密，而相应的解密密钥是保密的。
- 实现不相识通信对象间的保密、认证需求
- 可实现数字签名

> “关于公钥密码的几种误解：
>
> 1. 从密码分析的角度看，公钥密码要比传统密码更安全？——事实上，任何加密算法的安全性大批依赖于密钥的长度和破译密文需要的计算量。从抗密码分析的角度看，原则上不能说传统密码优于公钥密码，也不能说公钥密码优于传统密码
> 2. 公钥密码是一种通用方法，传统密码已经过时？——由于公钥密码需要的计算量大，抛弃传统密码几乎不可能。‘公钥密码学仅限用在密钥管理和签名这类应用中’
> 3. 传统密码与密钥分发中心的会话是一件非常麻烦的事情，与之相比，公钥密码实现密钥分发则非常简单？——事实上，使用公钥密码也需要某种形式的协议，该协议通常包含一个中心代理，而且它包含的处理过程并不比传统密码的过程简单、也并不比之有效。”

### 公钥密码的组成

- 明文空间***M***：加密算法的输入或解密算法的输出
- 公、私钥对***PK***、***SK***：分别用于加、解密

  - 每一用户拥有一对密钥, 分别用来加密和解密消息
  - 其中一个密钥 (公钥) 存于公开的寄存器或其他可访问的文件中; 另一个密钥 (私钥) 秘密保存
- 加密算法***E***：使用密钥, 对明文加密, 输出密文
- 解密算法***D***：使用密钥, 对密文解密, 还原明文
- 密文空间***C***：解密算法的输出, 依赖于解密算法和密钥

### 公钥密码两个模型

重点记住使用的密钥：

- 加密通信——接收者的公钥加密，私钥解密
- 认证——发送者的私钥加密（签名），公钥解密（验证）

  > 只有用户自己能够用私钥加密，实现了数字签名；

![](https://feishu.cn/file/J9IobY7VboyddkxLVNzcYTzQn0f)
加密通信模型

![](https://feishu.cn/file/NNbib6xLRoW6rpxMiVnc9HwGn8f)
认证模型

### 公钥密码基本要求

#### 基本要求

- 解密唯一性：$\forall m\in M,\color{blue}D_{SK{B}}(E_{PK_{B}}(m))=m$
- 加、解密计算有效性：存在（低次）多项式时间算法实现加/解密
- 安全性：敌手由**密文**和**公钥**在恢复明文或私钥在计算上不可行
- 可行性：易构造密钥对，比如能使用某种概率多项式时间算法来实现。
- 可交换性：$\forall m\in M,\color{blue}D_{SK_{B}}(E_{PK_{B}}(m))=E_{PK_{B}}(D_{SK_{B}}(m))=m$

  > 不是必备的，用于数字签名。
  >
  > 满足可交换性的算法如：RSA、Rabin、椭圆曲线、Diffe-Hellman、DSS
- 本质：是找到一个单向陷门函数

#### 单向陷门函数

在**单向函数**的基础上增加陷门，已知陷门 → 逆计算输入

单项陷门函数是满足下列条件的可逆函数$f_{k}$：

1. 已知$k,s$，计算$y=f_{k}(x)$是容易的
2. 未知 $k$，对于任意的 $y$，计算$x$使得$y=f_{k}(x)$是困难的——单向函数
3. 已知 $k$，对于任意的 $y$，计算$x$使得$y=f_{k}(x)$是容易的——陷门性

寻找合适的单向陷门函数是构造公钥密码算法的**关键**。

#### 常见的单向函数\*

1. 大整数分解问题（FP）：如 RSA

   ![](https://feishu.cn/file/O4nVbs5cHoyFppxjTaZcCaqZnAe)
2. 离散对数问题（DLP）：如 ElGamal

   ![](https://feishu.cn/file/C5q6blxLTohEgGxr54IcchgBnkh)
3. 椭圆曲线离散对数问题（ECDLP）：如 ECC

   ![](https://feishu.cn/file/HXNgba9Khofct0xNJUJcWjAHnUh)
4. 多项式求根问题
5. Diffie-Hellman问题（DHP）——基于DLP衍生
6. 决策性Diffie-Hellman问题（DDHP）
7. 二次剩余问题（QRP）
8. 背包问题（KP）：如 Merkle-Hellman

> 难度：DLP>CDH>DDH？

## 6.2 RSA公钥密码

![](https://feishu.cn/file/PsW3bMCaCo7Wvhx2VCTcxsXpnTd)

### RSA算法描述

#### **⭐**密钥生成

1. 选取互异大素数$p,q$。
2. 计算$n=p\times{}q, \varphi (n)=（p-1)(q-1)$。

   > 其中$\varphi(n)$是$n$的欧拉函数值。
3. 随机选取整数$e\in\{1<e<\varphi(n)\;且\;\;gcd(e,\varphi (n))=1\}$。

   > - 条件$1<e<\varphi(n)$是因为模 $n$ 群中**元素的阶，**即解密时 $m^{ed}$ 的幂 $ed\le \varphi(n)$
   > - 条件$gcd(e,\varphi(n))=1$保证了$e$模$\varphi(n)$的**逆元一定存在**，即**一定能够计算出**$d$
4. 计算 $d$，满足$ed\equiv 1\mod \varphi (n)$。
5. **公钥**为$(e,n)$，**私钥**为$d$。

#### **⭐**加密与解密

对消息分组，使得每一分组对应的十进制数 $m\lt{}n$，然后依次对每个分组 $m$ 做一次加密，所有分组的密文构成的序列即是原始消息的加密结果。

> 当 $m\gt{}n$ 时，解密时模运算无法还原正确的明文

- 加密：$c\equiv m^e\mod n$
- 解密：$m\equiv c^d\mod n$

#### 解密过程证明

> copy了书上的，看懂即可

因为$de\equiv 1\mod \varphi (n)$，所以

$$\exist r\in Z,s.t.\ de=1+r\varphi(n)$$

于是有：

$$c^d\equiv m^{ed}\equiv m^{1+r\varphi(n)}\quad\mod n$$

分两种情况讨论：

1. 当$gcd(m,n)=1$时，由欧拉定理$m^{\varphi (n)}\equiv 1\quad\mod n$

于是有

$$m^{1+r\varphi(n)}\equiv m(m^{\varphi(n)})^r\equiv m(1)^r\equiv m\mod n$$

1. 当$gcd(m,n)\ne 1$时，因为$n=p\times q$且$p、q$都是素数，所以$gcd(m,n)$一定为$p$或$q$。

假设$gcd(m,n)=p$，则$p|m$，设$m=xp,1\le x<q$。（否则 $m\ge n$ 不满足条件 $m\lt n$）

由欧拉定理：

$$m^{\varphi (q)}\equiv 1\mod q$$

又因为$\varphi(q)=q-1$（$q$是素数），于是有：

$$m^{q-1}\equiv 1\mod q$$

两边同取$r(p-1)$次幂：

$$(m^{q-1})^{r(p-1)}\equiv 1^{r(p-1)}=1\mod q$$

由于 $\varphi (n)=（p-1)(q-1)$，有：

$$m^{r\varphi(n)}=1\mod q$$

于是存在整数$b$，使得：

$$m^{r\varphi(n)}=1+bq$$

两边同乘$m$，得到：

$m^{1+r\varphi(n)}=m+mbq$

又因为$m=xp$，所以：

$$m^{1+r\varphi(n)}=m+xpbq=m+xbn$$

对上式取模$n$得到：

$$m^{1+r\varphi(n)}=m\mod n$$

综上，对任意的$0\le m<n$，都有：

$$c^d\mod n=m^{ed}\mod n=m\mod n$$

### RSA需要用到的算法

#### 素数检测算法 —— 大素数生成问题

##### 分类

- 确定性算法: 如果该算法判定是素数时, 就一定是素数。目前有印度数学家Manindra于2000年提出的一个算法, 其计算复杂度为$O[(\log(2)n)(12)]$

  > 由于计算量太大, 因而直接使用确定性算法生成素数不太现实
- 概率算法: 可以很大的概率保证通过该算法的数是素数

常用的概率检测算法有**Rabin算法**和**Miller算法**

##### Rabin素性检测

![](https://feishu.cn/file/Xunmbb0NbodJ0zxH0myc5Aginsf)
![](https://feishu.cn/file/YlGpbc9HVopnj2xm3ijcP4J2n0b)

![](https://feishu.cn/file/FWNxbSGPro8yC4xhRQVcghkdnEd)
![](https://feishu.cn/file/F7oGbnmHwoo2LQxkXbtcKMP5nke)

> “在实际使用中, 首先通过检验待检测的随机数是否是小素数(如所有小于1000的素数)的倍数, 待检测通过后再执行Rabin检测算法。
>
> Rabin素数检测算法已经作为标准的检测算法列入IEEEP1363的附录和NIST的数字签名标准的附录作为密码学标准使用。
>
> 但是, 的确存在那样的数, 它能通过所有的Rabin检测, 但它却不是素数。(概率算法)
>
> 再对通过Rabin检测的数使用确定性检测方法进行判定。”

#### **⭐**快速模指数运算 —— 加解密幂运算问题

> 利用模运算的性质：
>
> $$[(a\mod n)×(b\mod n)]\mod n=(a×b)\mod n$$
>
> 减小中间运算结果

把次数$e$表示成二进制形式$e=e_{k-1}2^{k-1}+e_{k-2}2^{k-2}+...+e_12^1+e_0=\sum_{e_i\ne 0}2^i$

因此：

$$m^e=m^{\sum_{e_i\ne 0}2^i}=\prod_{e_i\ne 0}a^{(2^i)}$$

$$m^e\mod n=\prod_{e_i\ne 0}a^{(2^i)}\mod n=(\prod_{e_i\ne 0}[a^{(2^i)}\mod n])\mod n$$

**算法思路**：在$i=k-1$时进入循环，此时$e_i=1$，则$c\equiv 1×m\mod n$。

然后每次进入循环后先平方，如果$e_i=1$则乘以$m$，否则不乘。

```Plain Text
（伪代码）
c = 1
for i = k - 1 downto 0
    do  c = c * c mod n
    if  ei == 1
        then c = c * m mod n
return f
```

#### **⭐**快速解密算法（利用CRT，即中国剩余定理）

可以把解密式子$m\equiv c^d\mod n$拆分成方程组

$$\begin{cases}m\equiv c^d\mod p\\m\equiv c^d\mod q\end{cases}$$

又由于循环群阶的特性，右侧可化为 $\begin{cases}x_1=c^{d}\equiv{c^{\color{red}d\ mod(p-1)}}\mod \color{red}{p}\\x_2=c^{d}\equiv{c^{\color{red}d\ mod(q-1)}}\mod \color{red}{q}\end{cases}$

按CRT求解此同余式：

$$M=pq=n$$

$$M_1=q,\ M_1^{-1}=q^{-1}\mod p$$

$$M_2=p,\ M_2^{-1}=p^{-1}\mod q$$

$$\color{blue}m= M_1M_1^{-1}x_1+M_2M_2^{-1}x_2\mod n$$

> 考虑到$c^d$运算也会复杂，此处补充$c^d$简化过程：
>
> $$c_1=c\mod p,\ c_2=c\mod q$$
>
> $$d_1=d\mod (p-1),\ d_2=d\mod (q-1)$$
>
> $$m_1=m\mod p,\ m_2=m\mod q$$
>
> 利用$c_1,c_2,d_1,d_2$求得：
>
> $$m_1=c_1^{d_1}\mod p,\ m_2=c_2^{d_2}\mod q$$
>
> 则同余式组就可以写成：
>
> $$\begin{cases}m\color{grey}(=c^d=c_1^{d_1})\color{black}= m_1\mod p\\m\color{grey}(=c^d=c_2^{d_2})\color{black}= m_2\mod q\end{cases}$$

### RSA的安全性

RSA的安全性是基于大整数分解问题的困难性假设

![](https://feishu.cn/file/Jw8cbzPwEoSYIdxRQHcc98Pyn5c)

![](https://feishu.cn/file/JsCXbvRHzotFkBxb44fchoZSnLf)

为保证算法的安全性, 还对$p$和$q$提出以下要求:

- $p$和$q$不能太接近。
- $p$和$q$的长度应仅相差几位。
- $p－1$和$q－1$都应有大素因子。
- $gcd(p－1, q－1)$应该很小。

### **⭐**对RSA的攻击

#### 共模攻击

- 使用 RSA 时，给每一用户相同的模数 $n$
- 若两用户明文 $m$ 相同，公钥 $e_{1},e_{2}$ 互素
- 敌手可根据截获的密文恢复出明文：

  1. 由互素，使用拓展欧几里得算法计算出 $re_{1}+se_{2}=1$ 的系数 $r,s$
  2. 由 $c\equiv{m^{e}}$ 恢复出明文$c_{1}^{r}c_{2}^{s}\equiv{m^{re_{1}+se_{2}}}\equiv{m}\quad{mod n}$

#### 低指数攻击

- 使用 RSA 时，给每一用户的加密指数 $e$ 都很小
- 若用户明文相同，模数 $n_{i}$ 两两互素，可由中国剩余定理直接求出明文如下：

  - $\begin{cases}c_{1}\equiv{m^{3}\quad{mod\ n_{1}}}\\c_{2}\equiv{m^{3}\quad{mod\ n_{2}}}\\c_{3}\equiv{m^{3}\quad{mod\ n_{3}}}\end{cases}\longrightarrow{m^{3}\quad{mod\ n_{1}n_{2}n_{3}}}$
  - 对 $m^{3}$ 开根即可

#### [选择密文攻击](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-VjTSdxeadoQCpLx4NvUcbBgbnrb)

> 具有同态性质的加密算法都不能抵御选择密文攻击

- 敌手截获密文 $c_{1}\equiv{m_{1}^{e}}\quad{mod\ n}$，此时 $m_{1}$ 未知
- 加密已知明文 $m$，构造（选择）密文 $c_{2}=c_{1}\cdot{m^{e}}\equiv{(m_{1}m)^{e}}\quad{mod\ n}$，得知明文 $m_{2}=m_{1}m$
- $m_{1}=m_{2}/m\quad{mod n}$

## 6.2.5 Rabin公钥密码体制（RSA的特例）（PPT中并未涉及）

### 算法描述

#### 密钥生成

选取两个大素数$p$和$q$，满足$p\equiv q\equiv 3\mod 4$，计算$n=pq$，则**公钥**为$\color{blue}n$，**私钥**为$\color{blue}(p,q)$。

> 满足$p\equiv q\equiv 3\mod 4$才能得出**二次剩余**

#### 加密

对于明文$m(0\le m ,n)$，计算密文：

$$c\equiv m^2\mod n$$

#### 解密

1. 利用CRT求解同余方程组，计算：$\begin{cases}M_1\equiv c^{\frac{p+1}{4}}\mod p,\\M_2\equiv p-c^{\frac{p+1}{4}}\mod p,\\M_3\equiv c^{\frac{q+1}{4}}\mod q,\\M_4\equiv q-c^{\frac{q+1}{4}}\mod q\end{cases}$
2. 然后选择整数$a=q(q^{-1}\mod p)$和$b=p(p^{-1}\mod q)$，四个可能的解为：$\begin{cases}m_1\equiv (aM_1+bM_3)\mod n,\\m_2\equiv (aM_1+bM_4)\mod n,\\m_3\equiv (aM_2+bM_3)\mod n,\\m_4\equiv (aM_2+bM_4)\mod n\end{cases}$其中必有一个与$m$相同。若$m$是文字则可以直接识别；若$m$为随机数据流，可以在消息前加入某些信息来识别。

   > （一个$p$相关的$M$和一个$q$相关的$M$的组合）

## 6.3 Diffie-Hellman密钥交换

### 概述

- 一种在**不安全信道**下实现安全密钥交换的方法
- 基于有限域上离散对数问题的难解性

### 离散对数基础

详见[【附录2】离散对数基础](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-D8OFdYQfYommYhxBveAcazQpnUg)

### D-H密钥交换过程

![](https://feishu.cn/file/FMaYbP6Bgo9nTYxcta6clUk4nmf)

1. 协商：用户$A$与用户$B$协商一个素数$\color{red}p$以及该素数的一个本原元（原根）$\color{red}g$
2.  计算中间值并发送：

   1. 用户$A$：随机选择$x$满足$2\le x\le p-2$，计算$Y_A=g^x\mod p$并发给$B$
   2. 用户$B$：随机选择$y$满足$2\le y\le p-2$，计算$Y_B=g^y\mod p$并发给$A$
3. 计算密钥：

   1. 用户$A$：计算$K={Y_B}^x=g^{xy}\mod p$
   2. 用户$B$：计算$K={Y_A}^y=g^{xy}\mod p$

> 例子：
>
> ![](https://feishu.cn/file/JgGXbeqNtocqV4xM8Xxcmi5Ln3L)

### 安全问题

#### 安全性分析

- 敌手已知：公开的大素数 $p$，其本原元 $g$，计算的随机数 $Y_{A},Y_{B}$
- 想获得公共密钥 $K$，必须反向计算随机数 $x$ 或 $y$，这是离散对数问题

#### 中间人攻击

![](https://feishu.cn/file/Nggjb5XwMo3fUZx7PZccP7g0nHb)

## 6.4 ElGamal公钥密码

### **⭐**算法描述

基于离散对数问题

#### **⭐**密钥生成

1. 参数：大素数$p$，且要求$p-1$有大素数因子，$g\in Z_p^*$是其一生成元。
2. 私钥：随机数$x$，$1\le x\le p-2$
3. 公钥：$y\equiv g^x\mod p$

明文空间为$Z_p^*$，密文空间为$Z_p^* ×Z_p^*$。

#### **⭐**加密

对于明文$m\in Z_p^*$，随机选取整数$k$，$1\le k\le p-2$，计算：

$$c_1\equiv g^k\mod p$$

$$c_2\equiv m\cdot{}y^k\mod p$$

 密文$c=(c_1,c_2)$。

#### **⭐**解密

$$m\equiv {c_2}{(c_1^{\ x})}^{-1}\mod p$$

> $$\frac{c_2}{c_1^x}\equiv \frac{my^k}{g^{xk}}\equiv \frac{mg^{xk}}{g^{xk}}\equiv m\mod p$$

### 特点

- 随机数 $k$ 抵御重复攻击（泄露的明文）
- 相比明文，密文拓展了一倍
- 参数 $p,g$ 通用

### 安全性

- 满足乘同态，不能抵御选择密文攻击。
- $p-1$ 需要有大素因子
- 大素数 $p$ 应为安全素数 $p=2q+1$， $q$ 为素数

## 6.5 椭圆曲线公钥密码

### \*速通重点

#### **⭐**理解

- 椭圆曲线公钥密码体制对应 ElGamal
- 椭圆曲线密钥交换协议对应 DH密钥交换协议

> 加解密公式都是相对应的

运算的对应关系：

普通乘法——椭圆曲线上的加法

普通指数运算——椭圆曲线上标量乘法（倍点运算）

#### **⭐**公式

![](https://feishu.cn/file/CCeWb48Q1oki2GxeGn5cpWqun1e)
![](https://feishu.cn/file/PSVDbZuDJogG6UxGQVZcHNfxn2d)

![](https://feishu.cn/file/G1Jdbgbbcorr6NxT7E4co4Qznre)
![](https://feishu.cn/file/I8aZbqMs7orkDfx51gZcOAuInsb)

### 背景概述

- ECC达到与RSA、ElGamal同样安全程度所需的密钥位数少很多
- **大整数分解问题（RSA）**与**有限域上的离散对数问题（ElGamal）**的最好解法是**亚指数时间**的；而ECC基于**椭圆曲线离散对数问题**，一般只有**指数时间**解法。
- 可以实现**加密**、**数字签名**、**密钥协商**。

### 椭圆曲线定义与运算规则

详见[【附录3】椭圆曲线](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-UCD1dXu7jo6yMDxiPPFc6TZ2nBe)

### 椭圆曲线上的 ElGamal 密码体制

#### **⭐**密钥生成

- 参数：大素数 $p$，在椭圆曲线$E_p(a,b)$上选取一个阶为 $n$（大素数）的生成元$P$。
- 私钥：随机选取整数$x$，$1\le x\le n-1$
- 公钥：$Q=xP$

#### **⭐**加密

加密$P_m$，随机选取一个整数$k$，$1\le k\le n-1$，计算：

$$c_1=kP$$

$$c_2=P_m+kQ$$

密文$c=(C_1,C_2)$

#### **⭐**解密

$$\begin{aligned}P_m&=C_2-xC_1\\&\color{grey}=P_m+kQ-xkP\\&\color{grey}=P_m+kxP-xkP&=P_m\end{aligned}$$

### 特点

- 优点：密钥短、处理快
- 缺点：加解密速度慢、实现复杂

### 椭圆曲线密钥交换协议

- 参数：大素数 $p$，在椭圆曲线$E_p(a,b)$上选取一个阶为 $n$（大素数）的基点$G$。
- 交换公钥：

  - $A$ 选择 $d_{A}\lt{n}$，计算公钥 $P_{A}=d_{A}G$ 并公开
  - $B$ 选择 $d_{B}\lt{n}$，计算公钥 $P_{B}=d_{B}G$ 并公开
- 共享私钥：$d_{A}d_{B}G$

> 与D-H密钥交换相对应。
>
> D-H基于**有限域上离散对数问题**，ECDH基于**有限域上椭圆曲线上离散对数问题**。

## 6.6 总结补充

### 对称密码 VS 公钥密码

- 公钥密码一定更安全？

  - 依赖于密钥长度
- 对称密码过时了？

  - 公钥密码计算慢，不适合大规模数据加密（通信）
  - 两者将长期存在

|  | 优点 | 缺点 |
|-|-|-|
| 对称密码 | 密钥长度短、计算量小、加解密效率高 | 加解密能力绑定、密钥管理困难、需要安全信道、不能实现数字签名、不满足不相识者的通信 |
| 非对称密码 | 解决对称密码的缺点 | 失去对称密码的优点 |

### 数字信封

![](https://feishu.cn/file/UGCEbvpgkoEK0WxF8ElcMAeJn5g)

![](https://feishu.cn/file/YK8ybrBsboBXTkxdyW3c2Scgnhd)

# 第七章 数字签名

## 7.1 概念

### **基本要求**

- 能与所签文件绑定
- 签名者不能否认自己的签名
- 签名不能被伪造
- 容易被自动验证

### **数字签名特性**

- 不可伪造性：除了签名者外**,** 任何人都不能伪造签名者的合法签名**。**
- 认证性：接收者相信这份签名来自签名者**。**
- 不可重复使用性：一个消息的签名不能用于其他消息**。**
- 不可修改性：一个消息在签名后不能被修改**。**
- 不可否认性：签名者事后不能否认自己的签名**。**

### **⭐**数字签名组成

签名算法+验证算法

![](https://feishu.cn/file/Fh9CbFDXRo19dbxJr5ZcPAlSnmg)

### 分类

![](https://feishu.cn/file/G42ebvEQeojmFQxIiIwcZBMKnIe)

> Rabin可恢复

## **⭐**7.2 RSA数字签名

### 签名方案

#### 参数与密钥生成

（同RSA公钥密码体制）

- 选取保密大素数$p,q$，计算$n=pq,\phi(n)=(p-1)(q-1)$
- 随机选取整数$e,1<e<\phi(n)$满足$gcd(\phi(n),e)=1$；计算$d$满足$de\equiv 1\mod \phi(n)$
- 公钥为$\color{red}(e,n)$，私钥为$\color{red}d$

#### 签名

私钥签名

$$\color{red}s=m^d\mod n$$

#### 验证

公钥验证

$$\color{red}m=s^e\mod n$$

### 缺陷与解决方案

~~省流~~：

$$m_1^dm_2^d=(m_1m_2)^d\mod n$$

$$h(m_1)^dh(m_2)^d\mod n\ne h(m_1m_2)^d\mod n$$

![](https://feishu.cn/file/UFZObRid4otQz6xqQq3cTyBpnLd)

![](https://feishu.cn/file/Bmieb0gAdo6R9nxyjTBcf3zUnAg)

## **⭐**7.3 ElGamal数字签名

### 签名方案

#### 参数与密钥生成

- 选取大素数$p,g\in Z_p^*$是一个本原元，$p,g$公开
- 随机选取整数$x,1\le x\le p-2$，计算$y\equiv g^x\mod p$
- 公钥为$y$，私钥为$x$

#### 签名

对于**消息$m$**，随机选取整数$k\in [1,p-2],gcd(k,p-1)=1$

计算：

$$r\equiv g^k\mod p,s\equiv [h(m)-xr]k^{-1}\mod \color{red}(p-1)$$

> 注意：两个式子的模不同，$s$作为指数，最大是$p-1$（本原元$g$的阶是$p-1$）

则签名为$\color{red}(r,s)$，其中$h$为Hash函数。

#### 验证

对于**消息签名对**$(m,(r,s))$，如果

$$y^rr^s=g^{h(m)}\mod p$$

则$(r,s)$是$m$的有效签名

> 证明：
>
> $$s=(h(m)-xr)k^{-1}\mod (p-1)$$
>
> $$xr+ks=h(m)\mod (p-1)$$
>
> $$y^rr^s=g^{xr}g^{ks}=g^{xr+ks}=g^{h(m)}\mod p$$

### 随机化数字签名

![](https://feishu.cn/file/VqgCbV1qsotxCHxjoe2cuc48nwe)

![](https://feishu.cn/file/ECpob2vSuoNHs1xqYsjcuGMpn7Y)

## **⭐**7.4 Schnorr数字签名

### 签名方案

#### 参数与密钥生成

![](https://feishu.cn/file/IFH7b4VCnoR0OrxVemrc4zLentf)

> 说明：$g$不是生成元，阶为$q$。
>
> 可以先找生成元$h\in _RZ_p^*,ord(h)=p-1$
>
> 计算$g\equiv h^{\frac{p-1}{q}}\mod p$，则$ord(g)=q$

#### 签名

选取随机数$k,1<k<q$

计算：

$$r=g^k\mod p,\\e=h(r,m),\\s=xe+k\color{red}\mod q$$

对消息$m$的签名为$Sig(m,k)=(e,s)$

#### 验证

计算

$$r'\equiv g^sy^{-e}\mod p$$

验证$h(r',m)=e$

> $$r'\equiv g^sy^{-e}=g^{xe+k}g^{-xe}=g^k=r\mod p$$

## **⭐**7.5 数字签名标准DSA

![](https://feishu.cn/file/RmqObFjCkoQ3Ymx8HkgcFeSjn9c)

### 签名方案

#### 参数与密钥生成

![](https://feishu.cn/file/UfjrbuvJkoP400xhUiHcnhcunqu)

#### 签名

选取随机数$k,0<k<q$

计算

$$r\equiv (g^k\mod p)\mod q$$

$$s\equiv k^{-1}[h(m)+xr]\mod q$$

则$m$的签名为$(r,s)$，$h$为Hash函数，DSS规定Hash函数为**SHA-1**

#### 验证

对于消息签名对$(m,(r,s))$

计算

$$w=s^{-1}\mod q,$$

$$u_1=h(m)w\mod q,$$

$$u_2=rw\mod q$$

$$v=(g^{u_1}y^{u_2}\mod p)\mod q$$

验证$v=r$，等式成立则$(r,s)$是$m$的有效签名

> ![](https://feishu.cn/file/FvXMbfFtzouEmzxmfcacktXZnXg)

### 框图

![](https://feishu.cn/file/RRiBbeRYkoUqhRxclFrcHofDnlc)

### 安全性

![](https://feishu.cn/file/EbEZbFlcPozNzRxaB3KcEZp1n5b)

## **⭐**7.6 椭圆曲线数字签名体制ECDSA

### 签名方案

#### 参数与密钥生成

1. $E$为有限域$F_q$上的椭圆曲线群，$P\in E(F_q)$，$P$的阶为大素数$n$。
2. 选取随机整数$d_a\in Z_n^*(d\in[1,n-1])$，计算$Q_a=d_aP$
3. 私钥为$\color{red}d_a$，公钥为$\color{red}Q_a$

#### 签名

1. 随机选取整数$k,k\in Z_n^*$
2. 计算$R=kP=(x,y)$，$c=x\mod n$（若$c=0$则重新选取$k$）
3. 计算$s=k^{-1}(h(m)+d_ac)\mod n$（若$s=O$则重新选取$k$）

   > $h$是Hash函数，SHA-2或SHA-3。
4. 消息$m$的签名为$(m,c,s)$

#### 验证

1. 计算$k_1=h(m)s^{-1}\mod  n,k_2=cs^{-1}\mod n$
2. 计算$R'=k_1P+k_2Q_a=(x_R,y_R)$
3. 若$c=x_R\mod n$，则签名有效

> ![](https://feishu.cn/file/PpTZbxU1boO8tzxhiagcFKWanQc)

## 7.7 其他数字签名

### **⭐⭐**基于离散对数问题的数字签名

#### 离散对数签名方案

ElGamal、DSS、Schnorr都是基于离散对数困难问题的签名方案。

密钥生成、签名方式都类似。

> ECDSA是基于椭圆曲线上离散对数问题，密钥生成、签名验证过程也都相似，只是把运算转移成了有限域上椭圆曲线上的运算。

##### 参数与密钥生成

![](https://feishu.cn/file/V9SFbGMeuo1B6cxyPe4cRMaYnJh)

##### 签名与验证

![](https://feishu.cn/file/DzHhbJc3fouGhHxhYQ4cx1iPnZc)

##### **⭐**参数选取

![](https://feishu.cn/file/FO9YbgjMfoQ1dixtLt5cDQVanHb)

![](https://feishu.cn/file/TuEtb05a8oyc9SxCb8hcl88cngh)

#### **⭐**Nyberg-Rueppel签名方案

注意：具有消息恢复功能

##### 参数与密钥生成

![](https://feishu.cn/file/XRp9bXnBGoXqN8xUxaOc3OLwnHf)

##### 签名

![](https://feishu.cn/file/HcAgbR11xoUODQxwT3HcKQIDn7g)

##### 验证

![](https://feishu.cn/file/QzthbsojAod4YHxJxP9ciQHDnsd)

### 基于大整数分解问题的数字签名

#### **⭐**Feige-Fiat-Shamir签名方案

##### 参数与密钥生成

![](https://feishu.cn/file/Wb2ybIOEwoB4g6xg2hhcq5eFnoa)

##### 签名

![](https://feishu.cn/file/M9PYbSpIxoIJaxxx6s1cJQsUnCh)

##### 验证

![](https://feishu.cn/file/CtaUboNFxocGG7xVqYwc3cmznlg)

#### **⭐Guillou-Quisquater**签名方案

##### 参数与密钥生成

![](https://feishu.cn/file/SJdbb0MftooP1LxtSOMcGqDen7f)

##### 签名

![](https://feishu.cn/file/LkFcbbMsnozm6Rx4WDZcSJJsnvc)

##### 验证

![](https://feishu.cn/file/N5ovb6XyPo9EnCxpMQJcQSgcnmN)

### \*盲签名、群签名、代理签名

略

# 第八章 密钥管理与协议

## 8.1 密钥管理

### **⭐**密钥分类

- 会话密钥：终端通信时使用的临时加密密钥
- 主密钥：加密会话密钥的密钥
- 每个实体与密钥分发中心共享唯一主密钥。$N$个实体相互通信**,** 需要$\color{red}\frac{N(N-1)}{2}$个会话密钥**,** 但每个实体持有一个主密钥**,** 共$\color{red}N$个主密钥

![](https://feishu.cn/file/U4iTb0a8wofsX9xrvzzcJ5DonUb)

### 密钥分发

略

## 8.2 密码协议

### **⭐**改进的Diffie-Hellmen密钥交换协议

- 在原始 [Diffie-Hellmen 密钥交换协议](https://uestc.feishu.cn/wiki/OdriwttOri1ct4ku1OicnieOnSh#part-TnTPdNjHyoWKixxuyuzcLzJUn9X)基础上引入数字签名、可信中心 TA 和证书机制
- 防止中间人攻击

![](https://feishu.cn/file/ULwDbWxDWom9LYxxSZXctIaPnYd)

#### 协议过程

![](https://feishu.cn/file/WMhpbJAXwoOHYpxhk32c5XBgnqb)

![](https://feishu.cn/file/VJc7bGonjosWZyxZCl9cxabxnKf)

![](https://feishu.cn/file/WiH2bL98KoJTgexMp1qcA1abnfg)

### **⭐⭐**Shamir门限方案

![](https://feishu.cn/file/Mal7bofZPomfM7xQ7ccczfo4n2c)

#### 份额分配算法

![](https://feishu.cn/file/Y2TubMCZAoAJ3Mx3pOtcorS9nth)

#### 恢复算法

![](https://feishu.cn/file/CQTMb7794ofIDUxFpFmcY8fbnwf)

![](https://feishu.cn/file/JYyMbRLHcoAx6cxcpdhcvqKbnnb)

# 【附录1】有限域基础

（速通只需看有限域$GF(2^{n})$部分）

> 参考了《密码编码学与网络安全——原理与实践（第八版）》（《Cryptography and Network Security--Principles and Practices, Eighth Edition》）的第五章

## 引入

### 前置知识：《信安数学基础》

### 群、环、域等等满足的性质

<table><colgroup><col/><col/><col/><col/><col/><col/><col/><col/></colgroup><tbody><tr><td rowspan="7" vertical-align="middle"><b>域</b></td><td rowspan="6" vertical-align="middle"><b>整环</b></td><td rowspan="5" vertical-align="middle"><b>交换环</b></td><td rowspan="4" vertical-align="middle"><b>环</b></td><td rowspan="3" vertical-align="middle"><b>交换群</b></td><td rowspan="2" vertical-align="middle"><b>群</b></td><td vertical-align="middle"><b>性质</b></td><td vertical-align="middle"><b>备注</b></td></tr><tr><td vertical-align="middle">（A1）加法封闭性<br/>（A2）加法结合律<br/>（A3）加法单位元<br/>（A4）加法逆元</td><td vertical-align="middle">只看群部分的话。这里的“加法”就代表定义的某种“乘法”运算。</td></tr><tr><td rowspan="5" vertical-align="middle"></td><td vertical-align="middle">（A5）加法交换律</td><td vertical-align="middle"></td></tr><tr><td rowspan="4" vertical-align="middle"></td><td vertical-align="middle">（M1）乘法封闭性<br/>（M2）乘法结合律<br/>（M3）分配律</td><td vertical-align="middle"></td></tr><tr><td rowspan="3" vertical-align="middle"></td><td vertical-align="middle">（M4）乘法交换律</td><td vertical-align="middle">可以理解为一个加法交换群和一个乘法交换群在一个集合上联系起来。</td></tr><tr><td rowspan="2" vertical-align="middle"></td><td vertical-align="middle">（M5）乘法单位元<br/>（M6）无零因子</td><td vertical-align="middle"></td></tr><tr><td vertical-align="middle"></td><td vertical-align="middle">（M7）乘法逆元</td><td vertical-align="middle"></td></tr><tr><td colspan="8">（注：A编号代表加法相关，M编号代表乘法相关。这里只简要写出性质的名字，具体内容略过。）</td></tr></tbody></table>

### 域的类型

#### 有限域$GF(P^{n})$

阶为一个素数的幂$P^{n}$的有限域一般记为$GF(P^{n})$

#### 重要的两种特殊情形

##### $GF(P)$

与n>1时的有限域有不同的结构

##### $GF(2^{n})$

在密码学中有重要意义

## 有限域$GF(P)$

### 定义

1. 有限域$GF(P)$由$p$个元素构成。
2. 在该集合中定义了二元运算$+$、$×$。加减乘除运算都可以在集合内实现。除$0$外，集合内其他所有元素都有乘法逆元。（由扩展欧几里得算法保证正确性）

给定一个素数$p$，$GF(P)$被定义为整数$\{0,1,...,p-1\}$的集合$Z_{p}$，其运算为模$p$的算数运算。

## 多项式运算（重点看第三种）

### 三种类型

- 使用代数基本规则的普通多项式运算。
- 系数运算是模$p$运算的多项式运算，即系数在有限域$GF(P)$中。
- **【!】**系数在有限域$GF(P)$中，且多项式被定义为一个模一个$n$次多项式$m(x)$的多项式运算。

> AES高级加密标准中，用到的就是第三种多项式运算

### 普通多项式运算

#### 一些定义

一个$n$次多项式$(n\ge 0)$的表达形式为

$$f(x)=a_{n}x^{n}+a_{n-1}x^{n-1}+...+a_{1}x+a_{0}=\sum_{i=0}^{n}{a_{i}x^{i}}$$

其中，$a_{i}$是某个指定数集$S$中的元素。

- 系数集：$S$
- 定义在系数集$S$上的多项式：$f(x)$
- 首一多项式：$a_{n}=1$对应的$f(x)$
- 不定元：变元$x$（一般不给$x$赋特定值）

#### 运算

包含**加法、减法、乘法**。当$S$是域时还有**除法**。

这些运算是把变量$x$当成集合$S$中的一个元素来定义的。

$$f(x)=\sum_{i=0}^{n}{a_{i}x^{i}};\ g(x)=\sum_{i=0}^{m}{b_{i}x^{i}},n \ge m$$

加法：$f(x)+g(x)=\sum_{i=0}^{m}{(a_{i}+b_{i})x^{i}}+\sum_{i=m+1}^{n}{a_{i}x^{i}}$

乘法：$f(x)g(x)=\sum_{i=0}^{n+m}{c_{i}x^{i}},\ c_{k}=a_{0}b_{k}+a_{1}b_{k-1}+...+a_{k-1}b_{1}+a_{k}b_{0},\\ (when\ i>n,\ a_{i}=0;\ when\ i>m,\ b_{i}=0)$

### 系数在$Z_{p}$中的多项式运算

#### 一些定义

系数是域$F$中的元素的多项式，这种多项式被称为域$F$上的多项式。

如果把每个不同的多项式视为集合中的元素，那么这样的多项式集合是一个环，称为多项式环。

#### 运算

（因为是环）有除法，但是（因为不是域）不能整除，会得到一个商式$q(x)$和一个余式$r(x)$。

$$f(x)=q(x)g(x)+r(x)\\Degree\ f(x)=n ,\ Degree\ g(x)=m,\ Degree\ q(x)=n-m,\ 0\le Degree\ r(x)\le m-1$$

#### 最大公因式

##### 定义（类比最大公因数）

1. $c(x)$能同时整除$a(x)$和$b(x)$。
2. $a(x)$和$b(x)$的任何因式都是$c(x)$的因式。

等价定义：$gcd[a(x),b(x)]$是能同时整除$a(x)$和$b(x)$的多项式中次数最高的一个

##### 计算

类似欧几里得算法，略~~（懒得打全过程的公式了）~~

基本公式：$gcd[a(x),b(x)]=gcd[b(x),a(x)mod\ b(x)]$（默认$a(x)$的次数大于$b(x)$的次数）

## 有限域$GF(2^{n})$

思考：在一个具有$p^{n}$个元素的集合中，什么样的结构满足域的所有条件。

### 引入

所有加密算分都涉及整数集上的算术运算，为了方便使用，需要将这个整数集与给定的二进制位数能表达的信息一一对应而不出现浪费。即这个整数集的范围是$0$到$2^{n}-1$，对应一个$n$位的二进制字。

> 问题1：$2^{n}$(n>1)不是素数，集合$Z_{2^{n}}$就不是域，不能进行除法
>
> 问题2：假设只使用加法和乘法，不用除法。在乘法运算表中，各个非零元素在$Z_{2^{n}}$的出现次数是不同的。一个将整数集不均匀地映射到自身的加密算法很弱。（但在$GF(2^{n})$中是均匀映射的）

只用模算术不能构成域，因此需要利用多项式算术来构建需要的域。

### 【重点】多项式模运算

#### 概念引入

设集合$S$由域$Z_{p}$上次数小于等于$n-1$的所有多项式组成。每个多项式形式如下：

$$f(x)=a_{n-1}x^{n-1}+...+a_{1}x+a_{0}=\sum_{i=0}^{n-1}{a_{i}x^{i}}$$

其中，$a_{i}$在集合$\{0,1,...,p-1\}$（即域$Z_{p}$）上取值。

$S$中共有$p^{n}$个不同的多项式。

> 如果定义了合适的运算，那么这样的集合$S$就是一个有限域。

#### **定义**

有如下几条：

1. 该运算遵循代数基本规则中的**普通多项式运算规则**。
2. **系数**运算以$p$为模，即遵循**有限域$Z_{p}$上的运算规则**。
3. 如果乘法运算的结果是次数大于$n-1$的多项式，那么需要将其**除以**某个次数为$n$的**既约多项式$m(x)$**并**取余式**。对于多项式$f(x)$，这个余式可表示为$r(x)=f(x)mod\ m(x)$。

与简单模运算类似，多项式模运算中也有**剩余类集合**的概念。设$m(x)$为$n$次多项式，则模$m(x)$剩余类集合有$p^{n}$个元素，其中的每个元素都可以表示成一个$m$次多项式。

由此，以$n$次既约多项式$m(x)$为模的所有多项式组成的集合可以形成一个有限域。

> 既约多项式，即不可约多项式。
>
> 一个多项式$m(x)$为不可约多项式，当且仅当该多项式不能表示为次数小于$m(x)$的次数的两个多项式的乘积。

并且，所有具有相同阶的有限域都是同构的。

#### 求逆元

可以用扩展欧几里得算法求一个多项式的乘法逆元（过程略）

示例：（AES字节代替变换中用到）

![](https://feishu.cn/file/AaNUbaRpsoggq1xi3yycqaGnnyh)

![](https://feishu.cn/file/Ykoxbt1exoSklpx59mGcZHY1nuc)

#### 计算（$GF(2^{n})$）

有限域$GF(2^{n})$中的多项式

$$f(x)=a_{n-1}x^{n-1}+...+a_{1}x+a_{0}=\sum_{i=0}^{n-1}{a_{i}x^{i}}$$

可以由它的$n$个二进制系数$a_{i}$唯一地表示，因此，每个多项式都可以表示成一个$n$位的二进制数。

##### 加法->异或

多项式加法是将对应系数分别相加，而对于$Z_{2}$上的多项式，加法实际上就是异或运算。

所以，有限域$GF(2^{n})$中的两个多项式的加法等同于**按位异或运算**。

##### 乘法计算技巧

以AES用到的有限域为例，描述**计算方法推导全过程**：

1. 以$m(x)=x^{8}+x^{4}+x^{3}+x+1$为多项式的有限域$GF(2^{8})$中，显然有：

$x^{8}mod\ m(x)=[m(x)-x^{8}]=(x^{4}+x^{3}+x+1)$（式3.1）

1. 考虑有限域$GF(2^{8})$中的多项式

$$f(x)=(b_{7}x^{7}+b_{6}x^{6}+b_{5}x^{5}+b_{4}x^{4}+b_{3}x^{3}+b_{2}x^{2}+b_{1}x+b_{0})$$

将它乘以$x$（即$00000010$），可得

$x×f(x)=(b_{7}x^{8}+b_{6}x^{7}+b_{5}x^{6}+b_{4}x^{5}+b_{3}x^{4}+b_{2}x^{3}+b_{1}x^{2}+b_{0}x)mod\ m(x)$（式3.2）

1. 讨论两种情况$x×f(x)=(b_{6}x^{7}+b_{5}x^{6}+b_{4}x^{5}+b_{3}x^{4}+b_{2}x^{3}+b_{1}x^{2}+b_{0}x)+(x^{4}+x^{3}+x+1)$（式3.3）

   1. 如果$b_{7}=0$，那么结果已经是一个次数小于8的多项式，不需要再进一步计算约简。
   2. 如果$b_{7}=1$，那么可以通过下式进行模$m(x)$的约简：

   > 后面的$x^{4}+x^{3}+x+1$是从（式3.1）得来的

**位运算形式计算过程：**

一个数$b_{7}b_{6}b_{5}b_{4}b_{3}b_{2}b_{1}b_{0}$乘以$00000010$先左移一位，再根据条件按位异或$00011011$。

$x×f(x) =    \begin{cases}{}(b_{6}b_{5}b_{4}b_{3}b_{2}b_{1}b_{0}0), & b_{7}=0 \\ (b_{6}b_{5}b_{4}b_{3}b_{2}b_{1}b_{0}0), \oplus (00011011) & b_{7}=1    \end{cases}$（式3.4）

**乘$x$的更高次幂：**

通过重复（式3.4）实现

**乘法**

把其中一个数拆开成多个$x$的幂次相加，就可以转换成：先乘以$x$的幂次，再将需要的结果加起来（一个个按位异或）。

> 举个例子：
>
> $$01010101×00010011=01010101×(00010000\oplus 00000010\oplus 00000001)$$

##### AES中的多项式模运算

见正文[列混合变换](https://uestc.feishu.cn/docx/Gcv4dT8j5oTsL9x95GwcBHY6nmd#part-R0qRdo3mno6tQxxAk5UcldR7n0e)。

### 使用生成元定义\*

# 【附录2】离散对数基础

（其实就是《信息安全数学基础》第八章~~，当时偷懒了没写~~）

## 指数与原根

### 概念

设$m$是大于$1$的正整数，如果$(a,m)=1$，则使同余式：

$$a^d\equiv 1\mod m$$

成立的最小正整数$d$称为$\color{blue}a$对模$\color{blue}m$的**指数**（或**阶**），记为$\color{blue}ord_m(a)$。

如果$a$对模$m$的指数是$\underline{\phi(m)}$，则$a$称为模$\color{blue}m$的一个**原根**。

### 性质

1. 如果$a\equiv b\mod m$，则$ord_m(a)=ord_m(b)$
2. $a^d\equiv 1\mod m\Leftrightarrow ord_m(a)|d$
3. $ord_m(a)|\phi (m)$
4. $ord_m(a^{-1})=ord_m(a)$
5. 下列$ord_m(a)$个数：$1=a^0,a,...,a^{ord_m(a)-1}$模$m$两两不同余。特别的，当$a$是一个模$m$的原根时，这$\phi(m)$个数构成模$m$简化剩余系。

   > 是模$m$剩余类群中不同的元素，可以理解为群中$n$阶元素的各次幂生成的一个$n$阶循环群。
6. $a^d\equiv a^k\mod m$，则$d\equiv k\mod ord_m(a)$
7. 设$k$为非负整数，则$ord_m(a^k)=\frac{ord_m(a)}{gcd(ord_m(a),k)}$而且在模$m$的简化剩余系中，至少有$\phi(ord_m(a))$个数对模$m$的指数等于$ord_m(a)$特别的，如果$a$是一个模$m$的原根，则$a^k$也是模$m$原根的**充要条件**是：$gcd(\phi (m),k)=1$

   > 类比群中结论：
   >
   > $n$阶群中$a^k$的阶为$\frac{n}{gcd(k,n)}$

   > 至少？
   >
   > 可能存在$b$使得$ord_m(b)=ord_m(a)$。但$b$所在的循环群与$a$没有交集。这两个循环群是同一个群里的两个左（右）陪集。
8. 如果模$m$存在一个原根，则模$m$一共有$\phi (\phi (m))$个不同的原根。
9. $ord_m(ab)=ord_m(a)ord_m(b)\Leftrightarrow gcd(ord_m(a),ord_m(b))=1$
10.

    1. 如果$n|m$，则$ord_n(a)|ord_m(a)$
    2. 如果$gcd(m_1,m_2)=1$，则$ord_{m_1m_2}(a)=lcm[ord_{m_1}(a),ord_{m_2}(a)]$
11. 如果$gcd(m_1,m_2)=1$，则对任意整数$a_1$、$a_2$，必存在$a$使得：

$$ord_{m_1m_2}(a)=lcm[ord_{m_1}(a_1),ord_{m_2}(a_2)]$$

## 原根的存在性

### 定理

1. 如果$p$是奇素数，则存在模$p$原根
2. 模$m$原根存在的充要条件是：$m=2,4,p^a,2p^a$其中$p$是奇素数，$a\ge 1$
3. 设$\phi (m)$的不同素因子为$q_1,q_2,...,q_k$，则$g(gcd(g,m)=1)$是模$m$一个原根的充要条件是：$g^{\frac{\phi (m)}{q_i}}\ne 1\mod m,i=1,2,...,k$

## 离散对数

设$g$是模$m$的一个原根。如果$a$跑遍模$\phi (m)$的**最小非负完全剩余系**，则$g^a$跑步模$m$的一个**简化剩余系**。

### 定义

设$g$是模$m$的一个原根。对于任一整数$a$，$gcd(a,m)=1$，都有：$a\equiv g^b\mod m,0\le b\le \phi (m)$

把$b$称为以$\color{blue}g$为底的$\color{blue}a$对$\color{blue}m$的**离散对数**，也称为**指标**。记为$ind_g{a}$

> 其他记法：
>
> $$log_g{a}\mod m$$
>
> $$dlog_{g,m}{(a)}$$

### 性质

1. $ind_g1=0,ind_gg=1$
2. $ind_g(ab)\equiv ind_ga+ind_gb\mod \phi (m)$
3. $ind_ga^n\equiv n×ind_ga\mod \phi (m),n\ge 1$
4. 如果$g_1$也是模$m$的一个原根，则：$ind_ga\equiv ind_{g_1}a×ind_gg_1\mod \phi (m)$

### 离散对数难解问题

![](https://feishu.cn/file/GPqeb8zXaoBb3AxnSV8ccBlinkg)

# 【附录3】椭圆曲线

## 实数域上的椭圆曲线

实数域上的椭圆曲线方程：

$$y^2+axy+by=x^3+cx^2+dx+e$$

以及一个无穷远点，记为$O$。

其中$a,b,c,d,e$是满足某些简单条件的实数。

![](https://feishu.cn/file/Szorb7PySoAC0AxZP6EcBnRnnWe)

![](https://feishu.cn/file/EPX5bQKF9obNXDxLCTYcP4bwnlc)

### 加法

![](https://feishu.cn/file/YAjhbzs8noOWkGx2Ao6c3CnPnag)

![](https://feishu.cn/file/Vg6bb3zfZo2JR3xyc1vc4t91n7f)

![](https://feishu.cn/file/AZbbbmMV7oHsr9xrmvgcZRJonMg)

## 有限域上的椭圆曲线

曲线方程定义式中，所有系数都是某一有限域$GF(p)$中的元素（$p$是大素数）

![](https://feishu.cn/file/E8TnbMX6boCHvFxPe5tcosLHn0d)

![](https://feishu.cn/file/U1F7bGbIWogPR1xTZpIcec4PnHd)

### 加法

> 需要背红框中的公式

![](https://feishu.cn/file/OEamb9Yx8otgQ5xOWXgczbLunZf)

![](https://feishu.cn/file/IUSTb0nGqo0oywxdiAEcfSPVnpe)

> ![](https://feishu.cn/file/S3ZjbgkB8oOprWx5Q42cCsWznFh)

## 明文消息嵌入到椭圆曲线

![](https://feishu.cn/file/O3FebEZ5to18AyxRGD2cHdhMnTe)

## 椭圆曲线上的离散对数问题ECDLP

![](https://feishu.cn/file/Wc0Qbq94DoJK5fxLdYmcN6bQnid)

![](https://feishu.cn/file/KxPobDg8JokHRsxdCtBcjgCYn2f)

# 可能有用的文件
