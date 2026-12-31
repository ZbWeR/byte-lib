---
title: 密码学（图灵计划）
id: Nlvgw3rvxiufGtktPwmcfckOn4f
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/Nlvgw3rvxiufGtktPwmcfckOn4f"
objToken: RWekd2pTdoXnooxpKuQcMHB8n4h
objType: docx
source: catalog
---

> 🏆 [**更多复习文档在这里\~**](https://uestc.feishu.cn/wiki/TX93wViWVizfFqkxxtGcYJiDnEd?from=from_copylink)

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**密码学期末复习**文档
❤️（***~~Cyber Security is also CS~~***）
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运
🙍‍♂️合作者（~~排名不分先后~~）：

\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

**目录**

# 前言：

> 💡 《密码学》为网络空间安全专业核心课，其前置学科为[信息安全数学基础](https://uestc.feishu.cn/docx/HouPdMXrsoMM2dx0Z9wco8bSnpe#part-JJPfdLuTKoQlARxYOqWc4DBnnpg)。
> 本文档知识点总结根据23年上半学期”图灵计划“授课内容进行整理，范围和考点可能跟普通班存在差别。
> 适用于密码学的预习和期末概念方面的突击。

# Lecture-1：Introduction

## 1.推荐配套书籍

![](https://feishu.cn/file/X1lubKk50o6QkVxsI2Yck8RTn7c)

个人感觉[《Code-现代密码学—原理与协议》](https://uestc.feishu.cn/docx/WRnwdFS03odaFyxg2NEcTvitntF#K4WvdDOs6oX7qaxa6NRcyLcxnyb)也可以配套阅读，当看不懂课件的时候可以先看书看懂后再消化。

平时上课一点没听，考前花了五天时间把书和课件看了看速通了……

## 2.基本概念和常用符号

### 通用符号

- 如果$A$是随机算法，$y←A(x)$ 表示输入为$x$，通过均匀选择的随机带运行$A$，并且将输出赋给$y$。
- 如果$S$是个集合，则 $x←S$ 表示$x$是从$S$中均匀随机选择的。
- $\{0,1\}^{n}$表示的是所有长度为$n$的比特串的集合。
- $\{0,1\}\le n$表示的是所有长度大于$0$且最大为$n$的比特串的集合。
- $\{0,1\}^{*}$表示的是所有长度大于$0$的有穷比特串的集合。
- $||x||$表示（正）整数$x$表示为二进制形式时的长度，首位比特为$1$。注意$\log x< ||x|| \le \log x + 1$.
- $|x|$表示的是二进制字符串$x$（可能首部有多位为零）的长度，或者表示实数$x$的绝对值。
- $x||y$和$(x,y)$等价，表示连接字符串$x$和$y$。
- $Pr[X]$表示的是事件$X$的概率。
- $x:=y$意味着将值$y$赋值给$x$。

### 密码学特定符号

- $PPT$代表概率多项式时间。
- $A^{O(·)}$表示的是访问预言机$O$的算法$A$。
- $k$通常表示一个密钥（在对称密钥加密和MAC中）。
- $(pk,sk)$表示的是公钥/私钥密钥对（用于公钥加密和数字签名）。
- $negl$表示可忽略函数。
- $poly(n)$表示任意一个多项式。
- $Func_{n}$表示函数的集合，这些函数将$n$比特串映射到$n$比特串。
- $IV$表示一个初始向量。

### 算法和过程

- $G$表示的是一个伪随机数产生器。
- $F$表示的是一个带密钥的函数，该函数通常是伪随机函数或者伪随机置换。
- $(Gen,Enc,Dec)$分别表示密钥生成、加密、解密过程，在公钥加密和对称加密中使用。
- $(Gen,Mac,Vrfy)$分别表示的是在消息鉴别码中，密钥生成过程，鉴别标签生成过程和验证过程。
- $(Gen,Sign,Vrfy)$分别表示的是在数字签名方案中，密钥生成过程，签名生成过程和签名验证过程。

### 数论

- $\Z$表示整数集合。
- $a|b$表示a整除b。
- $\Z_{N}$表示模$N$的加法群，有时也表示集合$\{0,\cdots ,N-1\}$。
- $\Z^{*}_{N}$表示模$N$可逆整数乘法群（也就是说，这些整数与$N$是互素的）。
- $\phi(N)$表示的是$\Z^{*}_{N}$中元素的个数。
- $g$通常是群的一个生成元。
- $p$和$q$通常表示素数。

## 3.对称密钥加密的基本设置（1883）

### 加密的语法

对称密钥加密算法由Gen，Enc，Dec组成，它们的功能如下：

（1）密钥产生算法Gen是一个概率算法，能够根据方案定义的某种分布选择并输出一个密钥$k$。

（2）加密算法Enc，输入密钥$k$和明文$m$，输出为密文$c$。把使用密钥$k$加密明文$m$记为$Enc_{k}(m)$。

（3）解密算法Dec，输入为密钥$k$和密文$c$，输出为明文$m$。把使用密钥$k$解密密文$c$记为$Dec_{k}(c)$。

密钥空间$K$：Gen输出的所有可能密钥称为密钥空间。

明文空间$M$：所有被加密算法支持的消息的集合。

对任意加密算法基本要求是：$\forall k \in K,m \in M:Dec_{k}(Enc_{k}(m))=m$

### 基尔霍夫原则（1883）

加密方案应该设计成只要敌手不知道使用的密钥，即使知道方案的组成方法细节，方案依然是安全的。

安全性仅依靠于密钥的安全性，而并非加密算法的安全性。

### 攻击场景

1. 唯密文攻击（Ciphertext-only attack）
2. 已知明文攻击（Known-plaintext attack）
3. 选择明文攻击（Chosen-plaintext attack）
4. 选择密文攻击（Chosen-ciphertext attack）

## 4.古典加密术及其密码分析

### 凯撒加密

![](https://feishu.cn/file/LAp3b83k6ojlkTxz6O5cbc14nwu)

加密加法，解密减法。

ROT-13 k=13，Enc=Dec

### 单字母替换

![](https://feishu.cn/file/EGc8bm7giohAsLxpu5dcSN7gn0c)

### Vigenere （多字母移位）加密

![](https://feishu.cn/file/LbKlbEHSHoqcJixVCmOcGTd6n6e)

## 5.现代密码学的基本原则

#### Security definition = Security goal + Threat model.

（密码学课程中最重要的概念）

**安全目标**:无论攻击者已经掌握了什么信息，密文都不应该泄露有关底层明文的额外信息。

Regardless of any information an attacker already has, a ciphertext should leak no additional information about the underlying plaintext.

**威胁模型**：见[攻击场景](https://uestc.feishu.cn/docx/WRnwdFS03odaFyxg2NEcTvitntF#part-R1RYdBIkRo8cowxXdiAcSQyunbf)

# Lecture-2：Perfect secret encryption

## 1.完善保密加密定义和基本属性

### 定义

明文空间为$M$的加密方案$(Gen,Enc,Dec)$是完善保密加密，若对$M$上任意的概率分布，任何明文$m \in M$和$c \in C$且$Pr[C=c]>0$，有$Pr[M=m|C=c] = Pr[M=m]$

### 完美不可区分性（Perfect indistinguishability）

明文空间为$M$的加密方案$(Gen,Enc,Dec)$是完善保密加密，若对$M$上任意的概率分布，任何明文$m,m' \in M$和$c \in C$，有$Pr[Enc_{k}(m)=c] = Pr[Enc_{k}(m')=c]$

等价陈述：$C$的概率分布独立于明文。

### 敌手不可区分性（Adversarial indisinguishability）

基于一个涉及敌手$A$的实验，并且形式化定义$A$不可达到的能力，即$A$不能区分出密文来自哪个明文的加密。

定义一个实验$PrivK^{eav}$，因为实验只考虑加密的秘密密钥和窃听敌手（只能获得密文$c$并且试图从中确定一些有关明文的信息）。这个实验面向任意加密方案$\Pi = (Gen,Enc,Dec)$定义，明文空间为$M$，任意敌手为$A$。

实验定义如下：

**窃听不可区分实验 $PrivK^{eav}_{A, \Pi}$:**

(1) 敌手$A$输出一对信息$m_{0},m_{1} \in M$。

(2) 由$Gen$生成一个随机密钥$k$，并且从$\{0,1\}$中随机选择一个比特$b$（$b \leftarrow \{0,1\}$）。然后，一个密文$c \leftarrow Enc_{k}(m_{b})$被计算出来并交给$A$。

(3) $A$输出一个比特$b'$。

(4) 如果$b'=b$，定义实验的输出为$1$，否则为$0$。如果输出为$1$,用$PrivK^{eav}_{A,\Pi}=1$表示，此时称$A$成功。

由此给出完善保密另一个定义：没有敌手$A$能以大于$1/2$的概率成功的加密方案。

明文空间为$M$的加密方案$(Gen,Enc,Dec)$为完善保密加密，当对于所有敌手满足$Pr[PrivK^{eav}_{A,\Pi}=1]=\frac{1}{2}$

当且仅当$\Pi$具有完美不可区分性时加密方案是完善保密。

## 2.一次一密（Vernam加密）（One-Time Pad）

- $t \in \N$，$M=K=C=\{0,1\}^{t}$
- $Gen$从$K$中依据均匀分布选择一个二进制比特串。
- $Enc_{k}(m)=m \oplus k$.
- $Dec_{k}(c)=c \oplus k$.

一次一密是完善保密加密。

缺陷：需要密钥和明文有一样长度，不能重复使用同一个密钥。

## 3.完善保密的局限

设$(Gen,Enc,Dec)$是明文空间为$M$的一个完善保密加密方案，$K$的密钥空间由$Gen$决定，则$|K|\ge |M|$。

# Lecture-3：Computational Security

## 1.计算安全的基本思想

一个方案为$(t,\varepsilon)$安全，如果运行时间最多为$t$的敌手以最多为$\varepsilon$的概率成功攻破该方案。

函数$f$为可忽略的（negligible），如果对于每个多项式$p(·)$，存在一个$N$，使得对于所有的整数$n>N$，都满足$f(n)<\frac{1}{p(n)}$.

一个方案为安全，如果任意PPT敌手以最多为可忽略的概率成功攻破该方案。

## 2.定义计算安全的加密

对于所有PPT敌手，存在一个可忽略函数$negl$使得：

$$Pr[PrivK^{eav}_{A,\Pi}(n)=1] \le \frac{1}{2}+negl(n)$$

则一个对称密钥加密方案$\Pi$具备在窃听者存在的情况下不可区分的加密。

## 3.伪随机性（Pseudorandomness）

非正式地讲，如果从一个分布中抽取的样本不能有效地与均匀随机样本区分开来，那么这个分布就是伪随机分布。

## 4.伪随机发生器（PRG）

令$l(·)$为多项式，$G$为（确定）多项式时间算法

$$G:\{0,1\}^{n} \rightarrow \{0,1\}^{l(n)}$$

是伪随机发生器如果满足下面两个条件

1.（拓展性：）$\forall n:l(n)>n$.

2.（伪随机性：）$\{G(U_{n})\}_{n \in \N}$ 是伪随机分布序列

对于任意PPT算法D：$|Pr[D(U_{l(n)})=1]-Pr[D(G(U_{n})=1)=1]|=negl(n)$

## 5.选择明文攻击的安全性（IND-CPA）

**CPA不可区分实验**$Priv^{cpa}_{A,\Pi}(n)$**:**

(1) 一个密钥$k$是通过运行$Gen(1^{n})$来生成的。

(2) 输入$1^{n}$给敌手$A$，敌手$A$可以访问预言机$Enc_{k}(·)$，输出一对长度相等的消息$m_{0},m_{1}$。

(3) 选择一个随机比特$b \leftarrow \{0,1\}$，计算出一个密文$c \leftarrow Enc_{k}(m_{b})$，交给$A$。$c$叫做挑战密文。

(4) 敌手$A$继续访问预言机$Enc_{k}(·)$,输出一个比特$b'$。

(5) 如果$b=b'$，该实验的输出被定义为$1$，否则定义为$0$.（若$PrivK^{cpa}_{A,\Pi}(n)=1$，则$A$成功）

一个对称密钥加密方案$\Pi=(Gen,Enc,Dec)$，如果对所有的PPT敌手$A$，存在一个可忽略函数$negl$，使得$Pr[PrivK^{cpa}_{A,\Pi}(n)=1] \le \frac{1}{2}+negl(n)$

则是选择明文攻击（CPA）条件下的不可区分加密。

# Lecture-4：Private-key Encryption

## 1.伪随机函数（PRF）

$F:\{0,1\}^{l_{key}} \times \{0,1\}^{l_{in}} \rightarrow \{0,1\}^{l_{out}}$ 是一个伪随机函数当满足以下条件：

1.Efficient:密钥长度、输入长度和输出长度都是安全参数$n$的多项式，

$l_{key}(n)=l_{in}(n)=l_{out}(n)$(现实中通常认为长度为$n$），

且$F$可以在多项式时间内计算。

2.Secure:$F(k,·)$ with a random key $k \in \{0,1\}^{n}$ cannot be distinguished from a random function $\{0,1\}^{n} \rightarrow \{0,1\}^{n}$.

## 2.伪随机置换（PRP）

$F:\{0,1\}^{l_{key}} \times \{0,1\}^{l_{in}} \rightarrow \{0,1\}^{l_{out}}$ 是一个伪随机置换当满足以下条件：

1.Efficient: 定义类似于伪随机函数。

2.$F_{k}(·)$ is a permutation.

3.Secure: 对任意PPT $D$

$$|Pr_{k \leftarrow \{0,1\}^{l_{key}(n)}}[D^{F(k,·)}=1]-Pr_{f \leftarrow Perm_{l_{in}(n)}}[D^{f(·)}=1]|<=negl(n)$$

如果$F$是伪随机置换并且$l_{in}(n) \ge n$，$F$也是伪随机函数。

$F$是强伪随机置换如果对于所有概率多项式时间区分器$D$，存在可忽略函数$negl$使得$|Pr[D^{F(k,·),F^{-1}(k,·)}=1]-Pr[D^{f(·),f^{-1}(·)}=1]| \le negl(n)$

## 3. 分组密码（block-ciphers）

#### DES&AES

**DES $l_{in}=64,l_{key}=56$.**

**AES $l_{in}=128,l_{key} \in {128,192,256}$.**

#### PRG vs. 流密码&PRP vs. 分组密码

PRGs are instantiated using stream ciphers.

PRPs are instantiated using block ciphers.

Block cipher is another name of PRP.

Block cipher is not an encryption scheme.

Stream ciphers are encryption schemes.

#### ECB mode

![](https://feishu.cn/file/FNhfbRnCEoAxSixLTLCclutznZb)

#### CBC mode

![](https://feishu.cn/file/WBtebpMiVo0rHaxkY5ocYNqdn1g)

If$F$is a PRP, then the CBC mode is CPA-secure.

#### Chained CBC mode

Chained CBC（SSL 3.0 and TLS 1.0）reuse last cipher-text block as new IV.

![](https://feishu.cn/file/GFwab7Mr5ogCk6xUmFlc6DMBnQh)

容易受到CPA攻击。

![](https://feishu.cn/file/XH40b88A2o5A4Nx3NxncgHLBnVd)

最多尝试$2^{l}$次可破解。“BEAST attack”

#### OFB mode

![](https://feishu.cn/file/LmeAbeXzroqyocxLqFIc0AQonhf)

与CBC相比：

- $F_{k}$可以使用PRF代替PRP。
- 文本长度不需要是$n$的倍数。
- $y_i$可以在知道$m_i$前计算出来，提高计算效率。

#### CTR mode

![](https://feishu.cn/file/DL9objC6yoPXfYxQc5PcObu5nbh)

If$F$is a PRF, then the CTR mode is CPA-secure.

# Lecture-5：Secret-Key Authentication: Message Authentication Codes

## 1.安全通信与消息完整性

加密与消息鉴别的比较：

前者阻止（窃听或CPA）敌手得知通过信道发送的信息内容（除了长度）。

后者确保每一方都能核实收到的信息是由声称发送信息的一方发出的，且未以任何方式修改过。

## 2.消息鉴别码（Message Authentication Codes）

#### 定义

消息鉴别码（MAC）是一个PPT算法的三元组$(Gen,Mac,Vrfy)$,满足：

（1）密钥产生算法$Gen$：输入参数$1^{n}$，输出密钥$k$，其中$|k| \ge n$。

（2）标记生成算法$Mac$：输入密钥$k$和消息$m \in \{0,1\}^{*}$，输出标记$t$，该算法是随机的，记作$t \leftarrow Mac_{k}(m)$。

（3）校验算法$Vrfy$：输入密钥$k$，消息$m$和标记$t$，输出比特位$b$。$b=1$意味着有效，$b=0$则无效，不失一般性，假设$Vrfy$算法是确定的，有$b:=Vrfy_{k}(m,t)$。

对于每一个$n$,$Gen(1^{n})$输出的每一个$k$，以及每一个$m \in \{0,1\}^{*}$，都有$Vrfy(m,Mac_{k}(m))=1$。

$$Vrfy_{k}(m,t)=1 \Longleftrightarrow Mac_{k}(m)=t$$

#### 消息鉴别码实验

$$Mac-forge_{A,\Pi}(n):$$

（1）运行$Gen(1^{n})$产生一个随机密钥$k$；

（2）敌手被给予输入值$1^{n}$，并能访问预言机$Mac_{k}(·)$。最后输出一对$(m,t)$的值，并用$Q$表示所有$A$对预言机的询问集合；

（3）实验的输出结果为$1$，当且仅当：$Vrfy(m,t)=1,m \notin Q$.

如果没有敌手能够在上述实验中，以不可忽略的概率成功，则认为MAC是安全的。

一个消息鉴别码$\Pi=(Gen,Mac,Vrfy)$，如果对所有PPT敌手$A$,存在一个可忽略函数$negl$，满足$Pr[Mac-forge_{A,\Pi}(n)=1] \le negl(n)$

则它是适应性选择消息攻击下存在性不可伪造的，或者说消息鉴别码是安全的。

#### 重放攻击

重放攻击即再次发送前面发送过的消息（以及MAC标记）给某个诚实通信方。

MAC不能阻止重放攻击。

可以使用序列号或时间戳来防御重放攻击。

## 3.CBC-MAC

![](https://feishu.cn/file/BejwblOC3o2LSZxh5Wyco0KHnwg)

CBC-MAC与CBC加密模式比较

- CBC加密模式使用一个随机初始向量$IV$，CBC-MAC不用。
- 在CBC模式加密中，所有的分块$t_i$（在CBC模式加密中被叫做$c_i$）都被加密算法作为密文的一部分输出，但是在CBC-MAC中只输出最后的分块。

CBC-MAC是不安全的如果允许消息有不同长度。

![](https://feishu.cn/file/MyDkbz5wdoc1Wzx41RmcysmLnxh)

![](https://feishu.cn/file/HMjkbKBLpoyinKxjdMAcooTFnyf)

![](https://feishu.cn/file/BzK4bOWfaorz1dxdbBPcu0X6nQd)

# Lecture-6：CCA-Security&Authenticated Encryption

## 1.Padding-oracle attacks

CBC只能加密长度是 blocksize 倍数的消息（通常16 bytes）

假设m长度为$L$bytes，令$b:=16-L mod 16$.

To pad m,just append $b$times the value $b$to the end（$b=0$特殊情况添加16次）

Hello$\rightarrow$Hello||BBBBBBBBBBB（here B is 11 hexadecimal）

HelloWorld $\rightarrow$HelloWorld||666666

abcdefghijklmnop$\rightarrow$abcdefghijklmnop||0000000000000000

![](https://feishu.cn/file/Zu34bUDEaoXmj0xBLQucqZOqnkc)

![](https://feishu.cn/file/YrzdbKU0IoIj5axNqQhcpZpGn7d)

![](https://feishu.cn/file/AQvIb0FbAoruIhxmQD1cZlbDnme)

依次修改并根据反馈的结果求出b，再依次向前推每一位是什么。

## 2.CCA安全性

CCA不可区分实验$PrivK^{cca}_{A,\Pi}(n)$：

（1）通过运行$Gen(1^{n})$生成一个密钥$k$。

（2）敌手$A$被指定输入$1^{n}$，可使用预言机$Enc_{k}(·)$和$Dec_{k}(·)$。它输出一对长度相等的消息$m_0,m_1$。

（3）随机选择比特$b \leftarrow \{0,1\}$，则计算密文$c \leftarrow Enc_{k}(m_b)$并将其提供给$A$。我们把$c$叫做挑战密文。

（4）敌手$A$继续使用预言机$Enc_{k}(·)$和$Dec_{k}(·)$，但是不允许用挑战密文本身来问询$Dec_{k}(·)$。最终，$A$输入一个比特$b'$。

（5）如果$b=b'$，实验的输出为$1$，否则输出$0$。

一个对称密钥加密方案$\Pi$满足如下条件：对所有的PPT敌手$A$，存在一个可忽略的函数$negl$,使得$Pr[PrivK^{cca}_{A,\Pi}(n)=1] \le \frac{1}{2}+negl(n)$

则称其为选择密文攻击条件下的不可区分加密（或者是CCA安全的）。

本章节前所有提过的加密方案都不是CCA安全的。

![](https://feishu.cn/file/GjkybuFmQoFKZvx7L4Xca4u2nOb)

具有不可伪造性的$\Pi$满足以下条件：对于所有的PPT敌手$A$，存在一个可忽略的函数$negl$，使得$Pr[Enc-Forge_{A,\Pi}(n)=1] \le negl(n)$.

## 3.认证加密（Authenticated Encryption）

如果私钥加密方案是 CCA 安全且不可伪造的，那么它就是认证加密 (AE) 方案。

对所有PPT敌手$A$，存在一个可忽略的函数$negl$，使得$Pr[Priv^{ae}_{A,\Pi}(n)=1] \le \frac{1}{2}+negl(n)$.

#### Encrypt-and-authenticate

![](https://feishu.cn/file/GubzbnqNvoSf8SxPTVWcQpHGnKb)

$$Enc'_{k_{E},k_{M}}(m)=c'$$

$$c'=<c,t>,c\leftarrow Enc_{k_{E}}(m),t\leftarrow Mac_{k_{M}}(m)$$

- 未做到保密性：tag $t$会泄露$m$.
- 未做到CPA安全的MAC.

#### Authenticate-then-encrypt

![](https://feishu.cn/file/CmWqbfoMXodzSIxUAdycYgifndu)

$$Enc'_{k_{E},k_{M}}(m)=c'$$

$$t \leftarrow Mac_{k_M}(m),c' \leftarrow Enc_{k_E}(m,t)$$

#### Encrypt-then-authenticate

![](https://feishu.cn/file/S3WvbBYo3oSukOxFmHDcapVOnvd)

$$Enc'_{k_{E},k_{M}}(m)=c'$$

$$c'=<c,t>,c \leftarrow Enc_{k_E}(m),t \leftarrow Mac_{k_M}(c)$$

#### Standardized schemes

GCM（Galois/counter mode）

The encrypt-then-authenticate paradigm with CTR mode and GMAC.

CCM（Counter with CBC-MAC）

The authenticate-then-encrypt approach with CTR mode and CBC-MAC.

ChaCha20-Poly1305

The encrypt-then-authenticate approach with ChaCha20 and Poly1305.

# Lecture-7：Cryptographic Hash-Functions

## 1.哈希函数

$$H:\{0,1\}^{*} \rightarrow \{0,1\}^{n}$$

特点：非加密，理想化随机，抗碰撞

## 2.HMAC

$$NMAC_{k_1,k_2}(m)=H(k_2||H(k_1,m))$$

![](https://feishu.cn/file/RSW5biKnloIoCzxn1G7cuHKbnBP)

$$HMAC_{k}(m)=H(k\oplus ipad||m))$$

![](https://feishu.cn/file/CaIobozXvogHBSxHaM0cpv2Onub)

# Lecture-8：Practical construction of symmetric-key primitives

## 1.流密码（Stream-Cipher）

- RC4
- Trivium
- ChaCha20

## 2.分组密码（Block ciphers）

- DES：$n=64$bits，$k=56$bits
- AES：$n=128$bits，$k=128,192,256$bits

(n表示分块，k表示密钥）

## 3.S盒（S-boxes）

![](https://feishu.cn/file/Cbq7b8NKKoGwSpxSxQuckfbOnic)

6bit转4bit，头尾+去掉头尾的中间

## 4.哈希函数（Hash funciton）

- 1991：MD5
- 1995：SHA1
- 2001：SHA2—SHA-256 and SHA-512
- 2007：SHA3

# Lecture-9：Number theory and cryptographic hardness assumption

## 1.涉及知识点：

欧拉函数，简化剩余系，整除，同余，模，群，循环群，快速幂，随机素数生成，素性测试，RSA，离散对数，雅可比符号，勒让德符号，椭圆曲线。

具体概念见[信息安全数学基础](https://uestc.feishu.cn/docx/HouPdMXrsoMM2dx0Z9wco8bSnpe?from=from_copylink)

## 2.离散对数（Discrete logarithms）：

### DL problem：

给定$h=g^{x}$找到$x \in \Z_{q}$

任意PPT算法$A$存在一个可忽略函数$negl$，满足

$$Pr[DLOG_{A,G}(n)=1] \le negl(n)$$

则离散对数问题和$G$相关是困难的。

### CDH problem:

令$DH_{g}(h_1,h_2):=g^{log_g(h1)·log_g(h2)}$

给定$(G,q,g,h_1,h_2)$计算$DH_g(h_1,h_2)$.

任意PPT算法$A$存在一个可忽略函数$negl$，满足

$$Pr[A(G,q,g,g^x,g^y)=g^{xy}] \le negl(n)$$

则CDH和$G$相关是困难的。

### DDH problem:

给定$(G,q,g)$和随机均匀选取$h_1,h_2 \in G$，区分$DH_g(h_1,h_2)$从均匀随机选择的$h' \in G$.

任意PPT算法$A$存在一个可忽略函数$negl$，满足

$$Pr[A(G,q,g,g^x,g^y,g^z)=1]-Pr[A(G,q,g,g^x,g^y,g^{xy})=1] \le negl(n)$$

则DDH和$G$相关是困难的。

# Lecture-10：Key management and public-key revolution

## 1.对称加密局限性

- 依赖于密钥的安全分发
- 需要存储和管理大量密钥
- 在开放/公共系统中存在关键问题

## 2.密钥分配中心（Key Distributed Center）

$\{M\}_{K}$-一个消息$M$用$K$加密和认证

### 中间人攻击（Man-in-the-middle）

指攻击者与通讯的两端分别建立独立的联系，并交换其所收到的数据，使通讯的两端认为他们正在通过一个私密的连接与对方直接对话，但事实上整个会话都被攻击者完全控制。在中间人攻击中，攻击者可以拦截通讯双方的通话并插入新的内容。

## 3.Diffe-Hellman密钥交换

如果对于每个PPT敌手$A$，都存在一个可忽略函数$negl$,满足

$$Pr[KE^{eav}_{A,\Pi}(n)=1] \le \frac{1}{2} + negl(n)$$

则密钥交换协议$\Pi$在存在窃听者的情况下是安全的。

![](https://feishu.cn/file/TjtVbBuuAoWakBxXSKTc87C6n2c)

### DH密钥交换协议的中间人攻击

![](https://feishu.cn/file/NE1Tbr0Zkokrtsx1lF5cvNPWnkh)

![](https://feishu.cn/file/WclqbDL0To93vvx6q4Xczrasn0Q)

（待补充）

# Lecture-11：Public-key encryption

## 1.定义

公钥加密方法是一个PPT算法$(Gen,Enc,Dec)$的三元组：

1. 生成密钥算法$Gen$用安全参数$1^{n}$作为输入，输出一对密钥$(pk,sk)$。把$pk$称为公钥，把$sk$称为私钥。为了方便，假设$pk$和$sk$的各自长度至少为$n$，而且$n$可由$pk$和$sk$决定。
2. 加密算法$Enc$把公钥$pk$和来自某个明文空间的一个消息$m$作为输入。输出密文$c$，记为$c \leftarrow Enc_{pk}(m)$。
3. 解密算法$Dec$把私钥$sk$和密文$c$作为输入，输出一个消息$m$或一个定义为失败的特殊符号$\bot$。不失一般性，假设$Dec$是确定的，记为$m:=Dec_{sk}(c)$。

满足 $Pr[Dec_{sk}(Enc_{pk}(m))=m]$

## 2.选择明文攻击的安全性

### **窃听不可区分实验：**

**窃听不可区分实验**$PubK^{eav}_{A,\Pi}(n)$**:**

（1）执行$Gen(1^{n})$来获得密钥$(pk,sk)$。

（2）敌手$A$被给予$pk$，输出一对相同长度的消息$m_0,m_1$（消息必须在$pk$相关的明文空间中）。

（3）随机选择$b \leftarrow \{0,1\}$，然后计算出$c \leftarrow Enc_{pk}(m_b)$并且给$A$。称$c$是挑战密文。

（4）$A$输出一位$b'$。

（5）如果$b=b'$实验输出$1$,否则输出$0$。

如果对于所有PPT敌手$A$存在可忽略函数$negl$，满足

$$Pr[PubK^{eav}_{A,\Pi}(n)=1] \le \frac{1}{2} +negl(n)$$

则公钥加密方案$\Pi = (Gen,Enc,Dec)$在窃听者存在的情况下具有不可区分加密。

### **CPA不可区分实验：**

**CPA不可区分实验**$PubK^{cpa}_{A,\Pi}(n)$**:**

（1）执行$Gen(1^n)$获得密钥$(pk,sk)$。

（2）敌手$A$被给予$pk$，并且敌手能够访问$Enc_{pk}(·)$预言机，敌手输出一对相同长度的消息$m_0,m_1$（消息必须在与$pk$相关的明文空间中）。

（3）随机选择$b \leftarrow \{0,1\}$，然后计算出$c \leftarrow Enc_{pk}(m_b)$并且给$A$。称$c$是挑战密文。

（4）$A$继续使用$Enc_{pk}(·)$，输出一位$b'$。

（5）如果$b=b'$实验输出1，否则输出0。

如果对于所有PPT敌手$A$存在可忽略函数$negl$，满足

$$Pr[PubK^{cpa}_{A,\Pi}(n)=1] \le \frac{1}{2} +negl(n)$$

则公钥加密方案$\Pi = (Gen,Enc,Dec)$在选择明文攻击下具有不可区分加密。

没有公钥加密方案可以做到完善保密。

没有一个确定性公钥加密方案是 IND-CPA 安全的。

## 3.ElGamal加密

- $Gen(1^n)$: Run$(G,q,g)\leftarrow G(1^n)$, pick $x \xleftarrow[]{\$} \Z_q$ , compute $y:=g^x$ and output $(sk,pk):=((G,q,g,x),(G,q,g,y))$.
- $Enc(m,pk)$: On input $m \in G$ and $pk=(G,q,g,y)$ , pick $r \xleftarrow[]{\$} \Z_{q}$, compute and output $C:=(g^r,m · y^{r})$.
- $Dec(C,sk)$: On input $C = (C_1,C_2)$ and $sk=(G,q,g,x)$, compute and output $m:=C_2 · (C_1^{x})^{-1}$.
- 正确性：$C_{2}·(C^{x}_{1})^{-1}=m·y^{r}·((g^r)^x)^{-1}=m·y^r·(y^r)^{-1}=m$

## 4.教科书式RSA加密（plain RSA）

- $Gen()$: On input $1^n$, output a modulus $N$ that is the product of two $n$-bit primes;randomly select $e$, where $1<e<\phi(N)$ and $gcd(e,\phi(N))=1$; compute $d$ satisfying $ed=1 \  mod \phi(N)$
- $Enc(pk,m)$: $c=m^e \ mod \ N$,output $c$
- $Dec(sk,c)$: output $m:=c^d \ mod \ N$

不安全加密方式

# Lecture-12：Digital signature

## 1.简介

消息鉴别码和数字签名都是用来确保传送消息的完整性。

数字签名是可公开认证的。如果一个接受者验证一个给定消息的签名为合法时，可以确保其他接受此签名信息的接收方对其验证也是合法的。

数字签名方案提供了不可抵赖性。

数字签名不是公钥加密的“逆向”操作。

## 2.定义

一个数字签名方案是由一个由PPT算法组成的三元组$(Gen,Sign,Vrfy)$，满足下列条件：

（1）密钥生成算法$Gen$以安全参数$1^{n}$为输入，并且输出一对密钥$(pk,sk)$,分别称为公钥和私钥。为了方便，假设$pk$和$sk$长度至少为$n$，并且$n$可以由$pk$,$sk$确定。

（2）签名算法$Sign$以一个私钥$sk$和消息$m \in \{0,1\}^{*}$作为输入。输出一个签名$\sigma$，表示为$\sigma \leftarrow Sign_{sk}(m)$。

（3）确定的验证算法$Vrfy$以一个公钥$pk$，消息$m$和一个签名$\sigma$作为输入。输出一位$b$，当$b=1$时意味着签名有效，当$b=0$时为签名无效。将其表示为$b:=Vrfy_{pk}(m,\sigma)$。

此方案需要对于任意$n$,所有由$Gen(1^n)$输出的$(pk,sk)$，以及任意$m \in \{0,1\}^{*}$，必须满足$Vrfy_{pk}(m,Sign_{pk}(m))=1$.

## 3.数字签名的安全性

### Attack model

- No-message attack（NMA）：敌手只能看到公钥。
- Random message attack（RMA）：敌手能够获得随机信息的签名（不能自行控制）。
- Non-adaptive chosen message attack（naCMA）：敌手定义了一份要获取签名的清单（在看到公钥前）。
- Chosen message attack（CMA）：敌手可以自适应地对其选择的信息获得签名。

### 数字签名实验

数字签名实验$Sig-forge_{A,\Pi}(n)$:

（1）运行$Gen(1^{n})$得到密钥$(pk,sk)$。

（2）将$pk$和访问“签名预言机”$Sign(·)$的权利给敌手$A$。（此预言机对于敌手选定的任意消息$m$返回一个签名$Sign_{sk}(m)$。）然后敌手输出$(m,\sigma)$。设$Q$表示$A$在执行期间问询签名的消息的集合。

（3）当且仅当$Vrfy_{pk}(m,\sigma)=1$且$m \notin Q$时，实验输出定义为$1$。

一个签名方案$\Pi=(Gen,Sign,Vrfy)$如果对任意PPT敌手$A$存在一个可忽略函数$negl$满足

$$Pr[Sig-forge_{A,\Pi}(n)=1] \le negl(n)$$

则此签名方案在适应性选择消息攻击下是存在性不可伪造的。

## 3.RSA签名

- $KeyGen$：on input $1^n$ pick two random $n-bit$ primes $p,q$ set $N=pq$, pick $e$s.t. $gcd(e,\phi(N))=1$, computed $d:=e^{-1} mod  \phi(N)$ output$（sk,pk）:=((d,N),(e,N))$.
- $Sign$: on input $m \in \Z^{*}_{N}$ and $sk=(d,N)$, compute and output $\sigma = m^d mod   N$.
- $Vrfy$: on input a public key $pk=(e,N)$,a message$m \in \Z^{*}_{N}$ and a signature $\sigma \in \Z^{*}_{N}$ output $1$ if $m:=\sigma^e mod    N$.

## 4.Schnorr signatures

- $KeyGen$: run $G(1^n)$ to obtain $(G,q,g)$.Choose $x \xleftarrow{\$}\Z_{q}$ and set $y:=g^x$.The private key is $x$ and the public key is$(G,q,g,y)$.As a part of key generation, a function $H:\{0,1\}^{*} \rightarrow \Z_q$ is specified.
- $Sign$: on input a private key $x$ and a message $m \in \{0,1\}^{*}$, choose $k \xleftarrow{\$} \Z_q$ and set $I:=g^k$. Then compute $r:=H(I,m)$ and $s:=rx+k mod q$. Output the signature $\sigma:=(r,s)$.
- $Vrfy$: on input a public key $(G,q,g,y)$, a message $m \in \{0,1\}^{*}$, and a signature $\sigma=(r,s)$,compute $I:=g^s·y^{-r}$ and output $1$if $H(I,m)=r$.
- 正确性：$g^s·y^{-r}=g^{rx+k}·g^{-xr}=g^k=I$·

## 5.DSA/ECDSA

- $KeyGen$: run $G(1^n)$ to obtain$(G,q,g)$. Choose $x \xleftarrow{\$}\Z_{q}$ and set $y:=g^x$. The private key is $x$ and the public key is $(G,q,g,y)$. As part of key generation, two functions $H:\{0,1\}^{*} \rightarrow \Z_q$ and $F:G \rightarrow \Z_q$ are specified.
- $Sign$: on input a private key $x$and a message $m \in \{0,1\}^{*}$, choose $k\xleftarrow{\$}\Z_q$ and set $r:=F(g^k)$. Then compute $s:=k^{-1}(H(m)+rx) mod   q$.Output the signature $\sigma :=(r,s)$.
- $Vrfy$: on input a public key $(G,q,g,y)$, a message $m \in \{0,1\}^{*}$, and a signature $\sigma =(r,s)$ with $r,s \neq 0 mod q$,compute $u=s^{-1} mod   q$.output $1$ if $r=F(g^{H(m)u}y^{ru})$.

# 参考课本：

# 更新日志：
