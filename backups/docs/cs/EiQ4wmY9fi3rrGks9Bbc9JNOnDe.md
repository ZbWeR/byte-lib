---
title: 分布式并行计算
id: EiQ4wmY9fi3rrGks9Bbc9JNOnDe
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/EiQ4wmY9fi3rrGks9Bbc9JNOnDe"
objToken: Gzo2dgnwFohTH8xeOSBcfvolnps
objType: docx
source: catalog
---

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**分布式计算**文档
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

> 💡 题目以及部分注意点（非全部）以评论方式添加在相应的知识点旁边
> **重点复习内容将使用蓝色标题，并在目录中使用 ⭐ 标注。**

**考试时间**

# 基本信息

分数构成：考勤（20%）+编程实验（30%）+期末考试（50%）

# 题型

- 名词解释 4 \* 5  ~~~~ 已烂尾
- 简答       5 \* 5
- 选择       3 \* 5
- 计算       4 \* 5
- 代码分析 10 \* 2

# 基本概念（课程介绍）

**似乎不是重点，看看就过了**

并行计算：单一系统，多个处理器，同时工作解决单个问题。

分布式计算：解决一个计算问题，多台分布的计算机协同计算。

两类并行计算机：（支持并行编程的多处理器计算机系统）

1. 多计算机：多台计算机和互联网络（消息传递）
2. 集中式多处理器（对称多处理器 / SMP）更高度集成，所有 cpu 共享单一的全局内存（共享内存）

## 为什么需要并行计算？

请持续关注：《计算机体系结构：量化研究方法》

## 如何编写并行代码？

串行程序并行化

重写并行程序，编译指示技术，翻译程序（自动并行）

对于越来越复杂的串行程序，识别结构变得越来越困难，预编码高效并行化的可能性也越来越小。因此我们必须编写并行程序，利用多处理器的能力

1. 任务并行：不同任务不同核心
2. 数据并行，不同数据不同核心，每个核心类似操作。
3. 同步：协调工作

   1. 通信（Communication）：一个或多个核心将它们当前的部分总和发送给另一个核心
   2. 负载均衡（Load Balancing） ：均匀地分配工作给各个核心，以避免其中一个核心过于繁重
   3. 同步（Sychroniaztion)：由于每个核心以自己的节奏工作，需要确保核心不会超前于其他核心

# 并行体系结构

## Flynn's Classification

SISD （普通的顺序处理串行机） **SIMD MIMD （典型的并行计算机）** MISD （没听说过）

> SISD就是普通的顺序处理的串行机。
>
> SIMD和MIMD是典型的并行计算机。
>
> MISD在实际中代表何种计算机，也存在不同的看法，甚至有学者认为根本不存在MISD。
>
> 有的文献把流水线结构的计算机看成MISD结构。

### SIMD

SIMD：单指令控制多处理器，Single Instruction stream Multiple Data stream

- 将同一指令应用于多个数据项。
- 在经典的SIMD系统中，多个处理器以**同步**方式执行同一程序，所有 ALU 执行相同的指令或处于空闲状态。
- 典型案例：向量机（对数组或向量进行操作）。

向量机：
![](https://feishu.cn/file/PsxOb34sXojxYpxca2McgUoNndb)

条件控制例子：
![](https://feishu.cn/file/Nhy7beZpaohkVfxTOXBcHipEnjg)

其对大规模数据并行问题有效，但对复杂控制类无效（降低性能）

**向量机典型体系架构特点**

向量机：

1. 向量寄存器
2. 向量化和流水线功能单元
3. 矢量化指令
4. 交错式存储器（多个库独立访问，重复访问一个库后有延迟）
5. 交叉内存访问，硬件散射/聚集

**优点**
- 快，简单
- 矢量化编译器善于识别可被矢量化的代码
- 编译器还可以提供不能被矢量化的循环的信息，并提供原因。还能帮助用户重新评估代码
- 高内存带宽
- 每个加载的数据项都被使用

**缺点**
- 难以处理不规则的数据结构
- 更大规模问题扩展性

### MIMD

- 支持多个指令流同时在多个数据流上运行
- 通常由完全独立的处理单元或核心的集合组成，每个单元都有自己的控制单元和自己的ALU
- MIMD系统通常是**异步**的（SIMD 是同步的）
- 许多MIMD系统有独立的时钟。
- 典型案例：共享内存和分布式内存系统。

## 共享内存与分布式内存系统

![](https://feishu.cn/file/Zk9obHCElonI3TxGbICccCqSnpc)

![](https://feishu.cn/file/HCxHb3JPzoG7o6x0HeDcWzKNn6c)

### 共享内存系统

多核处理器的共享内存系统中，互连可以将所有处理器直接连接到 UMA，也可以每个处理器各有一个内存块（NUMA），通过特殊硬件跨内存访问。

PPT 在这里的备注：

> 当然这种情况下，要解决cache一致性的问题。
>
> 多核处理器在一个芯片上有多个CPU或内核
>
> ····核心有私有的一级缓存，而其他的缓存可能会或不可能在核心之间共享

不同的核访问内存的时候有两类，

#### UMA
Uniform Memory Access 均匀存储访问
- 物理存储器被所有处理器均匀共享;
- 所有处理器访问任何存储字取相同的时间;
- 每台处理器可带私有高速缓存;
- 外围设备也可以一定形式共享
![](https://feishu.cn/file/OqgsbRSpRo7QX1xmzQXcskFKnug)

#### NUMA
Nonuniform Memory Access 非均匀存储访问
- 共享存储器分布在所有的处理器中;
- 处理器访问存储器的时间不均匀;
- 每台处理器照例可带私有高速缓存;
- 外设也可以某种形式共享。
![](https://feishu.cn/file/OsqUb1ZwwoJU9fxf40pcCYi2nIh)

### 分布式内存系统

每个处理器都有自己的私有内存，通过明确的消息传递或者特殊函数共享数据。
> 分布式内存编程API最广泛使用的是消息传递；分布式内存程序通常执行多个进程而不是多个线程。（显式通信）
>
> 消息传递的API（至少）要提供一个发送（send）和一个接收（receive）函数，进程之间通过它们的序号（rank）相互识别。

![](https://feishu.cn/file/FYnKbEgEdojr3gxQGWqcLmY4nPb)

## 互联网络

### **共享内存互联**
**总线互连 BUS**
- 通信线，加上一些控制访问总线的硬件
- 通信线被连接到它的设备所共享
- 低成本和灵活性
- 随连接到总线上的设备数量的增加，总线竞争加剧， 性能下降
**交叉开关矩阵 Crossbar**
- 用开关来控制连接设备之间的数据路由
- 允许不同设备之间同时进行通信
- 更快
- 但交换机和链接的成本相对较高

![](https://feishu.cn/file/WhQNbeuTgoFJO4x2WURccq3Onxe)

### **分布内存互联**

**直接互连（静态网络）**

- 每个开关都直接连接到一个处理器-内存对，而开关之间是相互连接的
- 它由处理节点之间的点对点通信链接组成

**间接互连（动态网络）**

- 开关不能直接连接到一个处理器上
- 它是使用交换机和通信链路建立的

### 度量指标

- 对剖宽度

- 衡量 "同时通信的数量 "或 "连接性 "的标准
  - 计算方法：将节点集分成大小相同的两部分所需去除的最小边数

![](https://feishu.cn/file/I91UbXZQoowiAFxot0PczuannOb)

- 网络直径

  - 两个节点之间的最大距离
  -  越短越好
  -  任意点对之间通信复杂性的下限
- 节点度

  - 如果边/节点的最大数量是一个与网络规模无关 的常数，那是最好的，因为这可以使处理器组织更容易扩展到更多的节点数量
  - 每个节点的最大边数
- 是否恒定边长

  -  将节点和边布置在三维空间中，最大的边长是一 个与网络大小无关的常数

![](https://feishu.cn/file/FgBbbOr7oo1HXHxC5GOcmO4PnW1)

每个的详细信息：

![](https://feishu.cn/file/NWlEb1rUhomVHZxtyvJcumDlnAd)

![](https://feishu.cn/file/BiyWbdwk4o9XvjxfKF9casfYnVh)

![](https://feishu.cn/file/QCwTb2ZuQoaag8xE3wAcztYOnCh)

![](https://feishu.cn/file/Q8mlbGjbLoyPisxqTlZcHDkJnsb)

---

## 存储器层次结构和缓存一致性

**缓存一致性:**

-
- 处理器可能会对同一位置进行缓存
- 如果一个处理器向该位置写入，所有其他处理器最终必须看到该写入

**缓存一致性问题**是指一个过时的值仍然存储在一个处理器的缓存中

**缓存一致性协议**

- 当改变变量的值时：使所有副本失效（invalidate）或更新（update）
- 这两种协议都有虚假共享的开销

**虚假共享**

- 是指不同的处理器更新同一缓存线的不同部分的情况
- 虚假的共享并不会导致不正确的结果。
- 可能会破坏一个程序的性能，因为它导致对内存的访问比必要的多得多

> 内层并行：race condition
>
> 外层并行：false sharing

**内存连贯性/一致性**

- 写直达（ Write-through ）：当该行被写入高速缓存时，会被写入主内存中
- 写回（ Write-back ）：数据不会立即写入。缓存中的更新数据被标记为脏，当缓存行被来自内存的新缓存行替换时，脏行被写入内存

**缓存一致性**

- 写失效（ Write Invalidate ）：当一个处理器向其本地缓存写入时，其他缓存的副本必须被无效化

  - 如果是写直达，它也会更新内存中的副本
  - 如果是写回，它使内存中的副本失效
- 写更新（ Write Update ）：当一个处理器写到它的本地缓存时，其他缓存的副本必须立即更新

  - 如果是写直达，它也会更新内存中的副本
  - 如果是写回，数据并不立即写入。缓存中更新的数据被标记为脏，当缓存行被来自内存的新缓存行替换时，脏行被写入内存

缓存一致性协议：MSI（内存连贯性默认为写回，注意题目要求）

- 在MSI中，缓存中包含的每个块可能处于以下三种状态之一：

  - Shared：块未被修改，并在至少一个处理器的缓存中以只读状态存在。高速缓存可以将其替换而不将其中的数据写回后备存储。
  - Invalid：该块不存在于当前缓存中，或者因为总线请求而被标记为无效。如果要将某个块存储在该缓存中，则必须首先从内存或另一个高速缓存中获取该块
  - Modified ：块已在缓存中已被修改，缓存中的数据与后备存储器（例如内存）中的数据不一致。具有“M”状态的块的缓存在该块被替换时需要将其中的内容写回后备存储。（而维基百科的说法是，仅当Modified状态接收到BusRd（读请求）和BusRdX（读并独占/升级请求）才写入内存）

    ![](https://feishu.cn/file/TVZiboMTIob2rKx713icODLynfb)
- 图例：（实线：处理器动作；虚线：一致性动作）

![](https://feishu.cn/file/QPHqbJoPtoSqcuxvWGscdwxznSc)

### 基于监听的缓存一致性

- 核心共享一条总线
- 在总线上传输的任何信号都可以被连接到总线上的所有内核 "看到"
1. 当内核0更新存储在其缓存中的x的副本时，它也在总线上广播这一信息
2. 如果核1在 “监听 "总线，它就会看到x已经被更新了，它可以把它的x的副本标记为无效
- 缓存一致性**最常见**的解决方案。

### 目录协议+写回

- Uncached  -- (用“U”表示)：不在任何处理器的缓存中的块
- Shared – (用“S”表示)：由一个或多个处理器缓存 & 只读
- Exclusive – (用“E”表示)：
1. 恰好由一个处理器缓存
2. 处理器已经写入块中
3. 内存中的拷贝已经过时

![](https://feishu.cn/file/WvRfbf5EeoaFzBxcnhkckk81nxc)
![](https://feishu.cn/file/UR9Jbbb0lo5zFtxi5YocpySQn3b)
![](https://feishu.cn/file/QLF9bg1zCol0K0xtczmcRn5Ynqf)
![](https://feishu.cn/file/Km2ObxsczoF8xKxJaNRcpYBmnie)
![](https://feishu.cn/file/OXhqbqUJcoVXp2xcH7KcMuKWnDg)
![](https://feishu.cn/file/PctibNGc0o2WdlxamQpccoPOnDb)
![](https://feishu.cn/file/IULKbo2NHoTQ2cx7kkrcY9Guntd)
![](https://feishu.cn/file/MRlMbl6sPoTFcWxJTX3cBCVQnde)
![](https://feishu.cn/file/WnHubmwtgogSDWxkiZZciYOonBe)
![](https://feishu.cn/file/Py2mbdaz5oOB7nxXwFQcPnBPnof)
![](https://feishu.cn/file/CPP8bsvSsoluFExFeDTcY5msn0d)
![](https://feishu.cn/file/HGC7bDRXNopuBPxYZ0ecQRLjnke)
![](https://feishu.cn/file/W9b8bul4xo9uKKxskspcs7janQc)

![](https://feishu.cn/file/YVUBbODngoK6S3xqfkJc8XWon2b)
![](https://feishu.cn/file/XKYZbiu5Co8IYLxlUUIcoRYqnzc)
![](https://feishu.cn/file/J9YobAUBnoCZXUxJRfuc0ymenPb)
![](https://feishu.cn/file/DIgDbEWydol7x3xPkywcMDzqn6g)
![](https://feishu.cn/file/OEDfboi8JoU5jnxLN0dcrMXunXe)
![](https://feishu.cn/file/KHfzbWPM4omcwfxuPZfcy7ZWnIT)
![](https://feishu.cn/file/Oa15blx3OoFP3wxUTxGcydUAn5g)
![](https://feishu.cn/file/TJYDb3lf0o2cbjxfFQNcfA3En0f)
![](https://feishu.cn/file/Xacubm38MoNAAUxDYzJc7LATnzc)
![](https://feishu.cn/file/AmPkbnVfeoONk4xcV0LcBRitnDQ)
![](https://feishu.cn/file/V093bw7tdoLS4UxfEF2ckP8TnBg)
![](https://feishu.cn/file/Bi3vbhkZUoGofyxeaWScMNIGn1f)
![](https://feishu.cn/file/BhtCbBXa6o2qjDxtfdScFArdnMe)

### 目录协议+写直达

# 并行程序设计

### **Foster 设计方法论**

- 划分
- 通信
- 聚合
- 映射

划分和通信：处理与机器无关的问题，影响并发性和可伸缩性。

聚合和映射：处理与机器相关的问题，影响局部性和其他性能问题。

#### **划分**

阶段 1。 划分：将要执行的计算和计算操作的数据划分成小任务。

尽可能多地确定可以并行执行的任务数量  。

两种方法：

- 域分解

  - 将数据分成多个部分
  - 确定如何将计算与数据关联起来
- 功能分解

  - 将计算分成多个部分
  - 确定如何将数据与计算关联起来

#### **通信**

阶段 2。 通信：确定在前一步骤中确定的任务之间需要进行哪些通信。

通信模式

- 本地通信
- 全局通信
- 分发通信和计算
- 分治法

#### **聚合**

阶段 3。 聚合或合并：将前两个步骤中的任务和通信组合成更大的任务。

在聚合过程中，需考虑是否值得合并，并确定是否值得复制数据/计算。

- 改善性能（通信成本，任务创建调度成本）
- 保持程序的可伸缩性
- 简化编程

####  **映射**

阶段 4。 映射：将任务分配给处理器的过程。

例子：偏微分方程，最后的通信示例大约如下所示：

![](https://feishu.cn/file/PZA5bWdZNo6BD2xtYwRccWF3nVc)

b串行，c并行。。。大概这样？

- 串行执行时间

  - $\chi $- 更新元素的时间
  - $n$- 元素（间隔）的数量
  - $m$- 迭代次数
  - 串行执行时间：$m(n-1)\chi$

- 并行执行时间

  - $p$- 处理器数量
  - $\lambda$- 消息延迟
  - 并行执行时间 - $m(\chi \left \lceil  (n-1)/p \right \rceil  + 2 \lambda)$

## 通信时间公式

- **完全图**
![](https://feishu.cn/file/Oy2wbRZyHol1HCxCXwicZywTnFf)
通信时间：
$$(p-1)(\lambda + \frac{n/p}{\beta}) = (p-1)\lambda + \frac{n(p-1)}{\beta p}$$

- **超立方体**
![](https://feishu.cn/file/UhfOb6Dihom5OIxBBBfcweMqnoe)
通信时间：
$$\sum_{i=1}^{\log p}{(\lambda + \frac{2^{i-1}n}{\beta p})} = \lambda \log{p}+\frac{n(p-1)}{\beta p}$$

$\lambda$也许是消息延迟，β也许是带宽

https://cloud.tencent.com/developer/article/2389991通信原语介绍

# 性能评估

- 加速比 Sp =  串行算法运行时间 Ts / 使用p个处理器的并行算法运行时间 Tp
- 效率 Ep = 加速比 Sp / 处理器个数 p
- 具有线性加速比的程序效率为 100%

## 加速比问题

加速比通用公式：

n是问题规模

![](https://feishu.cn/file/EF2cbUcz6oqobPxfH4scH9nLnSh)

![](https://feishu.cn/file/YXr8b509qoGVKzxKYP4cQQgtn6f)
![](https://feishu.cn/file/VkFvbXHNEoX8L0xLOaXcorusnBh)
![](https://feishu.cn/file/Ex8pbBhU6odbSbxgaxeckgusnAb)
这里说的时间是可并行代码（但还没做并行化呢）在**串行**程序花费的时间

![](https://feishu.cn/file/T4bSbQHI3oFt3rxxUMyc7u8un1g)
![](https://feishu.cn/file/OdFGbR1qGoWdjNx8yo9c9wVPnfh)
![](https://feishu.cn/file/LOIVbAI0uobAUixfsu5cMYrInAd)
![](https://feishu.cn/file/Kg2ybYjOro9eIDxnhcBcVviYnPf)
这里说的时间是**并行**程序中，不可并行的串行代码花费的时间

## 并行开销问题

![](https://feishu.cn/file/B7Xrbg64poF5uixGtOScra05nqb)

指标 e 用来表征并行带来的额外开销（在加速比损失中的重要性）

如果 e 不变，而加速比低 => 串行部分太多的错

如果 e 一直变大，而加速比低 => 额外开销太多的错

这部分引用自该博客：

> 结论 1：注意到 n 一定的情况下，`串行时间`、`可并行的时间` 是恒定的，所以 e **和 `通信时间` 的增长趋势是一样的**。
>  即，**在不同的** p **下，如果** e **恒定，说明通信时间恒定；**e **稳定增长，说明通信时间也稳定增长。**
>
> 结论 2：随 p 的增大，e 不能先增大后减小（只能一直增大/不变或一直减小/不变：一直增大是次线性加速比，而一直减小就是超线性加速比）

因此，PPT例题里的e是否能等于10就能解释：其算出来的是先增大后减小，这是不可能的。

## 等效率

这部分不是重点，但冲着开卷考也写一下。

### 等效率指标

• 并行系统的可扩展性：衡量其随着处理器数量增 加而提高性能的能力

• 可扩展的系统可以保持效率，即在增加处理器时 仍然能够保持高效率

• 等效率性：衡量可扩展性的一种方式

### 等效性的推到步骤

• 从加速比公式开始

• 计算总的并行开销

• 假设效率保持不变

• 确定串行执行时间和并行开销之间的关系

![](https://feishu.cn/file/OFV2bzIQmo8JmlxawRvcmhEsnMd)

![](https://feishu.cn/file/Qb9FbLksIoI7YZx6G0scALRJn5I)

### 可扩展性函数的意义

• 为了在增加p时保持效率不变，我们必须增加n

• 最大的问题规模受限于可用内存，它与p是线性关系

• 可扩展性函数显示了每个处理器的内存使用量必须如何增长以保持效率不变

• 可扩展性函数为常数意味着并行系统是完美可扩展的

例题：

![](https://feishu.cn/file/NnRubRBayoarRBxAifecLQ5pnvd)

![](https://feishu.cn/file/KUwAb5e1uolBjOxBJftcpXSkngc)

注：M(f(p)) 算出来的是和P相关的复杂度，衡量可扩展性也是根据该复杂度进行判断的。 且串行时间复杂度就是指$T(n, 1)$

# MPI 编程

## 电路可满足性问题

### 数据分配方式 ：循环（交错）分配

假设有p个进程

每个进程得到每一个分配的第p个工作

Example:有 5个进程和12个任务

P0: 0, 5, 10

P1: 1, 6, 11

P2: 2, 7

P3: 3, 8

P4: 4, 9

### 集合通信函数

**MPI_REDUCE**

![](https://feishu.cn/file/HnxRbFVg7oXrLcxYi9lchUJ1nQd)

![](https://feishu.cn/file/FDesb3VbWoZL7txQlhtcwRzDnOc)

![](https://feishu.cn/file/WoTSbEDiSoOAW5xdLArc56VzntM)

![](https://feishu.cn/file/B8TobvukYoE5F8x2ow0czeuSnLd)

**MPI_Barrier**

MPI_Barrier函数是MPI（Message Passing Interface）标准中的一个同步函数，它在并行计算中起到同步进程的作用。在MPI程序中，进程通常以并行的方式执行，每个进程都可能在不同的时间点执行不同的任务。MPI_Barrier函数可以用来让所有进程在某个点停止执行，直到所有参与通信的进程都到达这个点为止。

MPI_Barrier函数的工作方式是，当某个进程调用MPI_Barrier时，它会阻塞，直到所有其他参与通信的进程也调用了MPI_Barrier，并且所有这些进程都到达了该调用点。一旦所有的进程都到达了这个点，它们就会同时解除阻塞，继续执行下面的指令。

(from chatgpt)

### 其它神必MPI函数

![](https://feishu.cn/file/H3nXbMipWoLlrlxlg8Uc1tKfnFg)

![](https://feishu.cn/file/J95wbHN08oeg33xTkqictbqynqd)

### 并行程序性能测试

**CPU时间与墙钟时间**

- CPU时间（或处理时间）

  - 是指CPU用于处理指令的时间
  - 用户时间 + 系统时间
- Wall-clock time (or wall time )

  - 从一个任务开始到完成的时间流逝.
  - CPU时间，I/O时间，以及通信通道的延迟

**MPI_Wtime**

MPI_Wtime是MPI库中用于获取当前时间的函数。它返回一个双精度浮点数，代表了从某个参考点开始到调用该函数时的时间（单位是秒）。MPI_Wtime通常用于在并行程序中测量代码段的执行时间，或者实现一些需要时间戳的功能。

MPI_Wtime返回的时间是相对于某个未指定的起始点的，因此它只能用于测量时间间隔（即两次调用MPI_Wtime返回值的差），而不能用于直接获取绝对时间。

**MPI_Wtick**

MPI_Wtick是MPI库中的一个函数，用于获取MPI_Wtime的时间精度，即MPI_Wtime函数返回时间的最小单位。这个时间精度通常用于确定MPI_Wtime函数返回的时间值的最小可分辨时间间隔。

MPI_Wtick返回一个双精度浮点数，代表MPI_Wtime函数的时间精度。通常情况下，它的返回值会被用来确定MPI_Wtime函数返回值的有效精度，以便在需要测量较短时间间隔的情况下，能够准确地获取时间信息。

MPI_Wtick的值可以因MPI库的实现而有所不同，通常在编写并行程序时，会先调用MPI_Wtick函数来获取时间精度，然后再根据具体需要来选择合适的时间单位来表示和处理时间。

### 基准代码

```C
double elapsed time;
MPI_Init(&argc, &argv);
MPI_Barrier(MPI_COMM_WORLD);
elapsed_time = -MPI_Wtime();
...
MPI_Reduce (...) ;
elapsed_time += MPI_Wtime() ;
```

## 素数筛选

### 数据分配方式：块分配

- 交错式（循环式）划分（可以假想为轮流给p个盒子放任务，前r个盒子有ceil(n/p)个任务，后p-r个盒子有floor(n/p)个任务）

  - 容易确定每个索引的 "所有者"
  - 导致这个问题的负载不平衡
- 块划分

  - 平衡负载
  - 容易标记倍数
  - 如果n不是p的倍数，要确定所有者就比较复杂了

![](https://feishu.cn/file/HOAObY0OnoDtigxnWgec4PdQnlh)

例子：说明块分解方法2如何将13个元素划分给5个进程

![](https://feishu.cn/file/SPXwbNqEmoWzNBx3w2Ec74QLnig)

### 集合通信函数

![](https://feishu.cn/file/OmAdbktCPoVJiLxaepGcetbZn8e)

## 全点对最短路径算法

### Inplace并行算法

### MPI_Send&MPI_Recv

![](https://feishu.cn/file/MeDzb403xoXgWax0eEKcKtr2ncb)

![](https://feishu.cn/file/RzlXba6LcoxrSGxmLiac3fMTnD4)

![](https://feishu.cn/file/FifJbQSWOowm6Vxszalc4xsRnob)

![](https://feishu.cn/file/TsFEbLL26oloYHxanRzc0zuonME)
![](https://feishu.cn/file/YptXbEpJ5o0JwYxXpmPcjF4PnLg)

### MPI程序死锁

**死锁: 等待一个永远不会成真的条件的过程**

**容易写出死锁的发送/接收代码**

- 两个进程：都是先收后发
- 发送标签与接收标签不一致
- 进程向错误的目标进程发送消息

### MPI程序的安全性

一个依赖MPI提供缓冲的程序被认为是不安全的

这样的程序对于一些输入集可能运行没有问题，但对于其他输入集可能会挂起或崩溃

**MPI标准允许MPI_Send以两种不同的方式行事:**

- 它可以简单地将消息复制到MPI管理的缓冲区并返回
- 或者它可以阻塞，直到对MPI_Recv的匹配调用开始

第二种情况可能导致先发后收的模式死锁。

**许多MPI的实现都设置了一个阈值，在这个阈值上，系统会从缓冲区切换到阻塞区.**

- 相对较小的消息将由MPI_Send来缓冲
- 较大的消息将导致其阻塞

**MPI_Ssend**
- 额外的 "s" 代表同步，MPI_Send保证阻塞直到匹配的接收开始
**MPI_Sendrecv**
- 这是一个替代自己安排通信的方法
- 在一个单一的调用中执行一个阻塞的发送和接收
- 目的地和源可以是相同或不同的
- 特别有用的是MPI调度通信，这样程序就不会挂起或崩溃

![](https://feishu.cn/file/YVRsbMQmNoEqG5xWQJ0cj0dWnd5)
![](https://feishu.cn/file/WXYVb57xEoXeR8xa5ofc63LNn1f)

### 点对点通信VS集体通信

- 通信器中的所有进程必须调用相同的集体函数
- 每个进程传递给MPI集体通信的参数必须是 "兼容的"
- 点对点通信是在标签和通信器的基础上进行匹配
- 集体通信不使用标签

### 通信与计算重叠

![](https://feishu.cn/file/XWmRbTfwvo8QnexIDWoclJ6cnUc)

![](https://feishu.cn/file/HsRtbrYOLoy7HOxA6C5cSofHnWg)

![](https://feishu.cn/file/K09UbC0qqoNAiLxk5qjcnliRnod)

![](https://feishu.cn/file/GG7xbiXO8oIlmzxOcGxczKNUn0c)

![](https://feishu.cn/file/SEuLbJIZCoEmkZxHJuZcLYbNn6c)

## 矩阵向量乘法

### **算法一：按行分块**

•通过域分解划分

•每个任务存储

–对应矩阵的行

–整个向量

**聚合和映射**

•静态的任务数量
•有规律的通信模式（ all-gather ）
•每个任务的计算时间是恒定的
•策略:
–行聚合
–每个行组对应一个任务

![](https://feishu.cn/file/LX9ub9ekzo31GKxYN4lcMhxBn8b)

### 算法二：按列分块

•基于数据域的分解划分

•每个任务存储

–矩阵的一列

–向量元素

**聚合和映射**
•静态的任务数量
•正则通信模式((all-to-all)
•每个任务的计算时间是恒定的
•策略:

–聚合列的群组

–每个MPI进程创建一个任务

![](https://feishu.cn/file/Wvc5bwHgMoqrBNx47pKclMTNnmf)

### **算法三：棋盘块分解**

![](https://feishu.cn/file/KQlObIektoBOJIxBhWkcTnxXnwh)

### 通信函数

![](https://feishu.cn/file/IfhKb5pisoW6d0x9q9RcCJ0Bnaf)
![](https://feishu.cn/file/CzDKbMxExo67Thx5khFcSM2RnIc)

![](https://feishu.cn/file/HEPRbenBfoSNJvxnxdgccSGTnhh)
![](https://feishu.cn/file/JXh9bOXH9oRdCQx9wt9cxdpfnUf)
![](https://feishu.cn/file/WWiIb1ORaorcxfxWvulchcDHnPh)

# CUDA 编程

## GPU 概述

![](https://feishu.cn/file/MQ5Nbi1mMoM0nWxkGHmcsBwinYQ)

CPU：串行
1. 强大ALU
2. 大容量缓存
3. 精密控制单元：分支预测与数据转发

GPU：并行
1. 小容量缓存
2. 大量线程块
3. 简单控制单元

![](https://feishu.cn/file/BQknbvYVsoDWDXxaEkdcLCDynTe)

![](https://feishu.cn/file/A6Xlbjmwzo6kAAxoXzWc6MBbnlh)

![](https://feishu.cn/file/SPa1bDPxaoDvOFxheO8c3wHJnvd)

![](https://feishu.cn/file/ZkODbPu2Cop9B7xPTIwcFqZMneh)

涉及函数：

1. cudaMalloc,cudaFree:使用的是全局内存
2. cudaMemcpy：在device和host之间进行内存通信。

## CUDA 并行计算

四个内建变量：threadIdx, blockIdx, blockDim, gridDim

![](https://feishu.cn/file/OPjpbjt8coGrTfxWx3zcI1vInkf)

![](https://feishu.cn/file/DLifbKI7WoDEuYx9Akjc42h1nQh)

![](https://feishu.cn/file/PLyzbkyJ0okKNcxIlefcWltCn6g)

![](https://feishu.cn/file/KErlbNoshoHArPxiYmncJuKJned)

### 线程束作为调度单元

每个线程块被分为多个包含 32 线程的线程束(warp)执行

线程束是一种硬件执行的策略，不是 CUDA 编程模型的一部分线程束是 SM 中的基本调度单元

![](https://feishu.cn/file/VgJpbg0DjopbnBxuTlicVSY9nQg)

- **例题：线程块粒度的考虑：对于使用多个线程块的矩阵乘法，哪种线程块配置更好？请解释原因。**

（对于 Fermi 来说，每个 SM 最多可以占用 1536 个线程，最大管理8个线程块）

A. 8X8

B. 16X16

C. 32X32

答案：B，其他的选项的线程块数要么太多要么太少。

## ~~真正的答辩来了~~   **控制分支影响分析**

假设有 **16x16** 的分片和线程块，每个线程块有 $256/32=8$ 个线程束

假设有 **100x100** 的方阵，每个线程会历经 $\left \lceil 100/16 \right \rceil=7 $ 个阶段

有 7 行 7 列 49 个线程块，每个维度上有7个。

> 这一部分内容请读者自行思考（雾），可以参考 ### 复习PPT样题->#### 控制分支

## CGMA

CGMA=浮点运算次数/访存次数

例题：分析以下CUDA Kernel程序，求CGMA：

```C++
 __global__ void convolution_1D_basic_kernel(float *N, float *M, float *p, int Mask_Width, int Width)  {
    int i=blockIdx.x*blockDim.x+threadIdx.x;

    float Pvalue = 0;
    int N_start_point = i - (Mask_Width/2);
    for (int j = 0; j<Mask_Width; j++) {
        if (N_start_point +j >=0 && N_start_point + j<Width) {
            Pvalue += N[N_start_point +j]*M[j];
        }
    }
    P[i] = Pvalue;
}
```

运算次数包括浮点加浮点乘，共2\*Mask_Width, 访存次数包括循环里的2\*Mask_Width和最后P的保存结果，共2\*Mask_Width + 1次。

## 内存和数据划分

### 内存访问效率

#### **如何提升内存访问效率？**

- 提高计算量To increase calculation
- 提高利用率To improve utilization
- 合理利用内存层次结构

  - 全局内存
  - 共享内存
  - 寄存器

![](https://feishu.cn/file/OdZJbyLiPoCLCDxdy0xcXS4Pnrh)

![](https://feishu.cn/file/WmAAbu934ofzEtxuLMEcAlZanvh)

CUDA变量：

无法复制加载中的内容

共享内存作为一种特殊类型的内存，其内容在内核源代码中明确定义使用。

生命周期：线程块，通过内存load，store访问。

## 归约方式

以并行求和为例：

![](https://feishu.cn/file/Veu6bhR5cottyOxCOqYcV999nX8)
代码：
![](https://feishu.cn/file/XvSNbPyCyoW2nGxbMEbcvU8pn4d)

![](https://feishu.cn/file/L47TbUVIko4yNTxa8fSc9EWUnug)
代码：
![](https://feishu.cn/file/BMOGbXgiGonlkJxcAdBcFKaVnBh)

相比之下，右边的内核是更好的。其通过交换和结合运算符，将部分求和结果压缩到前面位置，从而保持活动线程是连续的（也就是说，尽量使线程束维持在“所有线程要么全工作要么全部不工作”的状态）。

![](https://feishu.cn/file/TDS4b87i7occQPxHJoBc58WTnoh)

## DRAM访问

### DRAM迸发

=> 回答局部性原理为什么好，SIMD 为什么行的问题

### 合并访存

![](https://feishu.cn/file/XL3dbklxQofckCxvsM3ctwqonQf)
![](https://feishu.cn/file/IhInbC7UcoQVKexWcaHcPHSEnzc)

![](https://feishu.cn/file/F3aWbE14jop24Wxga8QcCISbnyb)
![](https://feishu.cn/file/SVOqbRQ9joM0X5x5YV1cHCHOnsb)

### 分块矩阵乘法

![](https://feishu.cn/file/FupEbaTfwoTGfxxMp2JcnM8mnsh)

## 直方图

### 数据分配方式与合并访存

![](https://feishu.cn/file/KLGgbeF9SoxA8Mx14AfcNOCbnKf)

![](https://feishu.cn/file/Ww9kbv5MAoH8u0xypb8cX9VmnZb)

### 数据竞争与原子操作

– 执行读取-修改-写入操作时可能发生数据争用

– 数据争用可能导致难以重现的错误

– 原子操作旨在消除此类数据争用

• 原子操作概念

• CUDA 中的原子操作类型

• 内在函数

答案可能会根据两个线程之间的相对执行时序而有所不同，这被称为数据争用。

竞态条件 (*race condition*)，其中两个或多个同时更新操作的结果根据所涉及操作的相对时序而变化。

![](https://feishu.cn/file/HySXb4upuodG40xcRQYchQFvnjf)

![](https://feishu.cn/file/A4Z3b0AcdoHhTBxdsKgcg0GqnFc)

### 私有化技术

![](https://feishu.cn/file/M0UkbXjr7o7qCBxMkYRcB4WAnEh)

![](https://feishu.cn/file/WvLvbMIg5ofJs0xeZVecLYCanEe)

![](https://feishu.cn/file/LZu1bLBb3ogXDkxtdKJcI2Lqnhe)

–成本

–创建和初始化私有副本的开销

–将私有副本的内容累积到最终副本的开销

–收益

–访问私有副本和最终副本时的数据争用和串行化要少得多

–整体性能往往可以提升10倍以上

–私有化是一种用于并行化应用程序的强大且常用的技术

–私有直方图大小需要很小

–适合共享内存

–如果直方图太大而无法私有化怎么办？

–有时可以将输出直方图部分私有化并使用范围测试 (range testing) 来访问全局内存或共享内存

–一些数据集在局部区域具有大量相同的数据值

–一个简单而有效的优化方法是每个线程在更新直方图的相同元素时将连续更新聚合为单个更新

### AtomicAdd在不同内存上的性能

![](https://feishu.cn/file/PkqIb7jKuoxqobxBwcacrVHMnKf)
![](https://feishu.cn/file/KTAFbMIa6oPKULxpE7lc91t4nLH)

![](https://feishu.cn/file/WgxybsWkKordjlx5RRKcq9D2nVb)
![](https://feishu.cn/file/WUeFbaQhao6RZOxYzRfc5QRSnfb)

## 扫描算法

![](https://feishu.cn/file/MV8SbI8ENoSUZUxo23dcnIRfnah)
![](https://feishu.cn/file/LCoBb08QtoLaWaxVmlOcMZKKngm)
![](https://feishu.cn/file/F7fPbmrp4oQBVtxrjx4cQgePnMd)
![](https://feishu.cn/file/XBhFbOviKoqdY6xnQswcP3wInbf)

![](https://feishu.cn/file/PX8CbLVUzo7AIDxLS3mcwwppnKh)
![](https://feishu.cn/file/G5w2bLopdoywdgxh0OXcg58UnHd)
![](https://feishu.cn/file/MF6ZbZbFJouyjBxEe8IcQUBZn1d)

![](https://feishu.cn/file/STyrbbDzBoeRNUxZspQcgnX7nYd)

![](https://feishu.cn/file/YILPbf4zeoL5S7xCHEFcd1nFnue)

![](https://feishu.cn/file/KR46bRldBoMS0vxINidcjKMxnok)

# 复习PPT样题

## 控制分支

使用 cuda 做矩阵乘法 MxN=P 时, 求由于分支造成的性能影响

线程块：16 \* 16

矩阵大小：115 \* 115

### **M的控制分支影响**
#### Part1
- Block: 8 \* 7
- Warp: 8 \* 7 \* 8
- Warp-phase: 8 \* 7 \* 8 \* 8
- CD: 8 \* 7 \* 8
#### Part2
- Block: 8
- Warp: 8 \* 8
- Warp-phare: 8 \* 8 \* 8
- CD: 1 \* 8 \* 8 + 1 \* 8
$$\text{Total\_CD} \\=\frac{8*7*8 + 1*8*8+1*8}{8^4}\\=0.126953125$$

### **N的控制分支影响**
#### Part1:
- Block: 8 \* 7
- Warp: 8 \* 7 \* 8
- Warp-phase: 8 \* 7 \* 8 \* 8
- CD: 1 \* 7 \* 8
#### Part2:
- Block: 8
- Warp: 8 \* 8
- Warp-phase: 8 \* 8 \* 8
- CD: (7 \* 8 + 1 \* 2) \* 8
$$\text{Total\_CD} \\= \frac{1*7*8+(7*8+1*2)*8}{8^4} \\= 0.126953125$$

PS：对于对称的矩阵，两种加载方式虽然计算方式不同，但是结果是一致的。

## 代码分析

```C++
#define SIZE 10

void main(int argc, char *argv)
{
  int myid, numprocs;
  int data[SIZE], i, x, low, high, myresult, result;
  char fn[255];
  char *fp;
  MPI_Init(&argc,&argv);
  MPI_Comm_size(MPI_COMM_WORLD,&numprocs);
  MPI_Comm_rank(MPI_COMM_WORLD,&myid);

  if (myid == 0) { /* Open input file and initialize data */
      strcpy(fn,getenv("HOME"));
      strcat(fn,"/data");
      if ((fp = fopen(fn,"r")) == NULL) {
          printf("Can’t open the input file: %s\n\n", fn);
          exit(1);
      }
      for(i = 0; i < SIZE; i++) fscanf(fp,"%d", &data[i]);
  }
  MPI_Bcast(data, SIZE, MPI_INT, 0, MPI_COMM_WORLD);
  x = SIZE/numprocs;
  low = myid * x;
  high = low + x;
  if(myid == numprocs - 1) high = SIZE;

  myresult = 0;
  for(i = low; i < high; i++)
      myresult += data[i];
  MPI_Reduce(&myresult, &result, 1, MPI_INT, MPI_SUM, 0, MPI_COMM_WORLD);
  if (myid == 0) printf("The result is %d.\n", result);
  MPI_Finalize();
}
```

1. **请问上述并行程序的功能是什么？**（2分）
并行计算一个整数数组中所有元素的总和。
2. **请问上述并行程序的并行执行的进程数是何时指定的，如何确定的？在程序中，使用什么函数得到了进程数的信息。**（2分）
进程数在程序启动时由用户通过 `mpirun -np 4 ./your_program` 命令行参数指定。在程序中，使用了函数 `MPI_Comm_size(MPI_COMM_WORLD,&numprocs)` 来将进程数写入变量 `numprocs` 。
3. **试分析上述并行程序对应的并行算法的时间复杂度。**（2分）
$\mathcal{O}(N/p + \log{p})$

注：分为计算复杂度和通信复杂度，通信复杂度在默认情况下（没有l指定特定互联网络）是log p。

1. **说明上述并行程序是如何对计算任务进行划分的。请问这种划分方式是循环划分还是块划分？试写出另一种划分方式的代码。**（2分）
Line 23-26 进行了块划分。另一种划分方式代码：

   ```C++
   for(i = myid; i < SIZE; i += numprocs)
       myresult += data[i];
   ```
2. **试对上述并行程序的加速比进行分析，并结合Gustafson定律分析问题规模趋于无穷的加速比。**（2分）
感觉 $\lim_{n\to \infty}{s} = 0$ ，那么 $\text{speedup}=\lim_{n\to \infty}{(1-s)p+s}=p$，接近于理论加速比。

以上解答具有极高不确定性，谨慎参考。

---

# 导出版本
