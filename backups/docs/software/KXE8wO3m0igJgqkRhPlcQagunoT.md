---
title: 现代密码学丨2024
id: KXE8wO3m0igJgqkRhPlcQagunoT
college: software
collegeName: 软件学院
wikiUrl: "https://my.feishu.cn/wiki/KXE8wO3m0igJgqkRhPlcQagunoT"
objToken: MxF2dai81ozsIXx9kLFc7m5nnmS
objType: docx
source: catalog
---

> ❗ 本文档不对内容可靠性做任何保证，有问题请咨询合作者飞书
> 资料来源：
> 请有编辑权限的同学不要恶意修改内容
> 合作者：

# 前言

## 课程信息

**QQ群：**

![](https://feishu.cn/file/JJVnbynp5oRfo3xiWDdcBY1Dn4W)

**考核方式：**

**平时50% +期末50%**

平时成绩主要来源于SPOC（30%）和课程研讨（20%）

- SPOC：单元测试20%、单元作业20%、线上讨论10%、期末考试占50%。
- 课程研讨：个人评分10%，课程研讨小论文60%，结题汇报30%

## 课程内容

**现代密码学SPOC：**

密码：lyjwyy

**评分规则：**

课程评分分为四个部分，单元测试20%、单元作业占10%、课程讨论10%、期末考试占60%，按百分制计分，60分至80分为合格、80分以上至100分为优秀。

课程作业要求学生进行作业互评，每次课程作业学生互评数量需达到5次以上。未参与互评的学生将给与所得分数的70%，未完成互评的学生将给与所得分数的85%，全部完成互评的学生将给与所得分数的100%。

**课程目录：**

![](https://feishu.cn/file/Kw2ibzwqtopA4IxsHbrcjflhnkf)

## 考试范围

第1讲

经典密码体制的计算，基本概念（包括**Kerckhoffs假设等**），熟练**使用密码分析者攻击手段**、**四种情况的攻击（定义、分析协议），经典的多表加密算法**

第2讲

流密码的基本定义与其中的概念，流密码的设计要求**，Golomb随机性公设**，**线性反馈移位寄存器**，**结构**、**周期**、**游程，特征多项式、生成函数、不可约多项式（本原多项式）等**，**m序列的性质，**

第3讲

**分组密码的设计原则、**要求、准则，特点，**DES**，**AES，SM4**的设计原理（**参数等**），分组密码**5个运行模式及其特点（尤其CBC，CFB，OFB）**

第4讲与第6讲

**P与NP，单向陷门函数定义**，**基本性质**，身份识别协议、**公钥加密体制与签名体制原理（RSA，Elgamal）等**。

第5讲

**Hash函数的定义和安全定义**，**HMAC**，**SM3**与Sha1的构造原理。

第7讲

**Shamir密钥共享**，**Deffie-Hellman密钥交换**与**中间人攻击**，交互式证明系统**，认证协议，**基于**口令的认证及其攻击类型**

**各种密码体制的参数，常见的困难问题。**

> 👉 如需全面复习可参考（作者：23级陈思宇）

# 第一章 引论

## 安全的定义

**Security：**远离危险的状态或特性

**安全威胁分类：**被动/主动攻击

![](https://feishu.cn/file/Bs00b8FGaovSpoxee1AcTqMJnRh)

**信息安全的基本属性：**

机密性，可用性，完整性，认证，不可抵赖性，访问控制

- 机密性

  - 保证信息为授权者享用且不会泄露
  - 别人**看不到/看不懂**
- 可用性

  - 保证信息和信息提供系统随时为授权者提供服务，防止出现非授权者滥用但授权者被拒绝服务的情况
  - **想看的时候可以看**
- 完整性

  - 数据完整性，未被未授权篡改或损坏
  - 系统完整性，系统未被非授权操纵，按既定功能运行
  - 系统没有被动过
- 认证

  - 消息认证：确定消息来源真实
  - 身份认证：确保通信实体真实
- 不可否认性

  - 发送方和接收方都不能抵赖进行过的传输
- 可靠性

  - 特定行为和结果的一致性
- 可控性

  - 授权实体可以控制信息系统和信息使用的特性
- 审计

  - 确保实体的活动可被跟踪

## 外国古代密码

**天书**

![](https://feishu.cn/file/AiDKbkZ1wouvDkxV92ycrP4qnce)

**棋盘密码**

![](https://feishu.cn/file/TvIEbnhghoOjvoxWzlIcLF2andc)

**凯撒密码**

![](https://feishu.cn/file/AhDWbpYNToWOAZx8zsvcPHOznre)

**几何图形密码**

![](https://feishu.cn/file/GzvzbhqcnobZtbxnaEnc0kx7nYg)

**杰弗逊圆盘**

![](https://feishu.cn/file/CJkobOFW9oijcZx5DywcoNCpnyI)

**Enigma和图灵炸弹机**

## 中国古代密码（略）

## 密码学发展

![](https://feishu.cn/file/Rq6ab6jh9oKxAixlFHDcPOB1nwd)

**古代密码--近代密码**

- 时间区域：从1800到1949年
- 特点：

  - 密码机的迅速发展
  - 越来越多的数学家加入密码队伍
  - 出现一些密码算法和加密设备
  - 出现密码算法设计的基本手段(代替法 & 置换法)
- 保密性：

  - 数据的保密基于加密算法的保密

**现代密码阶段阶段1**

- 时间跨度：1949年-1976年

1949年：Shannon发表“The Communication Theory of Secret Systems” 定义理论安全性，提出扩散和混淆原则,奠定了密码学的理论基础

艺术->科学

- 保密性：

  - 数据的安全基于密钥而不是算法的保密

**现代密码阶段阶段2**

- 时间跨度：1976年-1994年

  - 1976年Diffie & Hellman的“New Directions in Cryptography”提出了公钥密码的概念
  - 1977年Rivest, Shamir & Adleman提出了RSA公钥算法
  - 1977年，DES成为了第一代公开的、完全说明细节的商业级密码标准
  - 90年代逐步出现椭圆曲线等其他公钥算法

 公钥密码部分解决了对称密钥密码算法密钥共享和密钥管理困难的问题

**现代密码阶段阶段3**

- 时间区域：1994年至未来

  - 1994年，Shor提出量子计算机模型下分解大整数和求解离散对数的多项式时间算法
  - 2000年，AES正式取代DES成为了新的加密标准
  - 2006年，第一届后量子密码学国际研讨会召开
  - 2017年，NIST开始征集后量子密码标准

## 密码学基本概念

**研究重点：**

- 如何使得某个数据自己能看懂，别人看不懂
- 如何确保数据的正确来源
- 如何保证通信实体的真实性
- 如何确保数据在传输过程中没有被删改
- 如何控制信息由指定的主体访问

**功能实现：算法&协议**

![](https://feishu.cn/file/MfJ8burYSok5Nqxzyq4cmsXPn9e)

**密码算法需求**

- 可逆——使用者可以对算法求逆
- 不可逆——敌手不可以反向推算陷门函数
- 秘密参数——密钥

**密码算法实际上是一个带有秘密参数的函数**

- 在不知道秘密参数的情况下，求逆是数学困难的

### 单向函数

可以由x推算f(x),但逆过程是计算不可行的

**不存在函数已经证明是单向函数**

### 单向函数的特例——陷门函数

![](https://feishu.cn/file/RQC6bRATDoAnbZxInDNcaFVrnze)

**无论是单向函数还是陷门函数，通过加“盐”值的方式并不会影响其本身的性质**

![](https://feishu.cn/file/PEXIbddSQos4vGxiB0qcvWHLnph)

![](https://feishu.cn/file/HYiQbrFggoXk5Kxfmy9cahQMnad)

## 密码算法的分类

### 按照功能分类

- 加密算法（机密性解决方案）
- 杂凑函数（完整性解决方案）
- 数字签名（认证/不可否认性）

### 密钥使用方式分类

- 对称密钥密码：分组/流密码
- 非对称密钥密码：公钥加密/数字签名

## 密码分析学

### 密码分析学的前提

![](https://feishu.cn/file/JgSKbBkMzoMixGxECWdc6RRln4d)

### 密码分析学的目标

**密文恢复/密钥恢复**

#### 可破译的定义

如果能够根据密文确定明文或密钥，或根据明文及对应的密文确定密钥，则该密码体制是可破译的，反之则不可破译。

**不可区分性：**攻击者在知道2个明文m0,m1的情况下不能确定密文C所对应的明文

### 密码体制的攻击方法

密码分析者攻击密码体制的方法：

1. 穷举攻击：通过试遍所有的密钥来进行破译。对抗：可增大密钥的数量。
2. 统计分析攻击：通过分析密文和明文的统计规律来破译。对抗：设法使明文和密文的统计规律不一样。
3. 解密变换攻击：针对加密变换的数学基础，通过数学求解设法找到解密变换。对抗：选用具有坚实的数学基础和足够复杂的加密算法。

![](https://feishu.cn/file/SsEFbSawQod2SuxokR7cvnF1nAe)

**唯密文攻击**

- 密码分析者仅知道一些密文。
- 最困难，一般是穷搜索，对截获密文用所有可能密钥去试
- 唯密文攻击敌手知道的信息量最少，最易抵抗
- 只要有足够的计算时间和存储容量，原则上可成功，但在实际上一种能保证安全要求的实用密码算法，都会设计得这一方法在实际上不可行
- 一般的敌手需要对密文进行统计测试分析，为此需要知道被加密的明文类型，英文文本，图象等。

**已知明文攻击**

- 密码分析者知道一些明文和相应的密文。
- 在很多情况下，敌手可能有更多的信息，也许能够截获一个或多个明文及其对应的密文，或消息中将出现某种明文格式，这时的攻击称为已知明文攻击，敌手也许能从已知的明文被变换成密文的方式得到密钥

**选择明文攻击**

- 密码分析者可以选择一些明文，并得到相应的密文。
- 如果攻击者能在加密系统中插入自己选择的明文消息，则通过该明文消息对应的密文有可能确定出密钥的结构
- 明文可以是精心选择的

**选择密文攻击**

- 密码分析者可以选择一些密文，并得到相应的明文。
- 攻击者利用解密算法，对自己所选的密文解密出相应的明文，有可能确定出密钥信息
- 选择的密文可以与要破解的密文相关

### 无条件安全与计算安全

**无条件安全的(不可破译的)：**无论截获多少密文，都没有足够信息来唯一确定明文，则该密码是无条件安全的，即对算法的破译不比猜测有优势

**计算上安全的：**使用有效资源对一个密码系统进行分析而未能破译，则该密码是强的或计算上安全的

**密码算法满足的准则（二者其一）**

1. 破译密文的代价超过被加密信息的价值
2. 破译密文所花的时间超过信息有用期

## 古代密码体制

**两种重要构造方法：代替密码；置换密码**

### 代换

![](https://feishu.cn/file/EkUNb9dxmoRecPxRjEwcpZNonre)

### 置换

- 置换密码体制中，明文中的字或字母被重新排列，字或字母本身不变，但位置发生了改变，形成密文，又称为易位密码。

  - **举例：**最简单的易位密码是采用报文倒置法，即将报文按字的顺序依次倒置，并截成固定长度的字母组，形成密文.

### 单表代替密码

**定义：**把明文中的每一个字符替换成密文字母表中的另一个字符，并使用密钥K与之进行运算，得到密文.接收者对密文进行逆运算就可以恢复出明文。

**分类：加法/乘法/仿射/密钥短语代替密码**

**加法密码**

![](https://feishu.cn/file/EFuAbyIB4ozOPHxsvP0ccDv2n92)

**乘法密码**

![](https://feishu.cn/file/DZsObqnWQo4GIFxj68lcJumxnog)

**仿射密码**

![](https://feishu.cn/file/KPyIbPZ84onsZZxXtWccUHc4nah)

**短语代替密码**

这种密码选用一个英文短语或者单词串作为密钥，称为密钥字或密钥短语，

单表代替密码：

![](https://feishu.cn/file/AhHNb8SASo0OydxpIVLcyBIWnlg)

多表代替密码：

![](https://feishu.cn/file/CzCybsEISoq855xSveBcUuuLnNb)

# 第二章 分组密码

## 概述

> 🔈 分组密码是许多系统安全的一个重要组成部分。可用于构造：
> - 伪随机数生成器
> - 流密码
> - 消息认证码(MAC)和杂凑函数
> - 消息认证技术、数据完整性机制、实体认证协议以及单钥数字签字体制的核心组成部分。

**分组密码的要求：**安全性，运行速度，存储量，实现平台，运行模式

![](https://feishu.cn/file/ZAtbbP02eo2I5exwHaCc3vNLn9c)

- 一般m=n
- n<m : 有数据扩展的分组密码
- n>m ：有数据压缩的分组密码

分组密码的设计问题在于：找到一种算法，能在密钥控制下从一个**足够大且足够好的置换子集**中，**简单而迅速地选出一个置换**，用来对当前输入的明文的数字组进行加密变换。

**安全性设计原则**

1. 混淆原则

- 明文不能由已知的明文，密文或部分密钥比特 代数或统计地表达出来
- 密钥不能由已知的明文，密文或部分密钥比特 代数或统计地表达出来

1. 扩散原则

- 将明文的统计规律和结构规律散射到相当长的一段统计中
- 明文中的每一位影响密文中尽可能多的位
- **解释：**如果当明文变化一个比特时,密文有某些比特不可能发生变化,则这个明文就与那些密文无关,因而在攻击这个明文比比特时就可不利用那些密文比特.

**分组密码的设计要求**

- 加解密运算简单
- 数据扩展
- 差错传播尽可能的小（某一个分组的错误尽可能少影响其他分组的解密）

## SP网络

### 代换的定义

如果明文和密文的分组长都为n比特，则明文的每一个分组都有2^n个可能的取值。为使加密运算可逆（使解密运算可行），明文的每一个分组都应产生惟一的一个密文分组，这样的变换是可逆的，**称明文分组到密文分组的可逆变换为代换**。

不同可逆变换的个数有(2^n)!个。

![](https://feishu.cn/file/PQoAbAaXyozl3dxkEMic9Bn7nHd)

**代换的弱点**

分组长度过小会导致系统等价于古典代换密码，容易被攻破

- 弱点来源于分组长度而非代换结构
- 当分组长度足够大时明文的统计特性将被隐藏，攻击无法成功
- 从实现的角度来看，分组长度很大的可逆代换结构不实际
- 一般地，对n比特的代换结构，密钥的大小是n×2^n比特。如对64比特的分组，密钥大小应是64×2^64=2^70≈10^21比特，因此难以处理。

### SP的定义

**SP网络基于两种最基本的密码学运算：代换与置换**

![](https://feishu.cn/file/An1DbyLnToeTuXxpLrvcYLgbnLZ)

**说明：**

- 密码设计中需要先定义代换集S，而后还需定义解密变换集，即逆代换网络S-1，它以密文y作为输入矢量，其输出为恢复的明文矢量x。
- 要实现全代换网络并不容易。因此实用中常常利用一些简单的基本代换，通过组合实现较复杂的、元素个数较多的代换集。实用密码体制的集合S中的元素个数都远小于(2^n)!。

### S盒

![](https://feishu.cn/file/QW7Obz47YoXfe6xaJU1cfUkmnCg)

**设计准则**

- S盒输出其输入的线性/仿射函数
- 改变S盒的一个输入比特，输出至少有两位发生变化
- 当S盒的任一输入位保持不变，其它5位输入变化时(共有2^5 =32种情况)，输出数字中的0和1的总数近于相等。

## Feistel密码

### 概述

> ❗ - **乘积密码**指顺序地执行两个或多个基本密码系统，使得最后结果的密码强度高于每个基本密码系统产生的结果.
> - **Feistel还提出了实现代换和置换的方法**。其思想实际上是Shannon提出的利用乘积密码实现混淆和扩散思想的具体应用。

**Feistel的参数**

- 分组大小：分组越大则安全性越高，但加密速度就越慢。
- 密钥大小：密钥越长则安全性越高，但加密速度就越慢。
- 轮数：单轮结构远不足以保证安全性，但多轮结构可提供足够的安全性。典型地，轮数取为16。
- 子密钥产生算法：该算法的复杂性越大，则密码分析的困难性就越大。
- 轮函数：轮函数的复杂性越大，密码分析的困难性也越大。

### 结构

**加密**

![](https://feishu.cn/file/N6Fxbi7Q5oICtTxCX3WcfZqGnph)

**解密**

![](https://feishu.cn/file/CqiqbGPdIoRLiQxVNFccOb9hn7M)

![](https://feishu.cn/file/Tu5xb8OoEovBeUxcmbDcUNa8nPd)

**正确性证明**

![](https://feishu.cn/file/JLSUblf4JojqoIxxmDKcLYO1n9d)

![](https://feishu.cn/file/NuvLbh3MFoMoSQxqmk4c8sUOnxv)

## DES算法

### 概述

> 📑 - 分组长度为64Bit
> - 密文长度为64Bit
> - 密钥长度为64Bit,有8Bit奇偶校验，有效长度56Bit
> - 算法主要包括：初始置换IP,16轮迭代的乘积变换，逆初始置换IP^(-1)和16个子密钥生成器

**算法流程图**

![](https://feishu.cn/file/DKQgbKVGco9dfIx8dHLc4LtGn8f)

**置换流程**

![](https://feishu.cn/file/URQHbu2tMoGK7ixaKpUcDYtwnGg)

**置换法则：**

![](https://feishu.cn/file/DOCpbro1DoU4hixc3dicnOdCn6b)

**初始置换IP与逆初始置换**

- 初始置换是将64 bit明文的位置进行置换，得到一个乱序的64 bit明文组。
- 逆初始置换IP-1。将16轮迭代后给出的64 bit组进行置换，得到输出的密文组。输出为阵中元素按行读得的结果。
- IP和IP-1在密码意义上作用不大，它们的作用在于打乱原来输入x的ASCII码字划分的关系。

![](https://feishu.cn/file/PrpCbYK4no9IY3xdPS4c91Lln7d)

### 轮函数与密钥编排

![](https://feishu.cn/file/EyH1bcdO1o9SVfxZArVcF7mlntd)

- 无论f函数如何选取，DES的轮函数是对合变换的复合

![](https://feishu.cn/file/ZMvjbe5tqow9cqxPOMocBhYlnyb)

#### **算法轮结构：**

![](https://feishu.cn/file/WVsRbLRqRodS9xxGBorcvvmwndh)

#### **函数f(R,k)计算过程（使用S盒进行压缩）**

![](https://feishu.cn/file/JR8vbHlHioQ6mnxN5sVcs2xOnlb)

**扩展运算E**

最左边一列是原最左一列减一，最右边一列是原最右一列加一

![](https://feishu.cn/file/QQJUbN63doleRpxgf4Acggkvnxg)

**DES的S盒**

![](https://feishu.cn/file/Uh8IbkJQ3oATSax3a2sclg2snYg)

实际S盒仿射过程：六位数取最高位和最低位转换成十进制行数，中间四位转换为十进制列数，定位S盒元素之后再转换为四位二进制输出

![](https://feishu.cn/file/HoIjbgYtLo3A27xq3BRcs8pSnwg)

**P盒置换**

![](https://feishu.cn/file/XNd4bTp3coasavxr4RccnAz3nyh)

#### 密钥编排

![](https://feishu.cn/file/P9eWbEoLkoxcTqxf7EUcoBWSned)

![](https://feishu.cn/file/UGo1bvCh0oaVIaxjjH2cetY7nfd)

**填充：**给定加密消息的长度是随机的，按64 bit分组时，最后一组消息长度可能不足64 bit。可以填充一些数字，通常用最后1字节作为填充指示符（PI）。它所表示的十进制数字就是填充占有的字节数。数据尾部、填充字符和填充指示符一起作为一组进行加密。

### 安全性

#### 密钥安全性

**互补性**

![](https://feishu.cn/file/QeP4bBPDJo9W4wxOBfPceTDenDc)

![](https://feishu.cn/file/SSbIbRaTxom5WDxSvuscKlSWnLb)

**弱密钥**

![](https://feishu.cn/file/J53tbvONAoIuxExbnIjcGYMEneh)

#### 其它安全问题

**密文与明文、密文与密钥的相关性**

- Meyer[1978]详细研究了DES的输入明文与密文及密钥与密文之间的相关性。表明每个密文比特都是所有明文比特和所有密钥比特的复合函数，并且指出达到这一要求所需的迭代次数至少为5。Konheim[1981]用卡方检验证明，迭代8次后输出和输入就可认为是不相关的了。

**DES的其他攻击方法**

- 目前攻击DES的主要方法有时间-空间权衡攻击、差分攻击、线性攻击和相关密钥攻击等方法，在这些攻击方法中，线性攻击方法是最有效的一种方法。

### 3DES

**概述**

- 如果一个分组密码易受到穷举密钥搜索攻击，那么对同一消息加密多次就有可能增强安全性
- 多重DES就是使用多个密钥利用DES对明文进行多次加密。使用多重DES可以增加密钥量，从而大大提高抵抗穷举密钥搜索攻击的能力
- 多重加密类似于一个有着多个相同密码的级联，但各级密码无需独立，且每级密码既可以是一个分组密码加密函数，也可是相应的解密函数

**双重DES**

![](https://feishu.cn/file/CTXlbzNkRoV6nIxepJgcSAQInmg)

**中间相遇攻击**

![](https://feishu.cn/file/MSTfbJn5NodwFrxJ3UNcCq0vnef)

给定一已知明密文对(x1,y1)，可按下述方法攻击。

- 以密钥k1的所有2^56个可能的取值对此明文x1加密，并将密文z存储在一个表中；
- 从所有可能的2^56个密钥k2中依任意次序选出一个对给定的密文y1解密，并将每次解密结果z在上述表中查找相匹配的值。一旦找到，则可确定出两个密钥k1和k2；
- 以此对密钥k1和k2对另一已知明文密文对(x2, y2)中的明文x2进行加密，如果能得出相应的密文y2就可确定k1和k2是所要找的密钥。

![](https://feishu.cn/file/Dv4KbzOIDoYBjix5Kxec7Uken9d)

**三重DES算法**

三重DES中三个密码组件既可以是一个加密函数，也可以是一个解密函数。当k1=k3时，则称为双密钥三重DES

![](https://feishu.cn/file/YykIb139hoysftxzbOeczmffngf)

![](https://feishu.cn/file/ZWBtb8sR9oOsf5xao3BcAwfKnHc)

> 📌 - 破译它的穷举密钥搜索量为2^112≈5×10^35量级
> - 差分分析破译也要超过10^52量级
> - 此方案仍有足够的安全性

## 分组密码的工作模式

### 概述

分组密码的工作模式：根据不同的数据格式和安全性要求以一个具体的分组密码算法为基础构造一个密码系统。

- 工作模式应当力求简单，有效，易于实现
- 需采用适当的工作模式来隐蔽明文的统计特性，数据格式等
- 降低删除，重放，插入，伪造成功的机会

### 电码本（ECB）模式

![](https://feishu.cn/file/UnDGbkg2ToxwV3xuvPocuPu7nUg)

> 📑 **优点：**
> - 实现简单
> - 明文分组的加密可以并行实施
> **缺点：**
> - 相同明文分组对应相同的密文分组
> - 不能隐藏明文分组的统计和结构规律，故无法抵抗替换共计
> **应用：**
> - 随机数加密保护
> - 单分组明文的加密

**缺陷举例**

![](https://feishu.cn/file/Dhx5bsPrgoNp8mxY8pRcd8KDnid)

### 密码分组链接（CBC）模式

将明文分组和上一次的密文块进行比特异或后再加密。该模式必须选择一个初始向量c0来加密第一块密文

![](https://feishu.cn/file/EKkXbvHUfoObsexDw7Jc6wa4n0d)

> 📑 **CBC模式的特点：**
> - 明文块的统计特性被隐蔽
>
>   - 密文块与当前明文块和以前的明文块与初始向量有关，从而使明文的统计规律在密文中隐藏
> - 有限的错误传播
>
>   - 一个密文块的错误导致两个密文块无法正确解密
> - 自同步功能
>
>   - 密文出现丢块和错块不影响后续密文的解密。若从t块开始密文块正确，则t+1明文块可以被正确求出
> **CBC实现报文完整性：**
> 目的:检查文件在(直接或加密)传输和存储中是否遭到有意或无意的篡改.
> 关键技术:
> - 文件的制造者和检验者共享一个密钥
> - 文件的明文必须具有检验者预先知道的冗余度
> - 文件的制造者用共享密钥对具有约定冗余度的明文用CBC模式加密
> -  文件的检验者用共享密钥对密文解密，并检验约定冗余度是否正确
> 具体实现：
> - 文件的制造者和检验者共享一个密钥
> - 利用明文m产生一个奇偶校验码r的分组
> - 采用CBC对扩充明文(m,r)进行加密，最后一个密文分组就是认证码

**认证码生成**

![](https://feishu.cn/file/Juh3b5i0OoKMYcx6be8cBYhhn1c)

**认证码检测**

![](https://feishu.cn/file/WBPWbNGOIoEVYWxB8Y4cmfXHnpc)

### 密码反馈（CFB）模式

> 📑 若待加密消息需按字符、字节或比特处理时，可采用CFB模式。并称待加密消息按 r 比特处理的CFB模式为 r 比特CFB模式。
> 适用范围:
> - 适用于每次处理 r比特明文块的特定需求的加密情形,能灵活适应数据各格式的需要
> - 例如,数据库加密要求加密时不能改变明文的字节长度,这时就要以明文字节为单位进行加密

![](https://feishu.cn/file/LndXbpFzioshn4xjb5EcYXnUn7b)

> ❗ **CFB模式的特点**
> - 相同明文：和按CBC模式加密一样，改变IV同样会导致相同的明文输入得到不同的加密输出。IV无需保密（虽在某些应用中IV须是不可预测的）。
> - 链接依赖性：类似CBC加密，链接机制致使密文组依赖于当前明文组和其前面的明文组；因此，重排密文组会影响解密。
> - 错误的传播：一个或多个比特错误出现在任一个r比特的密文组中会影响这个组和后继[n/r]个密文组的解密。
> - 错误恢复：CFB和CBC相似，也是自同步的，但它需有 [n/r]个密文组才能还原。

### 输出反馈（OFB）模式

![](https://feishu.cn/file/BTk0bKDM8oiErvxX0u5csbfJnIb)

> 📑 - 相同明文：和CBC及CFB一样，改变IV同样会导致相同的明文输入得到不同的加密输出。
> - 链接依赖性：密钥流是独立于明文的。
> - 错误传播：有一个或多个比特错误的任一密文字符仅会影响该字符的解密， 密文字符的某比特位置出错将致使还原明文的相应位置也出错。
> - 错误恢复：OFB模式能从密文比特错误中得以恢复，但在丢失密文比特后就无法实现自同步了，这是因为丢失密文比特会破坏密钥流的编排。(可以出错，不能丢失)

### 计数器模式

利用固定密钥k对自然数序列1,2,3,…,n, …加密，将得到的密文分组序列看作密钥流序列，按加法密码的方式与明文分组逐位异或的一种方式。利用这种方式可以产生伪随机数序列,其伪随机特性远比计算机产生的随机数的性质好。

![](https://feishu.cn/file/WqLXbHSy4oaHRlxsP4Kc9WAvntg)

> 📑 **CRT的优点**
> - 效率
>
>   - 可并行加密
>   - 预处理
>   - 吞吐量仅受可使用并行数量的限制
> - 加密数据块的随机访问
> - 简单性（只要求实现加密算法）

## AES算法

### 有限域基础

#### 域的定义

![](https://feishu.cn/file/OJWxbPyiao3ar4xh0abcOkSVnrb)

#### 域的举例

![](https://feishu.cn/file/MHQebx8VSoZnCHxSibIcwBOonYc)

![](https://feishu.cn/file/QknpbZA8toaTuhxrGllcOItInGe)

![](https://feishu.cn/file/Xn2yb2IM4oUU5WxBoA1cUl4snLE)

#### AES中的处理单元

AES算法中的处理单元是字节，每个字节可以看做有限域GF(2^8)上的一个元素，分别对应一个次数不超过7的多项式：

![](https://feishu.cn/file/EQidbFtv7o4cY6xbd5sckCjondb)

还可以将每个字节表示为一个十六进制数，即每4比特表示为一个十六进制数，代表较高位的4比特的符号仍在左边。例如，01101011可表示为6B

它们之间的运算为GF(2^8)中的运算

**GF(2^8)的运算法则**

![](https://feishu.cn/file/M2zjbGUsjod2l8xzcwIcnMWhnLd)

![](https://feishu.cn/file/VJYWbHvrcolTqexJGusc1hc1nue)

**GF(2^8)的模多项式运算**

![](https://feishu.cn/file/BvKCbQHuEocPO0xzYNIcFVbrnJd)

![](https://feishu.cn/file/HoxdbzImSoExESxkTPUcrfEPnPg)

- 模x^4+1逆元定理

![](https://feishu.cn/file/NgAibvgtSoRTbTxqd8ecMvjjnTc)

![](https://feishu.cn/file/LU7ibMqWJoLrCvxKTzdc0IXSngh)

用矩阵表示系数即为：

![](https://feishu.cn/file/Wp7WbrKy3oGZhExhifFcwPILnZd)

### AES算法简介

> 📑 **设计思想**
> - 设计结构简单
> - 跨平台保证运行速度快，编码紧凑
> - 抵抗所有已知的攻击
> - Rijndael没有采用Feistel结构，轮函数由3个不同的可逆均匀变换构成的，称为3个层
>
>   - 均匀变换：状态的每个bit都使用相同处理方法
> **轮函数分层**
> - 线性混合层
>
>   - 确保多轮后的**高度扩散**
> - 非线性层
>
>   - 将具有最优的‘最坏情况非线性特性’的S盒并行使用以**确保混淆特性**
> - 密钥加层
>
>   - 单轮子密钥简单的异或到中间状态上**实现一次性掩盖**
> **算法指标**
> - Rijndael明文分组可变：128,192,256比特；AES明文分组固定128比特
> - 密钥长度可变，可独立指定为128,192,256比特
> - 状态：算法中间的结果也需要分组，称之为状态，状态可以用以字节为元素的矩阵阵列表示，该阵列有4行，列数Nb为分组长度除32
> - 种子密钥：以字节为元素的矩阵阵列描述，阵列为4行，列数Nk为密钥长度除32

**轮数对应关系**

![](https://feishu.cn/file/IJjkbezLcoHN4lxx0Ihcisaonzf)

**状态密钥阵列**

![](https://feishu.cn/file/QkF5bI1r4ovaQZxrgalcwVhunvh)

**算法流程图**

![](https://feishu.cn/file/N2tTbJ9wioAltlxpLjYcavNunzf)

### AES的轮函数

#### 字节代换

非线性代换，独立地对状态的每个字节进行，并且代换表(S盒)可逆，记为ByteSub(State),分两步：

- 字节作为GF(2^8)上的元素求逆
- 将字节做GF(2)上的仿射变换

$$y = \Alpha x^{-1} + B$$

其中A是GF(2)上的8x8可逆矩阵，B是GF(2)上的八位列向量

![](https://feishu.cn/file/LrJXbq6ztoOLJLxs2bfcKYRCnSd)

#### AES的S盒

![](https://feishu.cn/file/KBv3bfoxmoloFsxAYr6cqUH0nCd)

#### 逆字节代换

逆字节替代变换是字节替代变换的逆变换，在状态的每个字节上应用逆S盒

- 这是通过应用字节替代变换中的仿射变换的逆变换，再对所得结果应用有限域的乘法逆运算得到的

$$y=(A^{-1}(x-B))^{-1}$$

![](https://feishu.cn/file/Tx2UbtINso0OGoxgzafcWfbmnOH)

#### 字节代换示意图

上述S盒对状态的所有字节的变换称为ByteSub(State)

![](https://feishu.cn/file/H3kUbHZECoFiHuxnzCmcomJEnU0)

- 行移位：状态阵列各行进行循环移位，不同行的移位量不同

  - 0行：不动
  - 1行：循环左移C1字节
  - 2行：循环左移C2字节
  - 3行：循环左移C3字节
  - 记为：ShiftRow(State)
- 逆行移位变换是行移位变换的逆变换

  - 它对状态的每一行进行循环右移，
  - 第0行保持不变
  - 第1行循环右移C1个字节
  - 第2行循环右移C2个字节
  - 第3行循环右移C3个字节

![](https://feishu.cn/file/TZUGbi8rno68CqxoNuucRoGGnyc)

![](https://feishu.cn/file/Tnl2bRR4CokELXxHBzrcGWmjndg)

#### 列混淆

- 将每列视为GF(28)上多项式，与固定的多项式c(x)进行模x^4+1乘法，记为⊗,要求c(x)模x^4+1可逆。
- 表示为MixColumn(State)

$$c(x)=′03′x^3+′01′x^2+′01′x+′02′$$

- 逆列混淆变换是列混淆变换的逆
- 它将状态矩阵中的每一列视为系数在GF(2^8)上的次数小于4的多项式与同一个固定的多项式 d(x)相乘。 d(x)满足：

$$(‘03’x3+‘01’x2+‘01’x+‘02’)⊗d(x)=‘01’$$

可得：

$$d(x)=‘0B’x^3+‘0D’x^2+‘09’x+‘0E’$$

![](https://feishu.cn/file/GfRmbVsOaowWdLxyELicGKe1ngj)

![](https://feishu.cn/file/OkB3bqcfio8cBDxdxNocxf1XnSg)

![](https://feishu.cn/file/YnfTbiRuAoUdbKxOr1dcpo4enjg)

#### 轮密钥加

- 轮密钥与状态进行逐比特异或。
- 轮密钥由种子密钥通过密钥编排算法得到
- 轮密钥长度与分组长度相同
- 表示为AddRoundKey(State,RoundKey)

## AES的密钥编排和伪代码

### 密钥编排

密钥编排指从种子密钥得到轮密钥的过程，它由密钥扩展和轮密钥选取两部分组成。其基本原则如下：

- 轮密钥的总比特数等于分组长度乘以(轮数加1)；例如要将128比特的明文经过10轮的加密，则总共需要（10+1）\*128=1408比特的密钥。
- 扩展：种子密钥被扩展成为扩展密钥；
- 选取：轮密钥从扩展密钥中取，其中第1轮轮密钥取扩展密钥的前Nb个字，第2轮轮密钥取接下来的Nb个字，如此下去。

```C++
KeyExpansion (byteKey[4*Nk] , W[Nb*(Nr+1)])//Nk>6
{
    for (i =0; i < Nk; i ++)
        W[i]=(Key[4* i],Key[4* i +1],Key[4* i +2],Key[4* i +3] );//前4*Nk个个字节为种子密钥
    for (i =Nk; i <Nb*(Nr+1); i ++)
    {
        temp=W[i-1];
        if (i % Nk= =0)
                temp=SubByte (RotByte (temp)) ^ Rcon[i /Nk];//W[i-1]与W[i-Nk]的异或
        W[i]=W[i-Nk] ^ temp;
    }
}
```

**密钥扩展图示**

![](https://feishu.cn/file/WF0abRkxuofGoFx0CmYc1eJfnAg)

![](https://feishu.cn/file/FL3jbFhEaoxdSQxdH1rcKycEnxe)

```C++
KeyExpansion (byte  Key[4*Nk] , W[Nb*(Nr+1)])//Nk>6
{
    for (i=0; i < Nk; i ++)
        W[i]=(Key[4* i], Key[4* i +1], Key[4* i +2], Key[4* i +3] );
    for (i =Nk; i <Nb*(Nr+1); i ++)
    {
        temp=W[i -1];
        if (i % Nk= =0)
                temp=SubByte (RotByte (temp))^Rcon[i /Nk];
        else if (i % Nk==4)
                temp=SubByte (temp);
        W[i]=W[i - Nk]^ temp;
    }
}
//Nk>6与Nk≤6的密钥扩展算法的区别在于：当i-4为Nk的整数倍时，须先将前一个字W[i-1]经过SubByte变换（S盒）
```

### 轮常数

以上两个算法中，Rcon[i/Nk] 为轮常数，其值与Nk无关，定义为（字节用十六进制表示，同时理解为GF(2^8)上的元素）：

$$Rcon [i]=(RC[i], ‘00’, ‘00’, ‘00’)$$

其中RC[i] 是GF(28) 中值为xi-1的元素，因此

- RC[1] =1(即‘01’)
- RC[i] = x(即‘02’)·RC[i-1]= xi-1

### 轮密钥选取

![](https://feishu.cn/file/NlZ8bu75Go874AxjwCAcOSAMnsg)

## SM4

### 概论

- SM4是一个分组密码算法，分组长度和密钥长度均为128bit。加密算法和密钥拓展算法都采用32轮非线性迭代架构
- 解密算法与加密算法结构相同，轮密钥使用顺序相反。解密轮密钥是加密轮密钥的逆序。

**术语说明**

![](https://feishu.cn/file/CBb8bZEV8oZjzKxeGn6c1BUBnjf)

### 算法结构

![](https://feishu.cn/file/YVJdbKltionSRrxOduhcsnlWneJ)

**轮函数**

![](https://feishu.cn/file/UVFubCFfUorzK1x8VBYcJ5YBnVb)

![](https://feishu.cn/file/FFXSbTOGwoQeiox2vR1cASSknLh)

**S盒**

![](https://feishu.cn/file/GJfBb1PwfoAkNSxV0vDctLuznnf)

非线性变换τ中所使用的S盒是一个具有很好密码学特性的、由8比特输入产生8比特输出的置换。

在设计原理上，SMS4比AES的S盒设计多了一个仿射变换，即：

$$y=A(Ax+B)^{−1}+B$$

SMS4有很高的灵活性，所采用的S盒可以灵活地被替换，以应对突发性的安全威胁。

**加解密算法**

![](https://feishu.cn/file/TJV6bilHyoT89yx3fu8cp8RbnPW)

![](https://feishu.cn/file/AgD0bwdp6ovYzux1Vgdc6T6Mnne)

**密钥扩展**

![](https://feishu.cn/file/XacwbNvl4oa8HzxR92PcOApinMd)

![](https://feishu.cn/file/Wd8qbcRPZo4dtDx257hcyUMBnrc)

![](https://feishu.cn/file/W0yEb7QJ4ogGJ0xi8iucMJudnuf)

# 第三章 流密码

## 基本概念

### 一次一密算法

> 📑 明文：x=x0 x1 x2…
> 密钥：k=k0 k1 k2 …
> 密文：y=y0 y1 y2 …
> 加密函数：yi=xi+ki(mod26)
> 解密函数：xi=yi-ki(mod26)
> **注：密钥为随机产生的，而且只使用一次**
> - 优点：
>
>   - 密钥随机产生仅使用一次
>   - 无条件安全
>   - 加法运算的效率比较高
> - 缺点：
>
>   - 密钥长度需与明文一样长，导致密钥共享困难

### 流密码的定义

![](https://feishu.cn/file/Pkj4bwb5doCdZyx006hczBjenZc)

![](https://feishu.cn/file/PKJBbR569oKk4Nxx1XuclZbAn5d)

### 同步流密码

- 内部记忆元件独立于明文字符
- 由于内部记忆元件与明文字符无关，所以**密文字符也不依赖于此前的明文字符**。因此可将同步欧米妈的加密器分成密钥流产生器和加密变换器两部分

![](https://feishu.cn/file/F9TcbN3kMoMTruxdI3Fc42l5nSb)

- 二元加法流密码是目前最为常用的流密码体制，其加密变换可表示为yi=zi ⊕xi

**流密码的需求**

- 一次一密密码是加法流密码的原型

  - 如果密钥用作滚动密钥流，则加法流密码就退化成一次一密密码。
- 密码设计者的最大愿望是设计出一个滚动密钥生成器，使得密钥经其扩展成的密钥流序列具有如下性质：

  - 极大的周期
  - 良好的统计特性
  - 抗线性分析

## 有限状态自动机

### 概述

有限状态自动机是具有离散输入和输出的一种数学模型，由以下三部分组成：

![](https://feishu.cn/file/OHXobSfaNokHbfxsEsocwheznyg)

![](https://feishu.cn/file/AHCjbF0HHoDPO0xoTAacmhtrnye)

![](https://feishu.cn/file/DNmfbI8IzowCuPxbtR3cetrVnxc)

### 密钥流产生器

定义：**参数为k的有限状态自动机**

- 由输出符号集$Z$,状态集 $\Sigma$，两个函数 $\phi$, $\Psi$和初始状态 $\sigma_0$组成
- 状态转移函数： $\phi:\sigma_0 \longrightarrow \sigma_{i+1}$

![](https://feishu.cn/file/GzXXbzvXvo52yAxGbEWcygJwnnc)

**密钥流生成器的关键**

- 找出适当的状态转移函数 $\phi$和输出函数 $\Psi$，使得输出序列满足密钥流序列对应的随机性条件，且在设备上是节省和容易实现的
- 一般采用线性的 $\phi$和非线性的 $\Psi$

![](https://feishu.cn/file/CtK9bgfkRoyGKjxDIusckeuvnkd)

## 二元序列的伪随机性

### 二元序列定义与性质

**GF(2)上的一个无限序列** $\mathop a \limits_{\rightarrow}  = (a_1,a_2,……,a_n)$称为二元序列，其中 $a_i ∈ GF(2)$

- 周期，对于二元序列 $\mathop a \limits_{\rightarrow}$，如果存在正整数l使得对于一切正整数k都有 $a_k = a_{k+l}$，则称其是周期的，满足上述条件的**最小正整数**称为周期，记为 $p(\mathop a \limits_{\rightarrow})$

**周期的性质**

- 设GF(2)上的一个无线序列 $\mathop a \limits_{\rightarrow}  = (a_1,a_2,……,a_n)$是周期为 $p(\mathop a \limits_{\rightarrow})$的二元序列，并设正整数 $l$对任何非负整数 $k$都有 $a_k = a_{k+l}$，则一定有 $p(\mathop a \limits_{\rightarrow})|l$

![](https://feishu.cn/file/DBapbHQJdoesIix5diLccJFgncd)

- 游程：设 $\mathop a \limits_{\rightarrow}$是GF(2)上周期为 $p(\mathop a \limits_{\rightarrow})$的周期序列。将 $\mathop a \limits_{\rightarrow}$上的一个周期

 $(a_1,a_2,……,a_{p(\mathop a \limits_{\rightarrow})})$依次排列在一个圆周上首尾相连，这个圆周上形如

0111...1110或者1000...0001的一连串两两相邻的项称为一个1游程或0游程，其中相同位的长度为游程的长度。

### 自相关函数

GF(2)上周期为T的序列 $\{{a_i}\}$的自相关函数为：

$$R(t)=\sum_{k=1}^{T}(-1)^{a_{k}}(-1)^{a_{k+t}}, 0 \leq t \leq T-1$$

当t=0时R(t)=T;当t≠0时，R(t)为异相自相关函数

### 伪随机序列

**Golomb伪随机公设**

- 在序列的一个周期内，0与1的个数相差最多1

  - 在一个周期内0与1出现概率基本相同
- 在序列的一个周期内长为i的占总游程数的 $1/2^{i}$，且在等长的游程中0游程个数与1游程个数相同

  - 每个位置上0与1的出现概率相同
- 异相自相关函数是一个常数

  - 对序列进行平移操作无法得到额外信息

**伪随机序列定义**

设 $(a_1,a_2,……,a_{p(\mathop a \limits_{\rightarrow})},……)$是GF(2)上一个周期等于 $p(\mathop a \limits_{\rightarrow})$的周期序列。

如果对于一切 $t \not \equiv 0(\bmod p(\mathop a \limits_{\rightarrow}))$,有**R(t)=-1**，则称该序列为伪随机序列。

**伪随机序列还应满足的条件**

![](https://feishu.cn/file/GuWmbXY48oWawNx5KRbcnIbmnZg)

## 反馈移位寄存器

### 反馈移位寄存器

![](https://feishu.cn/file/VIDnbOG1qomqVmxqpu6cIcMEn9d)

- 在任意时刻，这些级的内容构成该反馈移位寄存器的状态，每一个状态对应GF(2)上的n维向量，共有 $2^n$种可能状态，用 $(a_1,a_2,...a_n)$表示。
- **反馈函数**

  - 初始状态由用户确定
  - 反馈函数 $f(a_1,a_2,...a_n)$是n元布尔函数，自变量应变量只能取0和1
  - 函数运算有逻辑与，或，补等

![](https://feishu.cn/file/TSkYb3aRvom9STxa7SRc3LJvnfc)

### 线性反馈移位寄存器（LSFR）

### 定义

![](https://feishu.cn/file/W16obzo9VoPecfxpX2ccNk8anqd)

**LFER举例**

![](https://feishu.cn/file/DgWobQdCeoQjMGxqReIcXONCnhe)

### LFER的性质

- 给定密钥流 $\{ a_i \} =a_1,a_2,a_3,...,a_n,...$ ，如果存在整数r，使得对于任意 $a_i$，都有 $a_{i+r} = a_{i}$，则称 r为该密钥流的一个周期，称满足 $a_{i+r} = a_{i}$的最小正整数为该密钥流的最小周期或简称**周期**。
- 一般假定 $c_1,c_2,...,c_n$中至少有一个非零，否则 $f(a_1,a_2,...a_n)=0$
- LSFR输出序列的性质：完全由反馈函数决定

  - n级LSFR状态数：最多 $2^n$个
  - n级LSFR状态周期： $\leq 2^n-1$
  - 输出序列的周期=状态周期
  - **选择合适的反馈函数可使序列的周期达到最大值2n-1 ，周期达到最大值的序列称为m序列。**

![](https://feishu.cn/file/MCpabm7KHojVq6xhSVdch91gnBb)

## m-序列

### 前置概念

#### LSFR特征多项式

![](https://feishu.cn/file/FzfibnSLyolzgfx3OqicNINFnMg)

#### 生成函数

给定序列 $\{ a_i \}$,幂级数 $A(x) = \sum_{i=1}^{\infty}a_ix^{i-1}$为该序列的生成函数

#### **定义G(p(x))**

根据初始状态不同，递推关系生成的非恒0序列有 $2^n-1$个，这些序列的全体为  $G(p(x))$

### 定理

#### 定理1

- 该定理表示了**生成函数与特征多项式的关系（特征多项式有线性反馈移位寄存器唯一决定）**

设 $p(x)=c_1x+..+c_{n-1}x^{n-1}+c_nx^n$是GF(2)上的多项式， $G(p(x))$中任一序列的生成函数A(x)满足

$$A(x)=\frac{\phi(x)}{p(x)}$$

其中， $\phi(x)=\sum_{i=1}^{n}c_{n-1}x^{n-1}\sum_{j=1}^{i}a_jx^{j-1}$

**证明：**

![](https://feishu.cn/file/EzsGbY0LtoxE6Sx6ISvcdyybnWf)

-  $\phi(x)$的次数最大可能是n-1
- 因此 $\phi(x)$表达式共有n个系数，从而有 $2^n-1$个不同的非0表达式并且由初始状态完全确定
- 这样每一个初始状态对应不同的序列，而每一条序列的生成函数A(x)唯一确定一个 $\phi(x)$，共有 $2^n-1$个初始状态
- 所以初始状态， $\phi(x),G(p(x))$中的序列 $\{ a_i \}$三者一一对应

#### 定理2

- **不同特征多项式的关系，与它们所确定的序列集的关系**

$p(x)|q(x)$的充要条件是 $G(p(x))\subseteq G(q(x))$

**证明：**

![](https://feishu.cn/file/FGMlbT2TxotjS1xH7Ojcrg6Knxg)

#### 定理3

- **特征多项式决定了它的阶（周期）**&**序列的周期与特征多项式的阶的关系**
- 设p(x)是GF(2)上的多项式，使得 $p(x)|(x^p-1)$成立的最小正整数p称为p(x)的**周期或阶**

若序列 $\{a_i\}$的特征多项式p(x)定义在GF(2)上，p是p(x)的周期，则 $\{a_i\}$的周期 $r|p$.

- LSFR输出序列的周期r不依赖于初始条件而依赖于特征多项式

**证明：**

![](https://feishu.cn/file/KdjobsZ49oj9eEx7BIYcOEjcn8b)

#### 定理4 不可约多项式

- **特殊的特征多项式（不可约），序列的周期与特征多项式的阶的关系**

设p(x)是n次不可约多项式，周期为m，序列 $\{a_i\}∈G(p(x))$，则 $\{a_i\}$的周期为m。

![](https://feishu.cn/file/Sio8b0EIHolKZrxjZiLczA0nnHe)

$$A(x)=\frac{a_1+a_2x+\cdots+a_rx^{r-1}}{x^r-1}=\frac{\phi(x)}{p(x)}\\p(x)(a_1+a_2x+\cdots+a_rx^{r-1})=\phi(x)(x^r-1)\\p(x)\mid\phi(x)(x^r-1)\\\gcd(\:p(x),\phi(x))=1\\\because p(x)\mid(x^r-1), \therefore m\leq r,\therefore m=r$$

### m-序列的必要产生条件（定理5）

**n级LFSR产生的序列有最大周期 $2^n-1$的必要条件是其特征多项式为不可约的**

- n级LFSR产生的序列周期最大为 $2^n-1$，特征多项式为 $p(x)$，则 $G(p(x))$中所有序列周期均为 $2^n-1$

![](https://feishu.cn/file/XjP2b4IjpoA36Jxp5O6cpt1tnHg)

- 该定理的逆不成立，LSFR特征多项式为不可约多项式时其输出序列不一定为m-序列
- 反例：

![](https://feishu.cn/file/A1mWbDviJo86BWx13zfc5OEanB5)

### m-序列产生的充要条件

#### 本原多项式

若n次不可约多项式 $p(x)$的阶为 $2^n-1$，则称 $p(x)$是n次本原多项式

#### m-序列产生的充要条件（定理6）

设 $\{a_i\} ∈G(p(x))$， $\{a_i\}$为m-序列的充要条件是p(x)为**本原多项式**

**证明：**

- 若p(x)是本原多项式，则p(x)阶为 $2^n-1$,所以 $\{a_i\}$的阶也为 $2^n-1$，所以其为m-序列
- 如果 $\{a_i\}$为m-序列，则其周期为 $2^n-1$，所以p(x)是不可约的（**m序列必要条件**）。又（**定理3**） $\{a_i\}$的周期整除p(x)的阶，又p（x）的阶不超过 $2^n-1$，所以p(x)的阶就是 $2^n-1$，p(x)是本原多项式
- 对于任意的正整数n，至少存在一个n次本原多项式。所以对于任意的n级LFSR，至少存在一种连接方式使其输出序列为m序列

**举例**

![](https://feishu.cn/file/GnOvbspvjodDK6xlaY3cpKmLnNd)

### m-序列的随机性（定理7）

GF(2)上长为n的m-序列有以下性质：

- 在一个周期内，0和1的出现次数分别为 $2^{n-1}-1$和 $2^{n-1}$
- 在一个周期内总游程数为 $2^{n-1}$；对 $1\leq i \leq n-2$,长为i的游程有 $2^{n+1}$个，且0和1游程各一半；长为n-1的0游程有一个，长为n的1游程有一个。
- $\{a_i\}$的自相关函数为：

$$R(\tau)=\left\{\begin{array}{ll}1,&\tau=0\\-\frac{1}{2^n-1},&0<\tau\leq2^n-2\end{array}\right.$$

**证明：**

- 性质1

![](https://feishu.cn/file/UYGsb4YRboY3MuxD11ncLzXAnTe)

- 性质2

![](https://feishu.cn/file/B9Dzb6w1aojGEkxndugcJr1UnMe)

![](https://feishu.cn/file/R9fsbtxDXo0mL3xWtPbcwnTqnmc)

![](https://feishu.cn/file/HKFibTheZo2Vyqxvp9VcPTPzngh)

- 性质3

![](https://feishu.cn/file/V3x5b4uGWof1cMxSOETcwuvBndd)

## m-序列的安全性

- 寻找m序列的递推关系式。

  - 已知一段序列，如果知道其反馈多项式，就可以将**其后的序列**依次求出
  - 已知序列能否获得相应的**反馈多项式(或线性递推式)**呢？

    - 解方程方法——已知序列{ai}是由n 级线性移存器产生的，并且知道{ai}的**连续2n**位，可用解线性方程组的方法得到反馈多项式
    - 线性反馈移位寄存器综合解——Berlekamp-Massey算法
- 例题

![](https://feishu.cn/file/B78vbvDlNoZiBDxxImJcqOcjnae)

### 线性反馈移位寄存器综合

LSFR在设计时需要考虑以下两个问题：

- 如何利用级数尽量短的LSFR产生周期大随机性能强的序列

  -  这是从密钥生成角度考虑，用最小的代价产生尽可能好的、参与密码变换的序列。
- 当已知一个长为N序列a时，如何构造一个级数尽可能小的LFSR来产生它。

  -  这是从密码分析角度来考虑，要想用线性方法重构密钥序列所必须付出的最小代价。

#### 线性综合解

N是一个正整数, $a^{(N)}=a_0a_1...a_{N-1}$是有限域 $F_q$上一个长度为N的序列， $f_N(x)$是一个能够产生该序列且阶数最小的线性移位寄存器的联接多项式， $l_N$是该线性反馈移位寄存器的阶数（也称为线性复杂度）。我们称二元组 $(f_N(x),l_N)$是 $a^{(N)}$的线性综合解。

- 0阶线性移位寄存器的联接多项式为 $f(x) = 1,l_N =0$，且长度为 $n(\leq N)$的0序列0000……0由0阶的线性移位寄存器产生

![](https://feishu.cn/file/QSI1b1irwoFcGmxzfowcCTe3nXd)

### ~~B-M算法 （不考）~~

https://blog.csdn.net/weixin_46395886/article/details/112356601

## 非线性序列

密钥流生成器可分解为驱动子系统和非线性组合子系统，如图所示

- 驱动子系统常用一个或多个线性反馈移位寄存器来实现
- 非线性组合子系统用非线性组合函数F来实现
- 为了使密钥流生成器输出的二元序列尽可能复杂，也应保证其周期尽可能大、线性复杂度和不可预测性尽可能高

![](https://feishu.cn/file/JLuDbTeuUoVnMzxHUBHcl5Xzn3g)

### Geffe序列生成器

Geffe序列生成器由3个LFSR组成，其中LFSR2作为控制生成器使用，如图所示

- LSFR2输出1时，LSFR2与1相连接
- LSFR2输出0时，LSFR2与3相连接

![](https://feishu.cn/file/AMPdbFZL4o396JxYkqHcLKWBnBR)

![](https://feishu.cn/file/PuqVbuGgroNM8lxzZ2gcuXqUnKb)

### J-K触发器

![](https://feishu.cn/file/PFWYbqRKIotuETxLLxSc7O58ndf)

![](https://feishu.cn/file/Ot5nbsvE0oJO4MxAh0XckCy0nnW)

- 如果知道{ck}中相邻位的值ck-1和ck，就可以推断出ak和bk中的一个。而一旦知道足够多的这类信息，就可通过密码分析的方法得到序列{ak}和{bk}。
- 为了克服上述缺点，Pless提出了由多个J-K触发器序列驱动的多路复合序列方案，称为Pless生成器。

### Pless生成器

![](https://feishu.cn/file/HUuFbINfMoW8xpxhAOQcrsa8nZg)

### 钟控序列生成器

钟控序列最基本的模型是用一个LFSR控制另外一个LFSR的移位时钟脉冲，如图所示，一个最简单钟控序列生成器

![](https://feishu.cn/file/MmNwb3GvEoH3A4x29bKcrklenKh)

- 假设LFSR1和LFSR2分别输出序列{ak}和{bk}，其周期分别为p1和p2。
- 当LFSR1输出1时，移位时钟脉冲通过与门使LFSR2进行一次移位，从而生成下一位。
- 当LFSR1输出0时，移位时钟脉冲无法通过与门影响LFSR2。因此LFSR2重复输出前一位。

#### 钟控序列的周期

![](https://feishu.cn/file/TZOHbuWOZo3UDjxPkJHcfgxonvb)

![](https://feishu.cn/file/K0znbJtQMo91xaxLaWmcCYJTnGc)

#### 钟控序列的时间复杂度

![](https://feishu.cn/file/WIAYbgBXioUdo1x2qwhcg26ynFb)

#### 钟控序列的例子

![](https://feishu.cn/file/H2p2bkhC5oI1ahxoSpzcUqNznib)

![](https://feishu.cn/file/ElWXbVTHvoViiLxEsWdcYVYNnAe)

![](https://feishu.cn/file/V3asbOPLroWBjWxoKAocEnftnee)

# 第四章 公钥密码

## 概述

**定义：**每个用户生成一个密钥对:一个公钥pk和一个对应的私钥 sk，公钥将在系统内被公开，私钥由用户本人安全保管

- 私钥由用户本人使用，而公钥则由系统中其他用户使用
- 公钥密码体制也被称为**非对称密码体制**

![](https://feishu.cn/file/CkuKbA4Czo4h95x57Wecwxgtnih)

**公钥密码的作用：**

- 公钥加密

  - 任何人可用公钥加密消息，私钥拥有者可以解密
- 数字签名

  - 私钥拥有者生成数字签名，其余人可用公钥进行验证
  - 签名时可将公钥加密算法逆用来实现，也可单独设计公钥签名算法
- 密钥分配

  - 用于交换秘密信息，常用于协商对称加密算法的密钥
  - 可采用公钥加密的算法实现密钥分配
  - 也可使用单独设计的密钥交换算法，如DH密钥交换协议实现密钥分配

**公钥密码的优势：**

- 密钥分发：公钥采用公开的（认证）信道进行传输
- 密钥管理：在用户N个用户的系统中，每个用户只需安全保管自己的私钥和N-1个其他用户的公钥。整个系统仅仅需要维护N个公钥
- 系统开放：没有预先建立关系的用户也可以通过对方的公钥建立安全通信

**公钥密码的需求：**

![](https://feishu.cn/file/T9MSbCxWuo2sMuxVHECcYnqbnwg)

## 公钥密码理论基础

### 陷门函数

陷门函数是一种在一个方向上很容易计算，但在没有特殊信息的情况下很难在相反方向上计算（**寻找它的逆**）的函数，称为“陷门”。

![](https://feishu.cn/file/XKkNbwuzKo2DYkxtKetcQhcjngg)

### 时间复杂度（O记号）

![](https://feishu.cn/file/OArYbAkrXoa1Ksx0YcUcEHx1npg)

### P和NP问题

![](https://feishu.cn/file/JqFAb3xstonODzxnWH7cb2I8nDC)

![](https://feishu.cn/file/C8kzbagwToJbTExvwQkcSli3nBg)

### 数学困难问题

![](https://feishu.cn/file/QTpgbgk6No5Pi2x8WMlcMgBqnie)

![](https://feishu.cn/file/Oi4QbHiGLoQFS7xxJKncnIcqnde)

![](https://feishu.cn/file/JDLob0EmOorNvkx828PcCmvVndh)

![](https://feishu.cn/file/GMTrbeRfpoxez0xU9eOcHZeznMe)

![](https://feishu.cn/file/Tze4bMNuxomfL5xRQc9cm8eJnFg)

## RSA

![](https://feishu.cn/file/GNgkbg3Q3ocWpyxbIopcgBoHnfg)

![](https://feishu.cn/file/WqhDb0ZWroNmKvxjkhocUqscn7g)

### RSA证明

### RSA中的计算问题

- **加解密过程简化**：RSA的加密、解密过程都为求一个整数的整数次幂，再取模。如果按其含义直接计算，则中间结果非常大，有可能超出计算机所允许的整数取值 范围。而用模运算的性质可简化中间复杂度：

  - $(a * b) mod n =[(a mod n)*(b mod n)]mod n$
- **快速指数算法：**

- **RSA密钥产生**

  - 大素数p,q的选取：**Miller-Rabin算法**
  - e的选取和d的计算：选取满足 $1 < e <\phi(n)$和 $gcd(\phi(n),e)=1$的e,并计算满足 $d * e \equiv 1 (mod \phi(n) )$的d,该过程使用**推广Euclid算法**

### 素性检验

**定义：**素性检验是指对给定的数检验其是否为素数

**引理1：如果p为大于2的素数，则方程** $x^2 \equiv 1 (mod p)$**的解只有1和-1**

![](https://feishu.cn/file/Ct7zbsZv9o1gRqxsztkclvg8nuh)

- 引理的逆否命题为：**如果方程** $x^2 \equiv 1 (mod p)$**有非正负1的其它解，则p不是素数**

**引理2（费马小定理）：**如果p为素数，a为正整数且 $gcd(a,p)=1$，则 $a^{(p-1)} \equiv 1 mod p$

![](https://feishu.cn/file/VAzwbj0isoqxjTxvRBOcyxxgnsd)

**Miller-Rabin素性检测法**

![](https://feishu.cn/file/Yms2biiH8oOE9JxZ5DTcIFiQnob)

### RSA的安全性

RSA的安全性基于大整数分解的困难性。

- 证明：直接确定 $\phi(n) $等价于分解n

![](https://feishu.cn/file/OIZ6bgucCowwi2xULgtcvuYwnyd)

- 对P和Q提出的要求

  - p和q差值要大

  ![](https://feishu.cn/file/DQZabCvQRoFw0BxDjQzcYw3WnHc)

  - p-1和q-1都应该有大素因子

  ![](https://feishu.cn/file/KEMhbjEm7oct35xGqGTcEDfynEp)

  ![](https://feishu.cn/file/YimWbhSzyoZQFWxBlAPciePFnWc)

### 对RSA的攻击

#### 共模攻击

![](https://feishu.cn/file/ITB4bdtlros5tFxUbUtcuCIznXc)

#### 低指数攻击

![](https://feishu.cn/file/EmAAbzDnRoXfJ6xRvz8c2TPPn4e)

#### 选择密文攻击

**RSA是确定性的加密算法, 不能抵御选择密文攻击。**

![](https://feishu.cn/file/VQBlbd8WloGQ9CxqwJXcaH23nyf)

**不可识别性**

![](https://feishu.cn/file/MfJ7bk4qIo535zx4OlBc2T1Fn6e)

- 攻击者选择两个明文 `m0` 和 `m1`。加密系统随机选择一个比特 `b`，然后使用公钥 `pk` 加密 `mb` （`b` 为 0 则为 `m0`，为 1 则为 `m1`），生成密文 `ct`。
- 攻击者可以向解密机发送密文 `cti` 进行解密（除了挑战密文 `ct` 之外的任意密文）。解密机返回对应的明文 `mi`。
- 基于解密查询的结果以及其它可用信息，攻击者尝试猜测 `b` 的值，记为 `b'`。

#### 唯密文攻击的安全性

![](https://feishu.cn/file/YjQkbcSJ0oYLsqxXw6cczJkAnOh)

- 攻击者只知道公钥 `pk` 和密文 `ct`，他们的目标是恢复出原始消息 `m`。
- 攻击者尝试通过某种方式（通常是算法或数学推导）推断出消息 `m*`。

#### 选择明文攻击的不可识别性

![](https://feishu.cn/file/QHjVbt2l4ocEmixGlc0c1uz6n5e)

- 选择一个随机的比特 `b`，它的值是 0 或 1。根据 `b` 的值，从 `m0` 和 `m1` 中选择一个消息 `mb` 进行加密。使用公钥 `pk` 对选定的消息 `mb` 进行加密，得到密文 `ct`。
- 攻击者接收到密文 `ct`，但他们不知道 `b` 的值。他们的目标是确定 `ct` 是基于 `m0` 还是 `m1` 加密得到的。攻击者尝试推断出 `b` 的值，我们记这个推断值为 `b'`。
- 如果攻击者无法准确地推断出`b`的值（即`b' ≠ b`的概率高），则说明加密算法具有良好的不可区分性属性。如果`b' = b`仅仅是随机猜测的结果（即正确猜测的概率为50%），这也说明密文之间的不可区分性。

## Diffle-Hellman密钥交换

![](https://feishu.cn/file/S1hFbhGNmoBvx2xa81wcJ7g9n7X)

- 原根的定义：

  ![](https://feishu.cn/file/IhzubFVj0o0h3yx84EIcc2EknTd)

## El Gamal密码体制

![](https://feishu.cn/file/CPnObrRyeoHuFvxUfrFcph9jnGc)

- ElGamal的特点

  - 安全性基于有限域上的离散对数的难解性
  - 加密算法是概率算法
  - 不能抵御选择密文攻击（作业）
  - 存在密文扩张
- 安全性需求

  ![](https://feishu.cn/file/PBntbhyQgoyy1pxFD86c2T9knng)

# 第五章 哈希函数

## 消息认证码(MAC)

> 📌 - 抗击被动攻击：加密；抗击主动攻击：消息认证
> - **消息认证的定义：消息认证是一个过程，用以验证接收消息的真实与完整性，同时还用于验证消息的顺序性与时间性**
> - 消息认证机制需要产生认证符
>
>   - 认证符的产生方法：消息认证码和杂凑函数

- **定义：指消息被一密钥控制的公开函数作用后产生的、用作认证符的、 固定长度的数值, 或称为密码校验和。**

  - $M \| C_{K}(M)$
  - 此时需要通信双方A和B共享一密钥K
  - 如果仅收发双方知道K且接收方计算的MAC与接收的MAC一致则可以实现以下功能：

    - 接收方相信发送方发来的消息未被篡改。
    - 接收方相信发送方不是冒充的
- 性质：MAC函数与加密算法类似，不同之处为MAC函数不必是可逆的

  - 由于消息本身在发送过程中是明文形式，所以这一过程只提 供认证性而未提供保密性

![](https://feishu.cn/file/VScub2V63ofMg6xCWuDc9ZLrnEf)

- MAC函数的需求

  - 消息认证码的穷搜索攻击的代价比使用相同长度密钥的 加密算法的穷搜索攻击还要大。

    - 已知 $M \| C_{K}(M)=MAC$，求K（攻击者可发送假消息给接收方）
    - 有些攻击法不需要寻找产生MAC所使用的密钥

  ![](https://feishu.cn/file/ZBVNbR1tmoT8V9xJxaxcRwwfn4C)

  ![](https://feishu.cn/file/BmAkbqIlkoLIyQxxhOhcJf0On6d)

  ![](https://feishu.cn/file/I0JfbAaDvozr6wxPAKscWq0Rn0j)

## Hash函数

- 定义：将任意长的消息M映射为较短的，固定长度的值H(M)

  - Hash函数也称为哈希函数、散列函数、压缩函数、杂凑函数、指纹函数 等。其函数值H(M)为哈希值、散列值、杂凑码、指纹、消息摘要等。
  - Hash函数H一般是公开的
  - 举例：

    ![](https://feishu.cn/file/XRrobsuuWomPp7xjKYhcOBuJnVb)
- 需求：

  - 函数输入长度任意
  - 函数输出定长
  - 易于在软硬件层面实现
- 安全条件

  - **单向性：**已知x，求H(x)较为容易；但是，已知h，求使得 H(x)=h的x在计算上是不可行的。
  - **弱抗碰撞性**：已知x，找出y(y≠x)使得H(y)=H(x)在计算上是不可 行的。
  - **强抗碰撞性**：找出任意两个不同的输入x、y，使得H(y)=H(x)在 计算上是不可行的。

    ![](https://feishu.cn/file/PAocbnWqZo7ohRxeNcocgrXxnCI)
- 应用场景图解

![](https://feishu.cn/file/Cachbpe4doR6RUx9qlvcU0iunQL)

![](https://feishu.cn/file/NM5ZbNIbXoyyeRxg0EucpCIen3n)

![](https://feishu.cn/file/MudNbLaxwoBp26xLR1jcaYMTnre)

![](https://feishu.cn/file/CtgNbU5MNopEHFxkl2LcfLcgnQg)

![](https://feishu.cn/file/QTSsbdP1ooR8A5xv2uoc7dLDnZc)

![](https://feishu.cn/file/PPfFb973PomruTxySG6ckSdBnQf)

## 生日攻击

### 第一类生日攻击

- 已知杂凑函数H有n个可能输出，H(x)是一个特定的输出，如果对H随即取k个输入，则至少有一个输入y使得H(y)=H(x)概率为0.5时，k有多大？
- 以后为叙述方便，称对杂凑函数H寻找上述y的攻击为第Ⅰ类生日攻击。

![](https://feishu.cn/file/X6uBbJbBnoqmUpxfUWScUAjbnlf)

### 生日悖论

- 在K人中至少两个人生日相同的概率大于0.5时，k至少多大？

  - 设有k个整数项，每一项都在1到n之间等可能地取值。P(n, k)：k 个整数项中至少有两个取值相同的概率
  - 原命题等价为：使得P(365,k)≥0.5的最小k。
  - Q(365, k) ：k个数据项中任意两个取值都不同的概率

  ![](https://feishu.cn/file/X8cjbNrF1oNz8XxS26zc12xxnQb)
- 生日悖论的推广

  - 已知一个在1到n之间均匀分布的整数型随机变量，若该变量的k个 取值中至少有两个取值相同的概率大于0.5，则k至少多大？

  ![](https://feishu.cn/file/EDfObeHU3ocwq7xP7S7ciqGXntb)

### 第二类生日攻击

- 定义：寻找函数H的具有相同输出的两个任意输入的攻击方式

![](https://feishu.cn/file/AarUbuUkJoaDlRxnGQPc8R26nIe)

### 安全应用

输出长度与碰撞

- 这种生日攻击给出了消息摘要长度的下界，一个40比特的消息 摘要非常不安全的。
- 通常建议消息摘要的最小可接受的长度为128比特，在DSS签名 标准中使用160比特的消息摘要就是基于这个考虑。

## 安全杂凑算法SHA-1

安全杂凑算法(Secure Hash Algorithm, SHA)由美国 NIST设计，于1993年作为联邦信息处理标准公布。SHA 是基于MD4的算法，其结构与MD4非常类似。

### 算法描述

- 输入:小于 $2^{64}$比特的任意消息，分组大小为512比特
- 输出：160比特的信息摘要
- 算法框图与MD5一致，但杂凑值长度和链接变量长度为160比特

![](https://feishu.cn/file/EtKHb2cwSo0ZzXxPEb7cJojQnZd)

### 算法流程

- **消息填充**

  - 对消息填充，使得其比特长在模512下为448，即填充后消 息的长度为512的某一倍数减64
  - 即使消息长度已满足要求，仍需填充。例如，消息长为448比特，则需填充512比特，使其长度变为 960，因此填充的比特数大于等于1而小于等于512
  - 填充方式是:第1位为1，其后各位皆为0
- **附加消息**

  - 留出的64比特以表示消息被填充前的长度，如果消息长度大于 $2^{64}$，则以 $2^{64}$为模数取模
  - big-endian模式是指数据的高字节保存在内存的低地址中，反之为little-endian模式
- **MD缓冲区初始化**

  - 使用160比特长的缓冲区存储中间结果和最终杂凑值。 缓冲区为5个32比特以big-endian方式存储数据的寄存器(A, B, C, D, E)
  - 初始值：A=67452301， B=EFCDAB89， C=98BADCFB， D=10325476， E=C3D2E1F0
- **消息分组处理**

  ![](https://feishu.cn/file/D06Ab3gyoonfTXxD7CscJjAaneh)

  ![](https://feishu.cn/file/YlhabcV4hosjnixYWkdcMUyxnwc)
- **输出消息**

  - 输出消息的L个分组都被处理完后，最后 一个分组的输出即为160比特的消息摘要。
- **总结**

  ![](https://feishu.cn/file/YVlxb9fimoSn4KxDBmLc8PFOnab)

### SHA压缩函数

- SHA压缩函数由四轮处理过程组成，每轮处理过程由20步迭代运算组成，每一步形式为：

  ![](https://feishu.cn/file/SSrkbUWhlokE7xxdydmcq9IBnue)

  ![](https://feishu.cn/file/PZqhbKpNloBPcUx4z2bcWqR0nxg)
- **基本逻辑函数**

  ![](https://feishu.cn/file/NlHTbMmS4oOqesxE78rcleQanuf)
- **字** $W_{t}$

  ![](https://feishu.cn/file/Az33bPSEzoIYxmxRIYGcloYxnMe)

  ![](https://feishu.cn/file/PkwtbMRw0o1b7Axu6pEcWC8Snqb)
- **常量字** $K_{t}$

  ![](https://feishu.cn/file/A5ZAbWJfHovWD8xcifWc8LVbnMf)

## SHA系列函数

![](https://feishu.cn/file/MvLYbFfTxoozGex6YcXcxOyknwf)

- SHA参数比较

  ![](https://feishu.cn/file/LWm3b0epwoy7mUxVFKbcQOMynQd)

## SM3算法

### 前置知识

![](https://feishu.cn/file/K7H9b7b0yoIxTgxzPEhcAJsSnTf)

![](https://feishu.cn/file/Aeo1b9KSfoRQvIxXdgfcsOFvnYd)

### 算法流程

![](https://feishu.cn/file/KOtJbgFTGoSvtoxGwUJcK97jnIh)

![](https://feishu.cn/file/RjXkbq36MopmQuxZUOwcbJwVnWc)

![](https://feishu.cn/file/JbF5bwQn4oEFhUxRqkkcaLpanpg)

![](https://feishu.cn/file/PseJbdF0foYhQjxmUOmcxs7fnUf)

![](https://feishu.cn/file/SMrRbUSbwoIG7VxwIRkcdUcKntc)

### 算法安全性

![](https://feishu.cn/file/Gf5BbKq42o9wmSxtIoccaRuYnWf)

## HMAC算法

### 设计目标

- 可不经修改而使用现有的哈希函数，特别是那些易于软件实现的、 源代码可方便获取且免费使用的哈希函数。
- 其中镶嵌的哈希函数可易于替换为更快或更安全的哈希函数。
- 保持镶嵌的哈希函数的最初性能，不因用于HMAC而使其性能降低。
- 以简单方式使用和处理密钥。
- 在对镶嵌的哈希函数合理假设的基础上，易于分析HMAC用于认证 时的密码强度。

![](https://feishu.cn/file/GM9Wbyto6oRp9CxqArgcZq0mnZd)

### 算法流程

![](https://feishu.cn/file/XfMKbySchob6X7x0DWpcKNjenXf)

![](https://feishu.cn/file/BNW3bgPdOosCMyx5BMKcDRrbnog)

### 安全性

**基于密码哈希函数构造的MAC的安全性取决于镶嵌的哈希函数的安全性**

即对HMAC的攻击等价于对内嵌哈希函数的下述两种攻击之一：

- 攻击者能够计算压缩函数的一个输出，即使IV是随机的和秘密的

  - 在第一种攻击中，可将压缩函数视为与哈希函数等价，而哈希函数的n比特长IV可视为HMAC的密钥
  - 对这一散列函数的攻击可通过对密钥的穷搜索来进行
  - 时间复杂度为 $O(2^n)$
- 攻击者能够找出哈希函数的碰撞，即使IV是随机的和秘密的

  - 第二种攻击指攻击者寻找具有相同哈希值的两个消息，因此就是第Ⅱ类生日攻击。
  - 对哈希值长度为n的哈希函数来说，攻击的复杂度为 $O(2^{n/2})$
- 第二种攻击对MD5的攻击复杂度为 $O(2^{64})$,但这不意味着MD5不适合用于HMAC

  - 攻击者在攻击MD5时，可选择任何消息集合后离线寻找碰撞。由于攻击者知道哈希 算法和默认的IV，因此能为自己产生的每个消息求出哈希值。
  - 然而，在攻击HMAC时，由于攻击者不知道密钥K，从而不能离线产生消息和认证码对
  - 所以攻击者必须得到HMAC在同一密钥下产生的一系列消息，并对得到的消 息序列进行攻击。

    ![](https://feishu.cn/file/SnZLbmr7roBt7SxEpvJcTrPQnP0)

# 第六章 数字签名

## 基本概念

数字签名以电子方式存储签名消息，是在数字 文档上进行身份验证的技术。接收者和第三方能够验证文档来自签名者，并且文档签名后没有被修改，签名者也不能否认对文档的签名。

**安全保障：**

- 接受者能够核实发送者的签名
- 发送者事后不能否认签名
- 不能伪造签名

**需求：**

- 可与所签文件绑定
- 签名者不能否认自己的签名
- 签名不可被伪造
- 容易被自动验证

![](https://feishu.cn/file/ChEnbSSA2oq3Rdx2oKjchGxwn2d)

- MAC不具有不可否认性

### 数字签名流程

![](https://feishu.cn/file/UcnIbU9IKonxQKxMKY7cvkKAnif)

![](https://feishu.cn/file/QHIBblXcWoUDSdxAWzIcpY92nTd)

#### 举例：RSA签名

![](https://feishu.cn/file/SHwebJLQkoGJdwxRRJZcPr8lnCc)

![](https://feishu.cn/file/LtSJbFnMIodVJ1xoM0ecEngznvb)

![](https://feishu.cn/file/I9vobmXXTo2yhnx2dg1cEk9In7g)

## 数字签名标准DSS

不同于RSA既可以用于加密和签名也能用于密钥交换，DSS只能提供数字签名功能：

![](https://feishu.cn/file/QTWobvfXgoDFmMxhCkNcWjXTn9g)

![](https://feishu.cn/file/Wk0nbFwdnoguoixAjoGcGMcinNe)

![](https://feishu.cn/file/Lj9Mb6AKvorU5ZxqQtkcpv6Uncb)

## 其他签名方案

### 基于离散对数的签名

![](https://feishu.cn/file/JBtxbf2CPoKkZqxVUuhcaIIhn6f)

![](https://feishu.cn/file/NI4RbSek6o9Vx2xzBvPcTVI4n8M)

![](https://feishu.cn/file/QtaDbwSAeo5sQgxw2VqcSRhFnlh)

### ElGamal签名

![](https://feishu.cn/file/FoJPboKeNo9zM3xbnyPc39aKnGD)

- 随机数不可以泄漏（可以反推私钥）
- 随机数K不可以重复使用（联立方程组求解）

### Schnorr签名体系

![](https://feishu.cn/file/VYDbbm6StoDw6JxoMgbcCtkGnxe)

### Okamato签名体系

![](https://feishu.cn/file/YbVebcNtuoiHA0xxPRNcKb6Knaf)

![](https://feishu.cn/file/ORrWbF8XColjQ9xQmCxcCdSvnOf)

# 第七章 密码协议

## DH密钥交换

![](https://feishu.cn/file/Da2hbl061o8IhHxR7bzcfDionCd)

### 中间人攻击

![](https://feishu.cn/file/GWS1bvNASoG0RmxUHhecLETBnAg)

## Shamir门限

> 📌 **(K,N)秘密分割门限方案**：
> - 秘密s被分为n个部分,每个部分称为shadow,由一个参与者持有，使得由k个或多于k个参与者所持有的部分信息可重构s。
> - 小于k份部分信息无法重构s
> - 少于k个参与者所持有的部分信息得不到s的任何信息时，称该门限方案是完善的
> - 门限方案由份额分配算法和恢复算法构成

![](https://feishu.cn/file/OAkxb8OQloyNzRxoO8Hc8XV3nac)

## 一次性口令

**定义：**

- 在登录过程中加入不确定因素，使每次登录过程中传送的信息都不相同
- 方法：口令序列，挑战/回答，时间戳

### 口令序列S/KEY

![](https://feishu.cn/file/POnSbHoSeoSx70xR3YCcPFpdnkf)

### 挑战/回答

![](https://feishu.cn/file/L8IXbHPdRoLwddxmITDcgWk9nPg)

### 时间戳

- 以用户登陆时间作为随机用户

  - 登陆口令=Hash(username+token+time)
- 要求认证双方时间同步较为准确，一般时间单位采用分钟
