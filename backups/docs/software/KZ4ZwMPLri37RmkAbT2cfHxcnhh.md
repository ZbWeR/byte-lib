---
title: "计算机网络 | 2025"
id: KZ4ZwMPLri37RmkAbT2cfHxcnhh
college: software
collegeName: 软件学院
wikiUrl: "https://my.feishu.cn/wiki/KZ4ZwMPLri37RmkAbT2cfHxcnhh"
objToken: LXvNdQZYQofH3gxmjCDcxpcan0b
objType: docx
source: catalog
---

由于计网PPT知识多且杂，大伙酌情观看

> 📌 **注意**：标题带**星号(\*)**的表示考试不考！

> ~~只能把史整理成比较能看的史了~~
>
> 有编辑权限的同学注意不要折叠大标题，会让别的同学看不到折叠的内容

# 第一章 计算机网络和Internet

![](https://feishu.cn/file/TjrmbSB9ToAO8ExaxpHcAEwxnSh)

## Internet

**计算机网络**：两台以上具有独立操作系统的计算机通过某些介质连接而成的相互共享软硬件资源的集合体。

计算机网络向用户提供的最重要的两大功能：

- 连通
- 共享

Internet: **“由网络构成的网络”, *“*network of networks”**

- 松散分层
- 公共Internet与专用Intranet
- 对于Internet，硬件和软件、提供的服务上，都很复杂，无法给出一个明确的定义
- 我们只能从其**具体构成**和**提供服务**方面进行描述

### 具体构成描述

- 数以亿计的计算互连设备：

  - **主机（host）= 端系统（end system）**
  - 运行网络应用程序
- 分组(packet)交换：

  - *routers*, *switches*
- 通信链路(link)：

  - fiber, copper, radio, satellite
  - 传输速率 = 带宽(bandwidth)
- 网络 (Networks)：设备、路由器、交换机和链路的集合，由机构组织管理

![](https://feishu.cn/file/Vq1jbcpaOodMB3x0YXmc1dwonng)

### 服务描述

- 提供**网络应用程序**的基础设施

    允许终端系统上运行分布式应用程序，并彼此交换数据：

Web, email, games, e-commerce, database, VOIP, P2P file sharing

- 为分布式应用程序提供**通信服务接口（套接字接口）**

  - 无连接服务connectionless
  - 面向连接服务connection-oriented
  - 不提供数据传递时间保证（发送端到接收端）的服务

### 通信控制

**协议：**定义了两个或多个通信实体间所交换报文的**格式 (format)**和**次序 (order)**，以及在报文发送和/或接收或者其他事件方面所采取的**行动（响应）(actions)**。

**基本要素：**语法、语义、时序

> Protocols define the **format**, **order of messages sent and received** among network entities, and **actions taken** on message transmission, receipt
>
> 语法：用来规定用户数据与控制信息的格式
>
> 语义：对具体事件应发出何种控制信息，完成何种动作以及作出何种应答
>
> 时序：对事件实现顺序的详细说明
>
> - 分布式实体，交换消息(由协议管理)
> - 随时间流逝
> - 浏览协议的定义(显示格式、发送和接收消息的顺序以及所采取的操作)

### Internet标准

- IETF
- RFC，请求评论

## 网络边缘部分

**网络边缘：**

- 主机：客户机和服务器
- 服务器一般位于数据中心内

**接入网络，物理介质：**

- 有线通信链路
- 无线通信链路

**网络核心：**

- 互联的路由器
- 网络组成的网络

**端系统 (/主机)**
- 运行网络应用程序
- 处在网络的边缘
- 传统主机/网络计算机和瘦客户
**客户/服务器（C/S模型）**
- 客户请求，并接收服务器提供的服务e.g. Web browser/server; email client/server
**端对端模型（peer-to-peer model）**
- 极少或不采用专门服务器e.g. Gnutella, KaZaA

![](https://feishu.cn/file/YbYIb82AyoVW4BxR5kycJH4OnBg)

### 接入网络

一种粗糙的分类：

- 家庭接入网络
- 企业（学校、机构）接入网络（LAN）
- 广域无线接入网络

> 注意:
>
> 接入网络的带宽(**bps**)?
>
> 共享/独占?

### 物理介质

物理链路：在发送方和接受方间，传播位（bit）信号

**导引型媒体：**

信号在固态介质中有向传播, 如：光纤、双绞线和同轴电缆等

**非导引型媒体：**

信号在大气空间或外太空空间自由传播，如：无线电

### 端系统上的因特网服务

#### 面向连接服务

**目的:  在端系统间传送数据。**

- 握手：客户和服务器事先进入戒备状态，为接下来的分组交换做好准备

  - 如同Hello, hello back 这样的人类电话通信，在两个彼此通信的端系统之间建立“连接”
- TCP - Transmission Control Protocol ：Internet 的面向连接的服务**TCP 服务 [RFC 793]**

  - **可靠、顺序、字节流传输**： 丢失：确认和重传
  - **流量控制**：发送者不至于淹没接收者
  - **拥塞控制：**当网络拥塞时发送者降低发送速率

#### 无连接服务

**UDP - User Datagram Protocol** [RFC 768]: Internet 无连接服务

- 不可靠的数据传输
- 无流量控制
- 无拥塞控制

> **使用TCP的网络应用:**
>
> **HTTP** (Web), **FTP** (file transfer), **Telnet** (remote login), **SMTP** (email)
>
> **使用UDP的网络应用:**
>
> 流媒体, 视频会议, **DNS**, Internet电话

## 网络核心部分

网络核心部分：相互连接的路由器构成的网络
在这个网络中传送数据基本原理：
- **电路交换：**每次会话预留沿其路径（线路）所需的独占资源——电话网
- **分组交换：**数据以离散的数据块通过网络来发送

![](https://feishu.cn/file/LfaAbpnwOoXBewxrR04cBHmXn1c)

### 电路交换

网络资源（如带宽）被分片
**多路复用（Multiple Access）**
分片分配到会话
分片没有被会话使用的情况下，分片空载(不共享)
电路级性能（有保证）
要求呼叫建立——建立一个专门的端到端线路 (意味着每个链路上预留一个线路)
链路带宽分片
**频分FDM－frequency division multiplexing**, 按频率划分若干**频段**，每个频段专用于一个连接。
**时分TDM－time division multiplexing**, 时间划分为固定区间的**帧**，每帧再划分为固定数量的**时隙**，每一个时隙专用于一个连接，用于传输数据。

![](https://feishu.cn/file/LqtRbnedyotvkixftywcaSrFnec)

> **频分多路复用FDM(*frequency-division multiplexing*)**
>
> 链路的频谱由跨越链路创建的连接所共享。
>
> - 按频率划分若干*频段*，每个频段专用于一个连接。
> - *带宽bandwidth：*频段的宽度。如，4kHz。
>
> **时分多路复用TDM (*time-division multiplexing*)**
>
> 时间划分为固定区间的*帧*，每帧再划分为固定数量的*时隙*，每一个时隙专用于一个连接，用于传输数据。
>
> ![](https://feishu.cn/file/E91xblVjMoSazGx10E3cl2Aenuf)

#### 电路交换网络

每个链路可有*n* 条电路，能够支持 *n* 条同步连接。
通信过程：
- 在两台主机A、B之间创建一条专用的端到端连接，分别占用每条链路中的一条电路；
- 该连接获得链路带宽的1/*n*，进行通信。

![](https://feishu.cn/file/TUuGbyd7Goz3HRxHs4qcaBX1nZb)

### 分组交换

每个端到端的数据流被划分成分组

- 所有分组**共享**网络资源
- 每个分组**使用全部链路带宽**
- 资源**按需**使用

#### 分组交换两个关键网络核心功能

![](https://feishu.cn/file/YI1xbeOaIoP0vRxk3zwc9ikPnNV)

![](https://feishu.cn/file/EPkEbQGMhoZq5NxjfMecGB5On1c)

#### 主机：发送分组

主机发送功能：
- 首先接收应用层消息
- 然后将其分解为较小的块，成为分组(packets)，设为 *L* bits
- 以传输速率( *transmission rate* ) *R* bits/sec 发送到接入网

  - 链路传输速率，即链路容量(link capacity)，或链路带宽(link bandwidth )

![](https://feishu.cn/file/IvV8bIGX1oxkosxwrE9cdEQJnXc)

![](https://feishu.cn/file/VTGnbCHSmovHdwxbIktcqOR1nYd)

#### 存储转发

![](https://feishu.cn/file/JHrDbb0BAoNcohx1MW9crw7wnpg)

**分组传输时延：**将 *L* 比特的分组传输（推出）到速率为 *R* bps的链路需要花费 *L*/*R* s

*存储转发：*整个分组必须都到达路由器后才能传输到下一段链路

端到端时延 = 2 *L*/*R* （假定零传播时延）

![](https://feishu.cn/file/HiEBbxuJHoxCdKxRTwAcNWcWnOd)

#### 统计复用

![](https://feishu.cn/file/SrpfbygjHoAfuFxAwD6cwUwcnEc)

A & B 分组没有固定的顺序——统计复用。

在时分复用中，每个主机获得各TDM循环帧的固定时隙。

#### 资源竞争

**资源需求总量可以大于可获得资源的总量**

- **拥塞：**采用分组队列，等待使用链路
- **存储转发：**分组每次转发1站

  - 在1个链路上传输
  - 每经过1个链路转发1次
  - 转发分组前，要求收到完整分组

#### 排队

分组排队及丢失：如果某段时间内，链路上分组到达速率（bps）大于传输速率（bps）：

- 分组将**排队**，等待在出链路上发送
- 如果路由器缓存空间已满，分组会被**丢弃**

#### 分组交换网络的分类

- **数据报网络: TCP/IP**

  - 分组目的地址决定下一跳
  - 会话期间路由可以改变
  - 比方：驱车逐段问路
- **虚电路网络: X.25, FR, ATM\***

  - 每个分组有1个标签  (虚电路号VCID，virtual circuit ID)，标签决定下1跳
  - 连接建立时确定固定的路径，并且将保持于整个会话期间
  - 路由器必须为每个连接维护状态信息

### 比较分组交换与电路交换

分组交换允许更多的用户使用网络

**电路交换**的主要特点
- 电路交换通常采用**面向连接方式**
- **先呼叫建立连接**，实现端到端的**资源预留**
- **预留的资源**包括：链路带宽资源、交换机的交换能力
- 电路交换连接建立后，物理通路被通信双方**独占，资源专用**，即使空闲也不与其他连接共享
- 由于建立连接并预留资源，因此传输性能好；但如果传输中发生设备故障，则传输被中断
无法应对互联网中广泛存在的“突发”（Burst）流量

**分组交换**（packet switching）
- 将**大报文拆分成多个小分组**
- 通信双方以**分组**为单位、使用**存储-转发机制**，实现数据交互的通信方式
- **以分组作为数据传输单元**
- 每个分组的**首部都含有地址**（目的地址和源地址）等控制信息
- 每个分组在互联网中**独立地选择传输路径**
- 支持灵活的**统计多路复用**

对于分组交换：

- **优点：适合大量的突发数据传输**

  - 资源共享
  - 简单, 不需要建立连接
- **缺点：过渡竞争导致分组延迟与丢失**

  - 需要可靠数据传输、拥塞控制协议

### 典型交换方式的比较\*

![](https://feishu.cn/file/ADombCFSvojFj9xKWGrcFMpnnSf)

### 网络的分类\*

![](https://feishu.cn/file/Fx2TbHJu6oDjhxxSxKacqZjzniO)

- **虚电路网络一定是面向连接的。**
- **数据报网络既可以提供面向连接的服务也可以提供无连接的服务。**如：Internet为网络应用既提供面向连接的传输服务 (TCP)，也提供无连接的传输服务(UDP)。

## Internet主干/ISP的结构组成

![](https://feishu.cn/file/WBozbtaYVoU1xkxaOXkcorlOn7f)

### Internet结构组成：网络的网络

- 松散分层，由众多网络构成的网络
- 构成Internet核心主干: “第一层” ISPs ＝National Backbone Provider (NBPs)国家/国际级ISP

![](https://feishu.cn/file/J4o7bJXtoojzlOxNRzIc1y0cnqb)

### 第二层ISP（区域级ISP）

“第二层”ISPs: 较小的(通常是区域级的) ISPs

连接到1个或多个 tier-1 ISPs，也可能连接其他 tier-2 ISPs

![](https://feishu.cn/file/J2Qcb2DiFoJHEGxdmwdc1yS5nth)

### **Tier-3 ISP(本地ISP或接入ISP)**

“Tier-3” ISPs and local ISPs

最后的接入网络 (最接近端系统)

![](https://feishu.cn/file/Cdvxb5V2hoV720x9TWGcbnwRnzd)

### **Internet结构组成与分组传送**

一个分组可能要穿越很多网络

![](https://feishu.cn/file/T3GgbqZ1fooLpOx98hscpJg7n5c)

## 分组交换网络中的延迟、丢失和吞吐量

分组丢失和延迟的产生原因：

路由器分组缓冲区队列

- 分组到达输出链路的速率超过输出链路的容量，产生延迟，甚至丢失
- 分组在缓冲区队列排队，按序等待

![](https://feishu.cn/file/DqSCbgEVsocm9YxEQazcrp1knGc)

### 分组延迟

1. **节点处理时延 Nodal processing delay:**

   - 检查错误位
   - 选择输出链路
   - 高速路由器处理延迟－微秒级
2. **排队时延 Queueing delay:**

   - 等待被发送到输出链路上的时间
   - 取决于路由器的拥塞程度

![](https://feishu.cn/file/PipebVtU2oHvIYxypH9cI5Ggnrd)

1. **传输时延 Transmission delay:**

   - R=链路带宽 (bps)
   - L=分组长度 (bits)
   - 发送分组比特流的时间 = L/R
2. **传播时延 Propagation delay:**

   - d = 物理链路的长度
   - s = 介质的信号传播速度 (\~2x10(8) m/sec)
   - 传播延迟 = d/s

> **注意：**s和R是两个完全不同的速度参量！

**总节点延迟**

![](https://feishu.cn/file/L5AEbkRBFoC17rxtgXTc6RGXnfd)

### 往返时间RTT （Round-Trip Time）

**表示从发送方发送完数据，到发送方收到来自接收方的确认总共经历的时间。**

![](https://feishu.cn/file/JG9SbaXKwoAoCVxY4ffckijenKc)

![](https://feishu.cn/file/EIcxb7Y1toWkG5xhJxocVIVbn7b)

### 流量强度

R = 链路带宽 (bps)

L = 分组长度 (bits)

a = 平均分组到达率（average packet arrival rate）

![](https://feishu.cn/file/PPhYbbdMcoxfwvxUasscJsnBngg)

![](https://feishu.cn/file/SEnDbzuaLoB79JxOg5rcuu6wnif)

- La/R \~ 0: 分组稀疏到达，无队列，平均排队延迟极小接近于0
- La/R -> 1: 分组猝发到达，形成队列，队列长度迅速增加，排队延迟大幅增大
- La/R > 1: 输出队列平均位到达速率超过送走这些位的极限速率，输出队列持续增长，排队延迟趋于无穷大**。**

### 分组丢失

- 路由器输入链路和输出链路的缓冲区容量有限
- 当分组到达路由器输入链路发现缓冲区已满，则路由器只好**丢弃**分组
- 当分组在路由器内部要转发到输出链路时发现输出缓冲区队列已满，路由器只好**丢弃**分组
- 丢失的分组可能被前路由节点、源节点**重传，或不重传**
- 丢包率或分组丢失率（packet loss rate/ratio**）**

### **“实际”因特网延时及路由**

- **traceroute** 诊断程序，在任何因特网主机上运行。traceroute 程序可追踪源和目的之间经过的路由。
- 当用户指定一个目的主机时，源主机中的该程序朝目的地发送多个特殊的分组，中间通过一系列路由器。对所有路由器 i：

  - **发送3个分组**，该分组在朝着目的地的路径上到达路由器 *i*
  - 路由器 *i*  将向发送方返回分组
  - 发送方度量传输和响应间的时间间隔

### 吞吐量（throughput）

网络吞吐量：

- 单位时间内整个网络传输数据的速率或分组数
- 单位：bps或data packets per second

吞吐量：接收端接收到数据的比特速率 (bps )

- 瞬时吞吐量：某一瞬间的吞吐量
- 平均吞吐量：一段时间内的吞吐量均值

![](https://feishu.cn/file/TPnebM3UnoRfT8xZ4p8cqP8Rn1O)

![](https://feishu.cn/file/GSglbZxXVo7CwXxBU5JcKYRDn0e)

**瓶颈链路（Bottleneck Link）：**link on end-end path that constrains  end-end throughput

在端到端路径中制约吞吐量的链路

## 协议层及其服务模型

### 分层的体系结构

#### **ISO/RM模型与TCP/IP模型比较**

- 7层模型与4层模型

  - TCP/IP模型的网络接口层定义主机与传输线路之间的接口，描述了链路为无连接的互联网层必须提供的基本功能
  - TCP/IP模型的互联网层、传输层与OSI模型的网络层、传输层大致对应
  - TCP/IP模型的应用层包含了OSI模型的表示层与会话层
- 基本设计思想：通用性与实用性

  - OSI：先有模型后设计协议，不局限于特定协议，明确了服务、协议、接口等概念，更具通用性
  - TCP/IP模型：仅仅是对已有协议的描述
- 无连接与面向连接

  - OSI模型网络层能够支持无连接和面向连接通信
  - TCP/IP模型的网络层仅支持无连接通信（IP）

![](https://feishu.cn/file/CCQ3bUHKKoNYo8xOEVtcP9Xbnvc)

![](https://feishu.cn/file/JcNVbKpydoEWtnxiig9cAU1Tn2g)

### ISO/OSI RM, TCP/IP, Internet体系结构

![](https://feishu.cn/file/XCwBbiZ4ToDfelxblakc7i3PnRb)

> **ISO/OSI RM**
>
> - 表示层：允许应用程序解释数据的含义，实现数据格式的转换、数据压缩及加解密等。
> - 会话层：对数据传输进行管理，包括数据交换的定界、同步，建立检查点等。

### 逻辑通信

各层：
- **分布式**
- 在各节点的网络实体(entities) 实现了各层的功能
**主机实现5层功能，路由器和交换机实现2-3层功能。**
- 网络实体完成功能动作, 对等实体交换消息
**实体:** 定义自身功能的硬/软件的集合
**对等实体:** 两台计算机上同一层所属的程序、进程或实体称为该层的对等程序、对等进程或对等实体。

![](https://feishu.cn/file/B3gqbmenXoVr53xME0qcSiPwnGg)

### Internet协议栈

- ***application:*** 支持网络应用，报文传送

  - HTTP, IMAP, SMTP, DNS
- ***transport:*** 主机进程-进程之间数据传送

  - TCP, UDP
- ***network:*** 源-目的主机之间数据报路由

  - IP, routing protocols
- ***link:*** 邻居节点之间数据传递

  - Ethernet, 802.11 (WiFi), PPP
- ***physical:*** bits “on the wire”

![](https://feishu.cn/file/ESnRbtXMRoPx2LxFIOvcxQx3nlr)

### 协议分层与数据

**各层发方从上层到下层，收方从下层到上层传递数据**

- 发方添加头部信息创建新的数据单元，收方去掉头部
- 传递新的数据单元到下层/上层
- 各层传送不同的**协议数据单元PDU (Protocol Data Unit)**。

![](https://feishu.cn/file/AJpAbwemVoj93Gx7aheclM2onVf)

### 实体、协议、服务和服务访问点

- **实体 (entity)** ：表示任何可发送或接收信息的硬件或软件进程。
- **协议：**控制两个对等实体进行通信的规则的集合。

  - 在协议的控制下，两个对等实体间的通信使得本层能够向上一层提供**服务**。
  - 要实现本层协议，还需要使用下层所提供的服务。
- 在同一系统中相邻两层的实体进行交互（即交换信息）的地方，通常称为**服务访问点 SAP (Service Access Point)**。
- SAP 是一个抽象的概念，它实际上就是一个逻辑接口。

![](https://feishu.cn/file/S99IbRlXOooq6txCauncnwoYnKc)

![](https://feishu.cn/file/ZhODbQjZioGGTyxze8AcrtM4nZd)

### 服务、分层和封装

![](https://feishu.cn/file/OoYNb2FYJo039WxRtdVcScvQneb)

![](https://feishu.cn/file/Ul73bWsYfoAYWix3mxZcHhQonhE)

![](https://feishu.cn/file/KEWRbk5LUoamvAx9duvcCog9nSc)

![](https://feishu.cn/file/T6o9bHdJMomWPtx0p9HcScxCngc)

![](https://feishu.cn/file/I0FIbj2iwotj6lxntQNcGPXdnXe)

## 攻击威胁下的网络

攻击方式：

- 植入恶意软件
- 攻击服务器和网络基础设施
- 嗅探分组
- 伪装
- 修改或删除报文

# 第二章 应用层

![](https://feishu.cn/file/Q8yTbB7i8oqLGHx2DrEcDpfen6e)

## 应用层协议原理

**研发网络应用程序的核心：**

- 写出能够运行在不同的端系统并通过网络彼此通信的程序
- 例如，Web：Web服务器软件和浏览器软件通信

### 网络应用程序体系结构

#### 客户机/服务器体系结构

- 服务器

  - 总是打开的主机
  - 具有固定的、众所周知的IP地址
  - 主机群集常被用于创建强大的虚拟服务器
- 客户机

  - 同服务器端通信
  - 可以间断的同服务器连接
  - 可以拥有动态IP地址
  - 客户机相互之间不直接通信

![](https://feishu.cn/file/VbKnbN9YvodIqWxEKJRc3moKnKd)

#### P2P体系结构

- 没有总是打开的服务器
- 任意一对主机直接相互通信
- 对等方间歇连接并且可以改变IP地址
- 例如：Gnutella
优点：自扩展性
缺点：难以管理

![](https://feishu.cn/file/B3DFbQr4uo8tcZx0ve2cQLG0nAe)

#### **客户机/服务器和P2P混合的体系结构**

![](https://feishu.cn/file/UUn9b6itooEc38xkW0QcB0ornQd)

## 进程通信

- **进程：运行在端系统中的程序**
- 同一主机上的两个进程通过内部进程通信机制进行通信
- 不同主机上的进程通过交换报文相互通信

> **客户进程：**发起通信的进程
>
> **服务器进程：**等待联系的进程
>
> 注意：具有P2P体系结构的应用程序既有客户进程又有服务器进程。

## **进程与计算机网络的接口-套接字**

**套接字又叫做应用程序编程接口API**

用户通过API对传输层的控制仅限于：

- **选择传输协议**
- **设定几个参数**

进程通过它的套接字在网络上发送和接收报文

套接字类比于**门户**

- 发送进程把报文推出门户
- 发送进程假定门户到另外一侧之间有传输设施，该设施可以传送报文到接收进程

![](https://feishu.cn/file/W7GebckJeo4k3dxepyyciwGnnLf)

## 进程寻址

主机上的进程可以有多个，网络中有多个主机，每个主机上有多个进程。

![](https://feishu.cn/file/PeSPb2E8SooPo8xowVKcjU8kni7)

## 应用层协议

**定义内容：**

- 交换的报文 (messages) 类型如请求报文、应答报文
- 报文类型的语法报文中的各个字段及其详细描述
- 报文语义即包含在字段中的信息的含义
- 规则进程何时、如何发送报文及对报文进行响应

应用层的两类协议：公共领域协议和专用协议。

- **公共领域协议：**

  - 由RFC文档定义
  - 可供大家使用
  - 例如：HTTP，SMTP
- **专用协议：**

  - 如KaZaA，zoom，Skype等

**应用传输服务需求：**

- **数据完整性**一些应用 （如：实时音频）能容忍一定程度的数据丢失另一些应用（如：文件传输，telnet）需要100％可靠的数据传输
- **定时**一些应用（如：因特网电话、多方游戏）要求低时延
- **带宽和吞吐量**一些应用（如：多媒体）必须要达到所需带宽另一些应用（弹性应用）根据需要充分利用可供使用的带宽
- **安全**加密，数据完整性等

## 因特网传输协议提供的服务

### TCP服务

- 面向连接的服务：在客户机程序和服务器程序之间必须建立连接
- 可靠的传输服务： 接收和发送进程间
- 流量控制: 发送方不会淹没接收方
- 拥塞控制: 网络出现拥塞时抑制发送进程
- 没有提供：时延保证，最小带宽保证，安全性

### UDP服务

- 不可靠数据传输
- 没有提供：建立连接，可靠性，流量控制，拥塞控制，时延和带宽保证

## 服务器进程工作方式

- **循环方式(iterative mode)**

  - 一次只运行一个服务进程
  - 当有多个客户进程请求服务时，服务进程就按请求的先后顺序依次做出响应 (阻塞方式)
- **并发方式(concurrent mode)**

  - 可以同时运行多个服务进程
  - 每一个服务进程都对某个特定的客户进程做出响应 (非阻塞方式)
- **无连接循环方式服务**

  - 使用无连接的UDP服务进程通常都工作在循环方式，即一个服务进程在同一时间只能向一个客户进程提供服务。(顺序服务)

    > 服务进程收到客户进程的请求后，就发送UDP用户数据报响应该客户
    >
    > 对其他客户进程发来的请求则暂时不予理睬，这些请求都在服务端的队列中排队等候服务进程的处理
    >
    > 当服务进程处理完毕一个请求时，就从队列中读取来自下一个客户进程的请求，然后继续处理

    ![](https://feishu.cn/file/Ikd0bNRICoHy4axdtIQcTHAFn3e)
- **面向连接的并发方式服务**

  - 面向连接的TCP服务进程通常都工作在并发服务方式，服务进程在同一时间可同时向多个客户进程提供服务。(并发服务)
  - 在TCP服务进程与多个客户进程之间必须建立多条TCP连接，每条TCP连接在其数据传送完毕后释放
  - 一个TCP连接对应一个（熟知）服务端口
  - 主服务进程在熟知端口等待客户进程发出的请求。一旦收到客户的请求，就创建一个从属服务进程，并指明从属服务进程使用临时套接字与该客户建立TCP连接，然后主服务进程继续在原来的熟知端口等待向其他客户提供服务

  ![](https://feishu.cn/file/Bq5bb4kcyocuDXxBjbJcC5umnrd)

![](https://feishu.cn/file/DRCibJMSGo98HtxMFYbcpe9JnOf)

## Web应用和HTTP协议

### 常用术语

- 网页（Web页，或称文档）由许多对象组成。
- **Web对象**就是文件，可以是**HTML文件, JPEG图像, Java applet, 音频文件…**
- 多数网页由单个基本**HTML**文件和若干个所引用的对象构成
- 每个对象被一个**URL**(**Uniform Resource Locator, 统一资源定位符**)寻址

![](https://feishu.cn/file/VXklbwnCqoufrpxdl8mcNXZEnLf)

### HTTP概述

**HTTP: 超文本传输协议**
**hypertext transfer protocol**
Web的应用层协议
**client/server模式**
client: 浏览器browser请求, 接收, “解释显示” Web对象
server: Web服务器响应请求，发送 Web对象
**HTTP使用TCP：**
- 客户初始化一个与HTTP服务器80端口的TCP连接 (创建套接字)
- HTTP服务器接受来自客户的TCP连接请求, 建立连接
- Browser (HTTP client)和Web服务器 (HTTP server) 交换HTTP消息(应用层协议消息)包括HTTP请求和响应消息
- 最后结束(或叫关闭)TCP连接

![](https://feishu.cn/file/Z01eby7GRo4BqYxpeMfcuEgenie)
**HTTP是无状态协议**
HTTP服务器不维护客户先前的状态信息
> PS
>
> - 维护状态的协议非常复杂!
> - 必须维护过去历史 (状态信息)
> - 如果server/client崩溃, 它们各自的状态视图可能不一致, 因此必须保持协调一致。

### HTTP连接

根据HTTP协议使用TCP协议的不同方式介绍HTTP连接的两种类型

**非持久HTTP连接**
每个TCP连接上只传送一个对象，下载多个对象需要建立多个TCP连接
**HTTP/1.0使用非持久HTTP连接**

**持久HTTP连接**
一个TCP连接上可以传送多个对象
**HTTP/1.1默认使用持久HTTP连接**

![](https://feishu.cn/file/VKoBbCunnooOXRxA8H5cXl9unUb)

### 响应事件模型

定义**往返时间RTT(Round-Trip Time):**
1个分组从客户主机到服务器再回到客户主机所花费的时间。
HTTP 响应时间 (每个对象)：
- 1个RTT用于建立TCP连接
- 1个RTT用于HTTP请求/响应消息的交互
- 对象/文件的传输时间
**非持久HTTP响应时间：**
**total = 2RTT + file transmit time**
**TCP连接的“三次握手”过程：**
- 客户机发送一个TCP连接请求报文
- 服务器回送一个TCP确认响应报文
- 客户机向服务器发送一个包含“ HTTP请求”与“TCP确认”的报文

![](https://feishu.cn/file/XpmqbHaQOoSU4hxCpAMcwvkBnGb)

![](https://feishu.cn/file/SH48brM4qoavOvxkolicaACpnrh)

### HTTP报文格式

2类HTTP报文：**请求报文*request*, 响应报文*response***

#### 请求报文 HTTP **request** message

![](https://feishu.cn/file/QBjabJX3xoIQiSxSREocRbKqnwd)

![](https://feishu.cn/file/Tq2LbHbpOoqXCFx9TEAcSiuqnVb)

![](https://feishu.cn/file/JxKMbEjtroP0HSx7E4acqv4rngh)

![](https://feishu.cn/file/PF46bW7zFo7yDdxQooIcNc8Wnmd)

> HTTP 请求方法：
>
> https://www.runoob.com/http/http-methods.html
>
> HTTP0.9只有GET方法
>
> HTTP1.0 定义了三种请求方法： GET, POST 和 HEAD方法。
>
> HTTP1.1 新增了六种请求方法：OPTIONS、PUT、PATCH、DELETE、TRACE 和 CONNECT 方法
>
> GET请求指定的页面信息，并返回实体主体。
>
> HEAD类似于 GET 请求，只不过返回的响应中没有具体的内容，用于获取报头
>
> POST向指定资源提交数据进行处理请求（例如提交表单或者上传文件）。数据被包含在请求体中。POST 请求可能会导致新的资源的建立和/或已有资源的修改。
>
> PUT从客户端向服务器传送的数据取代指定的文档的内容。
>
> DELETE请求服务器删除指定的页面。
>
> CONNECT HTTP/1.1 协议中预留给能够将连接改为管道方式的代理服务器。
>
> OPTIONS允许客户端查看服务器的性能。
>
> TRACE回显服务器收到的请求，主要用于测试或诊断。
>
> PATCH是对 PUT 方法的补充，用来对已知资源进行局部更新 。
>
> 打开Edge浏览器，演示Internet选项：Edge or Chrome, Developer Tools -> Network
>
> 使用PUT时，必须明确知道要操作的对象，如果对象不存在，创建对象；如果对象存在，则全部替换目标对象。同样POST既可以创建对象，也可以修改对象。但用POST创建对象时，之前并不知道要操作的对象，由HTTP服务器为新创建的对象生成一个唯一的URI；使用POST修改已存在的对象时，一般只是修改目标对象的部分内容。

#### 响应报文HTTP response message

![](https://feishu.cn/file/OdJUbFpqyoOgIVx4kbScjO81nhb)

![](https://feishu.cn/file/CvSPbaObsodX3QxpPTJcHBNsn7d)

### HTTP/2

**关键目标：降低多目标对象HTTP请求时的延迟。**

**HTTP/1.1: 单个TCP连接中引入多个流水线GET请求**
- 服务器对GET请求进行有序响应（FCFS：先到先服务调度）
- 使用FCFS时，较小目标对象必须等待大目标对象先行传输（ head-of-line (HOL) blocking ）
- 丢失恢复（重传丢失的TCP报文段）使对象传输停滞

**HTTP/2：**[RFC 7540, 2015] **提高了服务器向客户端发送对象的灵活性：**
- 方法、状态代码、大多数标头字段与 HTTP 1.1 未更改
- 基于客户端指定的对象优先级（不一定是FCFS）的请求对象的传输顺序
- 将未请求的对象推送到客户端
- 将对象划分为帧，安排帧以减轻 HOL 阻塞

#### 减轻线头阻塞HOL

![](https://feishu.cn/file/Ff0RbwUaqo07mlx3L2FcjHK4nxc)

![](https://feishu.cn/file/Uhu8b27d0oeciVxb3VKcBK81nUd)

### HTTP2 to HTTP3

通过单个TCP连接的HTTP/2意味着：

从数据包丢失中恢复仍然使所有对象传输停止

像HTTP 1.1中一样，浏览器具有打开多个并行TCP连接的动机，以减少停顿，提高整体吞吐量

普通TCP连接上没有安全性

**HTTP/3：**通过**UDP**增加每个对象的错误和拥塞控制（更多流水线）的安全性

有关传输层中HTTP/3、QUIC、QPACK更多信息，[**https://quicwg.org/**](https://quicwg.org/)

### HTTP1，2，3

![](https://feishu.cn/file/B5BHbL8mooFGZRxBlT0cM6Mpncb)

### Cookies：跟踪用户

HTTP GET/响应交互是无状态的，不保存客户信息。
Cookie：允许Web站点跟踪、识别用户；服务器可以限制用户访问，或把内容与用户身份关联。
包括四个部分：
- 在**HTTP响应报文**中有一个cookie 首部行
- 在**HTTP请求报文**中有一个cookie 首部行
- **用户主机**中保留有一个 **cookie 文件**并由浏览器管理
- **Web站点的后端数据库**保存cookie

**有状态协议：**客户端对X进行两项更改，或根本不进行更改
![](https://feishu.cn/file/G38sbSZODoxxDnxmEcacszRsnic)
如果网络连接或客户端在时间 *t’*   崩溃怎么办？

> 基于HTTP协议具体实现描述Cookie实现过程。
>
> 1，session 在服务器端，cookie 在客户端（浏览器）
>
> 2，session 默认被存在在服务器的一个文件里（不是内存）
>
> 3，session 的运行依赖 session id，而 session id 是存在 cookie 中的，也就是说，如果浏览器禁用了 cookie ，同时 session 也会失效（但是可以通过其它方式实现，比如在 url 中传递 session_id）
>
> 4，session 可以放在 文件、数据库、或内存中都可以。
>
> 5，用户验证这种场合一般会用 session
>
> **cookie保存在客户端，session保存在服务器端，**
> **cookie**目的可以**跟踪会话，**也可以**保存用户喜好或者保存用户名密码**
> **session用来跟踪会话**

#### Cookies技术的重要方面

- cookie头部行在**HTTP响应消息**中
- cookie头部行在**HTTP请求消息**中
- cookie文件保存在**用户主机中**并被用户浏览器管理
- cookie也保存在Web站点的**后端数据库**

![](https://feishu.cn/file/VLM7bPAcUoGf4wx2X9hc3XWznhc)

#### cookies的作用

**cookies 可以用来：**

- authorization 标识用户
- shopping carts 维护购物车列表
- recommendations 推荐商品
- user session state 在无状态的HTTP之上建立用户会话层(Web e-mail)

**cookie 如何保持状态？**

- **在协议端点：**在多个事务上维护发送方/接收方的状态
- **在消息中：**HTTP 消息中的 Cookie 携带状态

> **cookies 与隐私：**
>
> - cookie 允许网站在其网站上了解您的很多信息。
> - 第三方持久性 Cookie（跟踪 Cookie）允许跨多个网站跟踪通用身份（Cookie 值），广告公司通过网站获得用户信息
> - Cookie第三方跟跟踪：https://zhuanlan.zhihu.com/p/34591096
>
> Cookie 可用于：
>
> - 跟踪给定网站上的用户行为（**第一方 Cookie**）
> - 跟踪多个网站（**第三方 Cookie**）上的用户行为，而无需用户选择访问跟踪网站！
> - 跟踪可能对用户不可见：
> - 不是显示广告触发HTTP GET到跟踪器，可能是一个不可见的链接
>
> 通过 Cookie 进行第三方跟踪：
>
> - 默认情况下在火狐浏览器、Safari 浏览器中禁用
> - 将于 2023 年在 Chrome 浏览器中禁用

### web缓存（代理服务器 proxy）

**目标: 代表起始服务器满足HTTP请求**

- 用户配置浏览器: Web 访问经由缓存
- 所有HTTP请求指向缓存

  - 对象在缓存中：缓存器返回对象
  - 否则缓存器向起始服务器发出请求，接收对象后转发给客户机
- 缓存器既是服务器又是客户机
- 一般地，Web缓存器既是服务器又是客户机
- 典型的缓存器被ISP提供（大学、公司或居民ISP）
- 服务器在响应头部告知目标缓存是否允许：
![](https://feishu.cn/file/RkrGbKdMooO4whxIT1bcDy5Ondg)

![](https://feishu.cn/file/ANQFbPoKIoHrluxod80caKRwnQb)
**为什么需要Web缓存器?**
- 减少对客户机请求的响应时间
- 减少内部网络与接入链路上的通信量
- 能从整体上大大降低因特网上的Web流量

**结论：**
- 浏览器从请求一个对象到接收到的时间，**总延时  = 因特网时延 (2s)+接入链路时延 +局域网时延**

  - 与流量强度有关（比特到达率/推出率）
  - 流量强度为0.15的通信量最多数十毫秒的时延，可**忽略**
- **接入链路时延**

  - 与接入流量强度 (路由器之间)有关
  - 流量强度接近**1**，链路时延**非常大或无限增长**
- **总延时**
    **= 因特网时延+接入链路时延+局域网时延**

![](https://feishu.cn/file/PBCVb36W1ouyoBx0AksczqzHnvb)

![](https://feishu.cn/file/XI7rbS4MDokWnmxlt7ccPAUcnRc)

![](https://feishu.cn/file/OnYQb55wloomOFxjQZbcR1Yrnaf)

![](https://feishu.cn/file/IPQFbOHeDoeaUXxMoLwc0w6vnHd)

![](https://feishu.cn/file/S7fPbQOxgoMrGExvBXkcOTMXnW7)

#### 条件GET方法

**高速缓存：**

- 减少响应时间；
- 存放在缓存中的对象拷贝可能是旧的，即保存在起始Web服务器中的对象可能已经被修改。

**条件GET目的：**

- **证实缓存器中的对象是否为最新**
- Web服务器回发**响应报文**：包括对象的最后修改时间

                                            **Last-modified：<date>**

- 缓存器：在**请求报文**中包含对象最后修改时间，**If-modified-since: <date>**
- Web服务器：如果对象是最新的则响应报文中不包含对象

          **304 Not Modified** (HTTP/1.1 304 Not Modified)，并且实体为空。

![](https://feishu.cn/file/ZXIgb3uTloslwXx1efCcXes2n3g)

## 文件传输协议FTP（**File Transfer Protocol）**

![](https://feishu.cn/file/Zza3bQTVRoKvtxxNEiGcHsC4nrb)

传输文件到远程主机/从远程主机下载文件

- client/server模式

  - *client:* 发起传输的一方
  - *server: 远程主机*

> ftp: RFC 959
>
> ftp服务器: 端口号 **21**

### FTP传输协议过程

**独立的控制连接, 数据连接**

> FTP协议中存在两种连接

- FTP客户首先发起建立1个与FTP服务器**端口号21**之间的**TCP控制连接**，指定TCP作为传输层协议
- 客户在建立的控制连接上获得身份认证
- 客户在建立的控制连接上发送命令来浏览远程主机的目录
- 当服务器接收到1个文件传输命令时, 在服务器**端口号20**创建1个与客户的**TCP数据连接**
- 1个文件传输后，服务器结束这个TCP数据连接
- 服务器创建第2个TCP与客户的数据连接来传输下一个文件
- 控制连接：带外发送控制信息
- FTP 服务器要维护用户状态信息：当前目录, 先前的身份认证

![](https://feishu.cn/file/MzwNbQ8eJoHsAtxmUtmcPpQvnIh)

> 控制连接：
>
> - USER-PI(protocol interpreter)：用户协议解释器
> - SERVER-PI：服务器协议解释器
>
> 数据连接：
>
> - user-DTP(Data Transfer Process)：用户数据传输进程
> - server-DTP：服务器数据传输进程

![](https://feishu.cn/file/SbEnbqurDojTP2xzn7Icq5apngg)

![](https://feishu.cn/file/D8zTbMWMno2d6IxfLxZczX21nYe)

### FTP数据连接建立方式

- 主动模式:

  - 客户端发送PORT命令PORT h1,h2,h3,h4,p1,p2 （h1-h4是IP地址，p1-p2是端口号）
  - 服务器根据PORT命令指定的客户端地址和端口号发起数据连接
- 被动模式:

  - 客户端发送PASV命令
  - 服务器返回监听的地址和端口号
  - 客户端发起数据连接

### FTP命令和应答

常见命令:
- 在控制连接上发送ASCII文本
- `USER `*`username`*
- `PASS `*`password`*
- `LIST`：返回当前远程目录的文件列表
- `RETR filename`：获取远程主机当前目录下的1个文件(get)
- `STOR filename`：存放1个文件到远程主机当前目录下(put)

常见应答:
- 状态码及其相应短语 (同 HTTP)
- 331 Username OK, password required
- 125 data connection already open; transfer starting
- 425 Can’t open data connection
- 452 Error writing file

## **因特网中的电子邮件SMTP,POP3,IMAP**

电子邮件的3个主要组成部分:
- **用户代理 user agents**
- **邮件服务器 mail servers**
- **简单邮件传送协议 SMTP**
用户代理 User Agent
- 也就是邮件阅读器，如Outlook, foxmail等
- 允许用户阅读、回复、转发、保存、编辑邮件消息
- 传出/传入消息存储在服务器上

![](https://feishu.cn/file/EdAEbRt8Soi8GVxqo8CcACrLnyg)

### 邮件服务器

邮件服务器 mail servers:
- 邮箱 mailbox 存放用户接收的邮件消息
- 外出（待发送）邮件的邮件队列
SMTP protocol
邮件服务器之间以SMTP协议发送电子邮件
- “client”: 发送邮件服务器
- “server”: 接收邮件服务

![](https://feishu.cn/file/OYOwbFas9ocBdIxwAvBctVpbnnf)

### SMTP

客户使用TCP来可靠传输邮件消息到服务器端口号25
- **直接传送:** 从发送服务器到接收服务器
传输的3个阶段
- SMTP 握手（问候）
- SMTP 消息传输
- SMTP 结束
命令/应答交互 (类似 HTTP)
commands: **ASCII文本格式**
response: 状态码及其短语

![](https://feishu.cn/file/YyoGbW0FUoS4nfxlejwcekRknle)

> SMTP客户和服务器的命令交互见右侧

#### 总结

- SMTP使用**持久连接**
- SMTP 要求邮件消息(header & body) 必须是**7-bit ASCII**
- SMTP服务器使用CRLF.CRLF 来判断邮件消息的结束

与HTTP的比较:

- **HTTP: 拉协议**

  - 用户使用HTTP从服务器拉取信息。其TCP连接是由想获取文件的机器发起。
- **SMTP: 推协议**

  - 发送邮件服务器把文件推向接收邮件服务器，其TCP连接是由要发送文件的机器发起。
- 都有ASCII 命令/应答交互, 状态码
- HTTP: 每个对象封装在它各自的HTTP响应消息中发送
- SMTP: 一个邮件内各个对象置于同一个邮件消息的多部分发送

### 邮件消息的格式

![](https://feishu.cn/file/GE6FbFpcAoMuK9x9EwVchksRndf)

![](https://feishu.cn/file/IFOobWw50o83C1xIEnhcfB0EnGb)

![](https://feishu.cn/file/K0m7b8G3CoipvOxaARbc7Fggn3e)

### 邮件访问协议

![](https://feishu.cn/file/NO88bYSY2oN9UixcodOcH0JQndH)

- **SMTP: 发送/存储邮件到接收方的邮件服务器。**

  - **发送方：**用户代理使用 SMTP 将邮件推入其邮件服务器
  - 邮件服务器再用 SMTP 将邮件转发到接收方的邮件服务器
- **邮件访问协议：接收方**通过用户代理使用从其邮件服务器上取回邮件。**取邮件是一个拉操作，SMTP是一个推协议。**

  - **POP** (**Post Office Protocol** [RFC 1939])：**110**端口号

    - 身份认证 (代理 <-->服务器)、下载邮件；**POP3**
  - **IMAP** (**Internet Mail Access Protocol** [RFC 1730])：**143**端口

    - 更多的特性，允许用户像对待本地邮箱那样操纵远程邮箱的邮件，包括存储邮件到邮件服务器上等操作。
  - **HTTP:** gmail, Hotmail, Yahoo! Mail, etc.

#### POP3协议

简单、功能有限。

在用户代理打开了一个到邮件服务器端口 **110** 上的TCP连接后，开始工作。

工作步骤（三阶段）：

- *特许阶段*：用户代理发送用户名和口令获得下载邮件的特许，身份认证。
- *事务处理阶段：*用户代理取回报文，可对邮件进行某些操作。如做删除标记、取消删除标记、获取统计信息等。
- *更新阶段：*邮件服务器删除带有删除标记的报文，结束POP会话。

![](https://feishu.cn/file/YW4rbcoB2oUUTNxMTVtcpBuanRr)

#### POP3和IMAP

**POP3的更多细节（缺陷）**
• 先前例子使用 “Download-and-delete”，**用户读取邮件后，服务器不再保存**
• **用户无法在邮件服务器上远程创建文件夹**
• Bob换客户端后不能再读邮件
• “Download-and-keep”模式：在不同客户机上的邮件拷贝
• **POP3的会话是无状态的**

**IMAP**
• 保存所有邮件消息在一个位置：服务器
• 允许用户在服务器的各文件夹中管理邮件消息
• IMAP跟踪用户会话的状态信息 :
• 文件夹和邮件消息IDs与文件夹名字的映射

POP3和IMAP协议的比较

IMAP：功能强

- 在用户的PC机上运行 IMAP 客户程序，然后与 ISP 的邮件服务器上的 IMAP 服务器程序建立TCP连接。
- 用户在自己的 PC 机上就可以操纵邮件服务器的邮箱，就像在本地操纵一样，是一个联机协议。
- 未发出删除命令前，一直保存在邮件服务器
- 实现起来复杂

### 基于Web的电子邮件

 1995年12月Hotmail 引入该技术。用户使用浏览器收发电子邮件。

- 用户代理是普通的浏览器，用户和其远程邮箱之间的通信通过HTTP进行：

  - 发件人使用HTTP 将电子邮件报文从其浏览器发送到其邮件服务器上；
  - 收件人使用HTTP从其邮箱中取一个报文到浏览器；
- 邮件服务器之间发送和接收邮件时，使用SMTP。
- 用户可以在远程服务器上以层次目录方式组织报文。

     如，Hotmail 、Yahoo、Mail等。

例题

## DNS：英特网的目录服务

**DNS: 域名系统Domain Name System**

人: 很多标识符:
•ID, name, passport #
Internet主机, 路由器:
•IP address (32 bit) – 用于分组寻址
•“主机名”, e.g., gaia.cs.umass.edu – 用于人记忆识别
Q: 可以在IP地址和主机名之间建立映射吗 ?

**DNS服务器提供的功能：**
- **主机名到IP地址的转换**
- **主机别名**

  - 一个主机可以有一个规范主机名和多个主机别名
- **邮件服务器别名**
- **负载分配**

  -  DNS实现冗余服务器：一个IP地址集合可以对应于同一个规范主机名。

**域名系统**
**Domain Name System:**
- **分布式数据库***：*一个由分层DNS服务器实现的分布式数据库
- **应用层协议**：DNS服务器实现域名转换 (域名/地址转换)

为什么不集中式DNS?
- 单点故障
- 巨大访问量
- 远距离集中式数据库
- 维护
不可扩展！

![](https://feishu.cn/file/Vo9Wbm5beoKDQXx27MhcsXajnWb)

> 客户机怎样决定主机名 [www.amazon.com](http://www.amazon.com/) 的IP地址？
>
> - 客户机查询 root **根域名服务器**得到 com DNS 服务器
> - 客户机查询 .com **DNS 服务器**得到 amazon.com DNS 服务器
> - 客户机查询 amazon.com DNS 服务器得到[www.amazon.com](http://www.amazon.com/) 的IP地址
>
> 过程查询目的计算机的域名对应IP地址的过程
>
> - 查询root根域名服务器得到com DNS服务器
> - 查询com DNS服务器得到xxx.com DNS服务器
> - 查询xxx.com DNS服务器得到www.xxx.com服务器
>
> ~~层层套娃查询~~

**四种类型域名服务器**

- 根域名服务器（Root DNS servers）根名字服务器负责记录顶级域名服务器的信息
- 顶级域名服务器（Top-level domain (TLD) servers）负责顶级域名 com, org, net, edu, etc, 和所有国家的顶级域名 uk, fr, ca, jp.
- 权威域名服务器（Authoritative DNS servers）

  - 在因特网上具有**公共可访问主机**（如Web服务器和邮件服务器）**的每个组织机构必须提供公共可访问的DNS记录**，这些记录将这些主机的名字映射为IP地址。**组织机构的权威DNS服务器**负责保存这些DNS记录。
  - 通常，一个主机的授权域名服务器就是它的本地ISP的一个域名服务器。
  - 实际上，为了更加可靠地工作，一个主机最好有至少两个授权域名服务器。
  - 许多域名服务器同时充当本地域名服务器和权威域名服务器。
  - 权威域名服务器总是能够将其管辖的主机名转换为该主机的IP地址（当一个权威域名服务器还不能给出最后的查询回答时，就会告诉发出查询请求的 DNS 客户，下一步应当找哪一个权威域名服务器）。
- 本地域名服务器（Local DNS server）

  - 本地域名服务器也称默认域名服务器。**严格来说不属于该服务器的层次结构。**
  - 每一个因特网服务提供商 ISP（住宅ISP、公司、大学、甚至一个大学的系）都可以拥有一个本地域名服务器
  - **当一个主机发出DNS查询报文时，这个报文就首先被送往该主机的本地域名服务器。**

    - 起着**代理**的作用，转发请求到层次结构中。
    - 在用户的计算机中设置网卡的“Internet协议（TCP/IP）属性”对话框中设置的首选DNS服务器即为本地域名服务器。
    - 本地域名服务器离用户较近，一般不超过几个路由器的距离。

### DNS查询方法

DNS查询有两种方式：**递归**和**迭代**。DNS客户端设置使用的DNS服务器一般都是递归服务器，它负责全权处理客户端的DNS查询请求，直到返回最终结果。而DNS服务器之间一般采用迭代查询方式。

#### 递归查询（recursive query）

- 名字解析的负担交给被查询的名字服务器
- 被查询的名字服务器负载重?

![](https://feishu.cn/file/CvwjbnQflow7Vbx1USccI3ZInAD)

#### 迭代查询（iterated query）

- 被查询的名字服务器回复可以被查询的名字服务器的IP地址
- “我不知道它的名字，但是你可以问服务器xx”

![](https://feishu.cn/file/GQqibm0gjo1xSPxfFTCcXoexnQ3)

### DNS缓存和权威DNS记录更新

一旦名字服务器获得DNS映射, 它将缓存该映射到局部内存

- 服务器在一定时间后将丢弃缓存的信息
- 本地DNS服务器可以缓存TLD服务器的IP地址
- 因此根DNS服务器不会被经常访问

权威DNS服务器记录更新：IETF动态更新/通报机制

- RFC 2136

#### DNS记录

![](https://feishu.cn/file/Lpk5b2RSOoC0WExLBjKcPyU8nwh)

### DNS协议报文

DNS协议 : 查询报文与应答报文 , 但具有同样的报文格式

![](https://feishu.cn/file/TXcgbwA0roZU3vxSPXhc2JrXnff)

![](https://feishu.cn/file/B6TPbzyv9otNB4xo8HDcg0mnnoe)

![](https://feishu.cn/file/Ym0gbLf1uoWRUkxHUkPcMScbnth)

![](https://feishu.cn/file/IDQJbI9PqoY8AkxyPYwcRg08nAd)

![](https://feishu.cn/file/XYQ1bv29GokDMlxQqukcnIOYngb)

> 在DNS数据库中插入记录

### DNS攻击

**DDoS攻击：**对根域名服务器或顶级域名服务器发起拒绝服务攻击

**重定向攻击：**中间人攻击、DNS中毒攻击（发送欺骗的域名解析结果给DNS服务器）

**利用DNS实现DDoS攻击：**DNS反弹式拒绝服务攻击(DNS reflector attacks，又称DNS amplification attacks)。伪造客户地址向大量的DNS服务器发出请求，导致客户无法访问DNS服务器进行域名解析。

- 本机Host文件篡改
- DNS劫持
- DNS污染

> 详见右侧
>
> ![](https://feishu.cn/file/CDuSbZFSuovsWWx0a3AcP7m2nTh)
>
> ![](https://feishu.cn/file/K885bjGCJouoBDxNuFVcrTv5nwh)

## P2P技术

### 纯P2P架构

- 没有总是在线的服务器
- 任意端系统之间直接通信
- 对等方之间可以间断连接并可以改变IP地址
例子：
- 文件分发
- 流媒体
- VoIP

![](https://feishu.cn/file/PRR8bVgixo14UhxPEABcpBcXnJN)

###  P2P体系结构特点

- **直接在对等方间传输：所有内容不经过第三方服务器**
- **高度的可扩展能力：利用众多对等方集合中的资源去分发内容**
- **使用客户机/服务器模式：请求的对等方是客户机，被选中的对等方是服务器。**

  - 服务器对等方使用文件传输协议向客户机对等方传送。通过传送“HTTP请求”和“HTTP响应”报文进行。
  - 所有的对等方必须既能运行文件传输协议的客户机端程序，又能运行服务器端程序。对等方既是一个客户机，又是一个瞬时Web服务器。

![](https://feishu.cn/file/ZmLAbit0loNHodxELtFcmfchnJh)

### 文件分发：C/S，P2P体系结构比较

![](https://feishu.cn/file/PLsebiIwQo1rJVxk0VhcUe7znBb)

#### 文件分发时间：C/S

![](https://feishu.cn/file/HNqQblnCXoZdyzxBY79cLwVinhj)

#### 文件分发时间：P2P

![](https://feishu.cn/file/XaRTbWfK3omHwjx6af4cDghInqg)

![](https://feishu.cn/file/WSHnb3YsHoQ94cxOTx4crMUrnYc)

### P2P应用：内容定位体系结构

一个对等方如何确定哪个对等方有所需要的内容。

- 集中式目录
- 查询洪泛
- 利用不均匀性（ KaZaA）

### P2P：集中式目录

![](https://feishu.cn/file/Xdsobfo3kojwUix180uctNA1nkV)

问题：

- 单点故障
- 性能瓶颈
- 侵犯版权

文件传输是分散的，但是定位内容的过程是高度集中的

### P2P文件共享技术

#### Gnutella

![](https://feishu.cn/file/MsjXbp31WozmmQx5kuRc5WuhnZg)

![](https://feishu.cn/file/A1FcbUSLDopFdSxROvqcGoitnac)

![](https://feishu.cn/file/YrM9bnDG8ox9SJxXfVCc99dBnph)

![](https://feishu.cn/file/Op8WbBR3foeclyxCfPfczlASnJb)

#### KaZaA

![](https://feishu.cn/file/M2DobF3YfoEJufxiLENc3FcPn5f)

![](https://feishu.cn/file/D1DEbzt4Von8zkxPu7ccUNeYnQg)

![](https://feishu.cn/file/E2aobVIlwoQMy1xtnZhcSGjHnwc)

### P2P文件分发：BitTorrent

- BitTorrent是一种用于文件分发的流行P2P协议。
- 参与一个特定文件分发的所有对等方的集合被称为一个洪流（torrent）。
- 一个洪流中的对等方彼此下载等长度的文件块（chunk），典型块长度为256KB。

![](https://feishu.cn/file/RSRxbCc9koEmt5xEbL3cXbCOn9f)

- 对等方加入 torrent:

  - 没有文件块，但会随着时间流逝从其它对等方处累积文件块
  - 在tracker处注册，取得对等方列表，连到所有对等方的一个子集（邻居）
- 在下载的同时给其它对等方上传文件块
- 对等方可能改变和其交换文件块的对象
- 对等方会不断进入或者离开
- 一旦某对等方下载完了整个文件，它可以离开（自私）或者继续留在torrent系统里（无私）

#### 请求、发送

**请求文件块**
- 在任何给定的时刻，不同的对等方拥有不同的文件块子集
- 每个对等方会周期性的询问其它每个它连接的对等方当前所拥有的文件块列表
- 对等方将请求下载最稀缺的文件块

**发送文件块: tit-for-tat(一报还一报）**
- Alice发送文件块的对象是所有邻居中向自己发送速率最快的4个

  - 其它邻居被阻塞
  - 每10秒重新计算速率
- 每30秒，随机选择一个其他邻居，发送文件块

### **DHT (Distributed Hash Table)**

- DHT: 一个分布式的P2P 数据库
- 数据库由许多(key, value)（(键, 值)）对构成。例如：

  - key: 社保号; value: 人名
  - key: 电影名称; value: IP地址
- 所有(key, value) 对被分发到成千上万的对等方用户群中
- 一个对等方利用key来查询DHT

  - DHT返回与之匹配的value
- 对等方还可以插入(key, value)对

![](https://feishu.cn/file/ERjWbJK0DorDoIxX6wzcdI3FnVM)

#### DHT标识符

- 给每个对等方分配一个$[0, 2^n-1]$之间的整数标识符，n为某给定值

  - 每个标识符由*n* 比特构成
- 需要每个key也在同样的范围内
- 为得到整数key，将原key做hash
- 例如*,* key = hash(“Led Zeppelin IV”)
- 这就是为什么叫做分布式hash表的原因

![](https://feishu.cn/file/VnBmb63A1or13TxWWG7cRqI1nDd)

![](https://feishu.cn/file/BQjJb5WDEotHbCxHc6FcZRr1n5g)

![](https://feishu.cn/file/AGR6blUNKo61WpxTjY8coGnTnnd)

![](https://feishu.cn/file/PTLxbNpFFoJvsWx1ZKNc5SwMngd)

![](https://feishu.cn/file/KMWhbn4v5oCYh5xR8PpcjqMWnSh)

## 内容分发网络（**Content distribution networks, CDN**）

将多份拷贝存储在地理上分散的不同站点来提供服务（CDN）

- 深入：将CDN服务器部署在众多的接入网络中

  - 靠近用户
  - Akamai首创, 使用了1700多个位置
- 邀请做客：在少量(例如10个)靠近接入网的关键位置(例如IXP)，建造大集群，邀请到ISP做客

  - Limelight等使用

深入和邀请做客的区别：前者离终端用户近一点（方便用户，不方便维护者），后者离终端用户远一点（反之）

CDN: 将内容的拷贝存储在CDN节点中

- 用户向CDN请求内容

  - 被定向到附近的拷贝，取得内容
  - 如果网络路径拥塞，则可能选择其他的拷贝

![](https://feishu.cn/file/Dwvgb1SAGoXZ65xi5PacaUv2n4e)

![](https://feishu.cn/file/LVwdbVmVkoHDs1xJkHgcFBk0nxc)

## 构造一个简单的Web服务器

- 仅处理一个HTTP请求
- 接收请求
- 解析头部
- 从服务器文件系统中得到所请求的文件
- 生成HTTP响应报文:

  - 首部 + 文件
- 向客户机发送响应报文
- 安装服务器后可以在其他主机上使用浏览器（如IE），向服务器请求一个文件

### 具体需求

- 创建套接字
- 获取HTTP请求，并解析HTTP请求报文
- 显示请求报文各字段的字段名和值，并进行说明
- 根据HTTP请求报文获得对象文件路径名
- 根据路径名打开本地文件
- 封装本地文件到HTTP响应报文
- 使用套接字发送HTTP相应报文

### 总结

![](https://feishu.cn/file/LcfYbrl9ooqpMSxjE5dcjU9znNf)

![](https://feishu.cn/file/Q0iFbyJHnofYaFxcTvtcMd0nn6f)

# 第三章 传输层

## 传输层服务

在两个不同的主机上运行的应用程序之间提供**逻辑通信**
- **传输层协议运行在端系统**

  - 发送方: 将应用程序报文分成数据段传递给网络层,
  - 接受方: 将数据段重新组装成报文传递到应用层
- 不只一个传输层协议可以用于应用程序

  - 因特网: TCP 和 UDP

![](https://feishu.cn/file/To8ObN5BCo2v9JxaxCucgaR8nDm)

### 两个基本的传输层协议

- **TCP: Transmission Control Protocol**

  - 可靠的、按序的交付
  - 提供拥塞控制
  - 提供流量控制
  - 需要连接建立
- **UDP: User Datagram Protocol**

  - 不可靠、不按序交付
  - “**尽力而为**”的IP不提供不必要服务的扩展
- **不提供的服务：**

  - 时延保证
  - 带宽保证

![](https://feishu.cn/file/FrSMbbI7ToqJEwxyZoKcqXSwnQc)

由于传输层需要网络层提供的服务来传输数据，因此必须正确区分传输层和网络层之间的关系。

- 网络层：**主机**之间的逻辑通信
- 传输层：**进程**之间的逻辑通信

  - 依赖、强化网络层服务

![](https://feishu.cn/file/RxOhbN20Co7BH8xM9Pvcm2sPnOg)

## 多路复用和多路分解

![](https://feishu.cn/file/BXFPbmrXUoKNC1xp32WcXjMJnif)

### 多路分解

#### 工作原理

- 主机收到IP数据报
- 每个数据报有**源IP地址、目的IP地址**
- 每个数据报搬运一个传输层报文段
- 每个数据段有**源、目的端口号**
（回忆: 对于特定应用程序具有周知端口号)
- 主机用**IP地址和端口号**指明报文段属于哪个合适的套接字

![](https://feishu.cn/file/QydLbMxJAoXa92xZoBScFwtcnRe)

### 两大类端口

- 服务器端使用的端口号

1. 熟知端口，数值一般为 0 \~ 1023。
2. 登记端口号，数值为 1024 \~ 49151，为没有熟知端口号的应用程序使用的。使用这个范围的端口号必须在 IANA 登记，以防止重复。

- 客户端使用的端口号

1. 又称为短暂端口号，数值为 49152 \~ 65535，留给客户进程选择暂时使用。
2. 当服务器进程收到客户进程的报文时，就知道了客户进程所使用的动态端口号。通信结束后，这个端口号可供其他客户进程以后使用。

![](https://feishu.cn/file/D94JbUhbzourLGxjt0ScJi1An4g)

### 无连接多路分解

![](https://feishu.cn/file/XWhQbZPkJoZjCCxkHRfcPhbynHf)

### 面向连接的多路分解

TCP套接字由**四元组**标识:
- 源IP地址
- 源端口号
- 目的IP地址
- 目的端口号
多路复用：接收主机使用这**四个值**来将报文段定位到适当的套接字

- 服务器主机可同时支持多个TCP套接字：

  - 每个套接字由其自己的四元组标识
  - 每个套接字关联到一个不同的客户
- 以Web服务器为例：对每个连接的客户都有不同的套接字

  - 非持续 HTTP 对每个请求有一个不同的套接字

### 小结

- 多路复用、多路分解：基于报文段、数据报头部字段值
- **UDP：**仅使用目的端口号进行多路分解
- **TCP：**使用四元组进行多路分解：源、目的IP地址及端口号
- 多路复用/多路分解发生在*所有层*

> UDP使用二元组（目的IP，目的port）来识别UDP套接字，源端和目的端无需建立连接，源和目的没有对应关系，所以多路分解只在目的端，也就是只在确定的目的IP地址端了，这时只能根据目的port分发到不同的应用了。
>
> TCP使用四元组来识别套接字，源和目的端建立一对一的对应关系（注意不是一一对应关系），四个元素中任意一个不同，就可表示一个不同的连接。
>
> 多路复用/多路分解发生在*所有层？*——应用层在最高层，应用**复用**和**分用**相当于所有层都需经历。
>
> 为什么 TCP 套接字 需要
>
>        四元组 (源IP, 源端口, 目的IP, 目的端口)
>
> 来标识，而 UDP套接字 只需要
>
>        二元组 (目的IP, 目的端口)
>
> 标识？
>
> 注意：UDP套接字使用二元组来标识，并不是说客户端不需要传送自己的IP地址和端口给对方。在创建UDP套接字后，UDP报文段中同样有源端口号，到了网络层，IP数据报中也有源IP，源IP和源端口号同样需要发送给服务器，否则服务器无法回应请求。
>
> 使用UDP进行传输，在服务器上对应的进程，不用考虑分组是从哪个客户端来的，所有来自客户的请求都在同一个套接字处理，处理完了再根据源端口号和源 IP 地址，把应答信息发送给客户端。
>
> UDP套接字使用二元组来标识，是因为UDP是无连接的，源端和目的端无需建立关联并对应起来，接收方无需区分/考虑发送方；而TCP是面向连接的，需要和发送方建立对应关系（注意不一定是一一对应，服务器可以并行处理）。
>
> 对于UDP，可以认为每个端口都是一个可供协议软件放置收到的数据报的队列。TCP的端口，并不对应于一个简单的目标。TCP是建立在所谓的连接抽象（connection abstraction）之上的，它所对应的对象不是单独的端口而是一个虚电路连接。
>
> **由于TCP使用两个端点 (host, port)（四元组）来识别连接，一个机器上的某个TCP端口号可以被多个连接所共享。**
>
> 《用TCP-IP进行网际互联(Vol-I)\_原理、协议与结构(4thEd)》P149-150

## 无连接传输 UDP

- “无修饰”，“不加渲染的”因特网传输协议
- “**尽力而为**”服务，UDP报文段可能：

  - **丢失**
  - **会将失序的报文交付到应用程序**
**无连接：**
- 在UDP接收者、发送者之间没有握手
- 每个UDP 段的处理独立于其他段

![](https://feishu.cn/file/ANJxbZVHeoE54axVmJycsZjjnFg)

- UDP 只在 IP 的数据报服务之上增加了很少一点的功能，即**端口**的功能和**差错检测**的功能。
- 虽然 UDP 用户数据报只能提供不可靠的交付，但 UDP 在某些方面有其特殊的优点。

  - UDP 是无连接的，即发送数据之前不需要建立连接。
  - UDP 使用尽最大努力交付，即不保证可靠交付，同时也不使用拥塞控制。UDP 没有拥塞控制，很适合多媒体通信的要求（loss tolerant, rate sensitive）。
  - UDP 支持一对一、一对多、多对一和多对多的交互通信：流媒体、DNS、SNMP、**HTTP/3**。
- **如果要在 UDP 上实现可靠传输（比如 HTTP/3）：**

  - 在应用层增加可靠性
  - 在应用层增加拥塞控制

UDP 的首部开销小，只有 8 个字节。

UDP 是面向报文的。

- 发送方 UDP 对**应用程序交下来的报文，在添加首部后**就向下交付 IP 层。UDP 对应用层交下来的报文，既不合并，也不拆分，而是保留这些报文的边界。
- **应用层交给 UDP 多长的报文，UDP 就照样发送**，即一次发送一个报文。
- 接收方 UDP 对 **IP 层交上来的 UDP 用户数据报，在去除首部后就原封不动地交付上层的应用进程，一次交付一个完整的报文。**
- 应用程序必须选择合适大小的报文。

![](https://feishu.cn/file/PeJFbRygwo3oDMxPt6ycerT6nYe)

### 传输层动作

![](https://feishu.cn/file/D4ckbWq8soTGXexwMcvccgrtnOf)

![](https://feishu.cn/file/LCPsbBpQ1o2APbxchOgclXZinic)

### UDP首部格式

![](https://feishu.cn/file/Mg8rbFvhGo9PWjx5EzPcIsmPnQf)

用户数据报 UDP 有两个字段：**数据字段**和**首部字段**。首部字段有**8** 个字节，由 4 个字段组成，每个字段都是两个字节。长度是首部和数据的总长度，故最小值为8 。

> UDP首部有8个字节，由4个字段构成，每个字段都是两个字节：
>
> 1. 源端口： 源端口号，需要对方回信时选用，不需要时全部置0.
> 2. 目的端口：目的端口号，在终点交付报文的时候需要用到。
> 3. 长度：UDP的数据报的长度（包括首部和数据）其最小值为8（只有首部）
> 4. 校验和：检测UDP数据报在传输中是否有错，有错则丢弃。
>
> 该字段是可选的，当源主机不想计算校验和，则直接令该字段全为0.
>
> 当传输层从IP层收到UDP数据报时，就根据首部中的目的端口，把UDP数据报通过相应的端口，上交给应用进程。
>
> 如果接收方UDP发现收到的报文中的目的端口号不正确（不存在对应端口号的应用进程），就丢弃该报文，并由ICMP发送“端口不可达”差错报文给对方。
>
> 参考：
>
> https://www.cnblogs.com/h3rman/p/10929477.html
>
> https://blog.csdn.net/qq_38314112/article/details/80776542

### UDP校验和

**目标: 对传输的报文段进行差错检测**

发送方:
将数据段看成16bit的整数序列
校验和：数据段内容相加 (1的补码和)
发送者将校验和值放入UDP的校验和域
> 将16bit序列都看成无符号数据进行累加。

接收方:
计算接收到数据段的校验和
检查 计算的校验和是否等于校验和域中的值:
- NO –检测到错误
- YES –没有检测到错误
*但是可能是错误的 ?*

![](https://feishu.cn/file/WAfdbAgdkobg4kxZIadcswUanzp)

![](https://feishu.cn/file/ON38bdcq0oj2yNxVcC4cLBCQnpf)

在接收方，同样将需要校验部分的数据按16比特分成多个单元，对各个单元同样采用求和累加（高位溢出到低位再相加），再加上校验和，然后检查得到的和，如果是全1，则传输无误（有的实现可能对得到的和会取反码，然后判断最终值是不是全0）。

![](https://feishu.cn/file/JYhrbeGj2oHBw2xazGNcAusUnbe)

在计算检验和时，临时把“伪首部”和 UDP 用户数据报连接在一起。**伪首部仅仅是为了计算检验和。**

![](https://feishu.cn/file/EZFEbN5RCo5u7cxvTX3chRUKn8f)

伪首部的作用：

第一，通过伪首部的IP地址检验，UDP可以确认该数据报是不是发送给本机IP地址的；

第二，通过伪首部的协议字段检验，UDP可以确认IP有没有把不应该传给UDP而应该传给别的高层的数据报传给了UDP。

**UDP的检验和所需要用到的所有信息，包括三个部分：**

1. **UDP伪首部**
2. **UDP首部**
3. **UDP的数据部分**

首先解释下伪首部的概念，伪首部包含IP首部一些字段。其目的是让UDP两次检查数据是否已经正确到达目的地，只是单纯为了做校验用的。

还有一个概念十分重要，那就是16位UDP总长度，请注意该长度不是报文的总长度，而只是UDP（包括UDP头和数据部分）的总长度。

**二、计算检验和（checksum）的过程很关键，主要分为以下几个步骤：**

**1.把伪首部添加到UDP上；**

**2.计算初始时是需要将检验和字段添零的；**

**3.把所有位划分为16位（2字节）的字**

**4.把所有16位的字相加，如果遇到进位，则将高于16字节的进位部分的值加到最低位上，举例，0xBB5E+0xFCED=0x1 B84B，则将1放到最低位，得到结果是0xB84C**

**5.将所有字相加得到的结果应该为一个16位的数，将该数取反则可以得到检验和checksum。**

**伪首部的UDP长度=**UDP数据包的UDP包长度字段值

伪首部包括了IPv4头部中的一些信息，但它并不是发送IP数据包时使用的IP数据包的头部，而只是一个用来计算校验和而已。接收主机在收到UDP报文以后，从IP首部获悉IP地址信息构造UDP伪首部。在进行校验和计算。

识别一个通信应用需要5个因素。"源IP地址"、"目标IP地址"、"源端口"、"目标端口"、"协议号"。UDP首部只包含了（源端口和目标端口），用此来校验，如果其他三项信息被破坏，极有可能导致应收包应用收不到，不应该收包的应用收到。

为此，有必要在通信中，验证这5项的识别码是否正确，就引入了伪首部的概念。

![](https://feishu.cn/file/UwrXbuBM1on1PoxVWVTcOfRJnwe)

在上图中，给出一个奇数长度的数据例子，因而在计算检验和时需要加上填充字节。**注意，UDP数据报的长度在检验和计算过程中出现两次。**

协议字段的值为**17**(表示为UDP协议)，UDP长度为UDP数据报的总长（不包括伪首部）。

> 在使用UDP进行网络传输的过程中，UDP只负责数据传输。首先，UDP只负责将数据发出，但是不保证数据一定到达目的；而且，如果传输出现故障，UDP不负责重传数据，数据是否重传将由应用程序控制；其次，当数据正确到达后，UDP协议的接收方不负责发送“数据已经到达”的确认信息。而确认信息将由接收方的应用程序负责。
>
> UDP在网络层使用IP层提供的不可靠的数据服务，仅通过端口号指明发送程序端口和接收程序端口，不保证数据一定到达目的主机。因此，对应用层而言，UDP提供的数据传输服务称为是无连接的、不可靠的用户数据报服务。

如果检验和的计算结果为0，则存入的值为全1 (65535)，这在二进制反码计算中是等效的。如果传送的检验和为0，说明发送端没有计算检验和。如果发送端没有计算检验和而接收端检测到检验和有差错，那么UDP数据报就要被悄悄地丢弃, 不产生任何差错报文（当IP层检测到IP首部检验和有差错时也做同样处理）

### 小结

“没有多余的装饰”协议：

- 报文段可能会丢失，无法按顺序交付
- 尽力而为服务：“send and hope for the best”

UDP 优点：

- 无需设置/握手（无RTT时延）
- 网络服务受到威胁时仍可工作 (can function when network service is compromised)
- 有一定的可靠性（校验和）

在应用层，在UDP之上可构建附加功能 (e.g., **HTTP/3**)

## 可靠数据传输原理

![](https://feishu.cn/file/N6zZbqqdHoLtfRxGLirc1rq0n6g)

> 注意通过可靠的数据传输通道的箭头只是其中一种方法–从发送方到接收方的可靠发送
>
> 在不可靠的信道上进行通信是两种方式：发送方和接收方将来回交换消息，以实现单向可靠数据传输。
>
> 可靠的数据传输协议的复杂性将（很大程度上）取决于不可靠通道的特征

### 可靠数据传输（rdt）：接口

![](https://feishu.cn/file/Ch0LbrcLOoV2m3xnOXFcBIoynnb)

### 可靠数据传输（rdt）

逐步开发发送方和接收方的可靠数据传输协议 (rdt)，仅考虑单向数据传输，但控制信息将双向流动。

用有限状态机 (FSM, finite state machines)  来标示发送方和接收方

![](https://feishu.cn/file/FdWqbd49YoRF5uxPSUHcKXDinpc)

我们从最简单的情况开始。实际上所谓的不可靠的信道是完美的信道——没有报文段丢失、损坏、重复或重新排序的情况。 发件人只是发送，它完美地在另一端弹出（也许经过一些延迟）。

![](https://feishu.cn/file/IYW9bqKE3oZgowxp0TRcFZzDnWe)

![](https://feishu.cn/file/BXVGbsqvEooKRvx7oMJcQKRMnsf)

![](https://feishu.cn/file/IBzDb6qJToUlSnxqTfHcaHydnqg)

![](https://feishu.cn/file/BDyfbDIv9on7gmxcUz7ccCoCnic)

![](https://feishu.cn/file/XyHfbiXBsoWQEzxLxcLchvTHnzb)

#### RDT2.0缺陷

如果ACK / NAK损坏了怎么办

发送方不知道接收方发生了什么

- 不能只是**重发**：可能导致重复（冗余）

处理重复：

如果ACK / NAK损坏，发送方**重传**当前的分组

发送方给每个分组增加一个**序号** (**sequence number** )

接收方**丢弃**（不交付）重复的分组

#### rdt2.1

![](https://feishu.cn/file/HdeabEDQto948axq5fEcmjPSn48)

![](https://feishu.cn/file/YR0Zb1FUHoQhRoxvUw1cK6ENnlc)

发送方：
**序号** (seq＃) 添加到分组中
**两个序号** (0, 1) 就足够了，为什么？
必须**检查**收到的 **ACK/NAK** 是否已损坏
状态加倍
状态必须“**记住**”期望的分组应该是 0 还是 1

接收方：
§必须检查是否接收到**重复**的分组
•状态指示 0 或 1 是否是所期待的分组序号
•**注意：**接收方并不知道它的上一个 ACK/NAK 是否被发送方正确收到

#### rdt2.2

> 无NAK协议

**rdt2.2假设：**

- 报文在传输过程中可能出错
- ACK传输可能出错
- **ACK可能丢失**

1. 与rdt2.1一样的功能，但**仅使用 ACK**
2. 不用 NAK，接收方对最后正确接收的分组发送 ACK
3. 接收方必须**明确**包含被确认分组的序
4. 发送方收到重复 ACK 将导致和 NAK一样的处理：**重传**当前分组
5. 接收方必须给出ACK号，发送方必须检查收到的ACK号

**TCP使用这种方法来消除 NAK**

![](https://feishu.cn/file/HBYBbpuqeolAuXxez4wcSEd1nvb)

#### rdt3.0

> 具有差错和丢失的信道

新假设: 下层信道也可能丢失分组（数据，ACK）

- **校验和, 序号, 确认, 重发** 将会有帮助，但是不够

**处理对话中丢失的发送方到接收方的话语**方法：发送方为 ACK 等待“合理” 的时间

- 如果在这段时间内没有收到确认就重发
- 如果分组（或者ACK）只是延迟 (没有丢失)：
- 重发将导致重复，但是使用序号已经处理了这个问题
- 接受方必须指定被确认的报文序号
- 使用倒数**计时器**在“合理”的时间后中断

![](https://feishu.cn/file/JlYCb28icoLZdBx8CWYcEcLUnoL)

![](https://feishu.cn/file/AA27b4TdbonB61xStTAcYDt4nae)

![](https://feishu.cn/file/XEpVbPhH8o9NzXxaECUcYd2Pnsg)

![](https://feishu.cn/file/GXfObcFOuo1o2dx3A4jc3WLznRf)

![](https://feishu.cn/file/YbXQbRtLYo4AJExLbvmcKZ8LnVn)

![](https://feishu.cn/file/VcXrbh10AoC0iMxrPLAcZXkknxf)

rdt3.0 流水线协议

**流水线：**发送方允许发送多个、“传输中的”、还没有确认的报文

- 序号数目的范围必须增加
- 在发送方/接收方必须有缓冲区

![](https://feishu.cn/file/JAoRbKkwXo0yAdxqAOMcTkQ7nVg)

### Go-Back-N

![](https://feishu.cn/file/WCsabZutCo6kEgxyGDlcebqhnGe)

![](https://feishu.cn/file/O8JOb4sjMo1R3vxhi8tcuL39nZe)

![](https://feishu.cn/file/Qzegb211voHYO7x08PocSiMynYg)

![](https://feishu.cn/file/VcTAbXQdJomQKwxtwfoc8ENMnFf)

![](https://feishu.cn/file/JsZFb7VTHo2W4cxZT5jcNgnWnwg)

#### 使用的技术

- 序号
- 累积确认
- 校验和
- 定时器（超时判断）
- 重传（超时重传）

### 选择性重传 **Selective repeat**

> GBN的重要机制是使用累积确认，正如我们提到的，TCP中使用累积ACK。
>
> 另一种ACK机制是让接收方在接收到特定分组后就对其进行单独确认。 此机制是选择性重复协议的核心。

接收方分别 **(**individually**)** 确认所有正确接收的分组

- 按需缓存分组，以便最后按序交付给上层

发送方超时/分别 (individually) 重传没有收到确认ACK的分组

- 发送方对**每一个**没有确认的分组都维持一个定时器

发送窗口

- *N* 个连续的序号
- 限制已发送但未被确认的分组数量

#### 发送方、接收方窗口

![](https://feishu.cn/file/VqKRbQom1opvKgxvVEGcBJ9Xnnh)

发送方：
从上层收到数据：
- 如果下一个可用的序号在发送方窗口内，则将数据打包并发送，启动定时器
timeout(n):
- 重传分组 *n*，重启定时器
ACK(n)在 **[sendbase, sendbase+N-1]**:
- 标记分组 *n* 已被接收
- 如果 *n* 是最小的未确认分组，则向前移动窗口基序号到下一个未被确认的序号

接收方：
分组 *n* 在 [rcvbase, rcvbase+N-1]
- 发送 ACK(*n*)
- 失序：缓存
- 有序：交付上层 (包括已经缓存的有序分组)，向前滑动窗口到下一个尚未接收的分组
分组 *n 在* [rcvbase-N, rcvbase-1]
- 发送 ACK(*n*)
其他：
- 忽略

![](https://feishu.cn/file/VjLobFMiCoaP6Wxgywqc86Q2nBb)

.

![](https://feishu.cn/file/Brj8bBX9AoWDKXxFcB8ceKUanTd)

> 探讨在选择性重传过程中存在的序号与窗口大小之间的关系？
>
> 1、发送方窗口不能比接收方窗口大，否则接收的分组会丢失（窗口溢出）。
>
> 2、要最大化发送方窗口的流水线分组，要保证不能产生二义性。
>
> 3、发送方窗口<=接收方窗口。要最大化发送窗口，则发送方窗口 = 接收方窗口。
>
> 假设发送窗口为 n，则接收方窗口也为 n。发送方发送 n 个分组时，接收方窗口向前移动 n，接收方窗口此时为 n+1, n+2, ... 2n。要避免二义性，必须满足 2n <= 序号最大值。

使用的技术：

- 序号
- 逐个确认（接收方缓存）
- 校验和
- 定时器
- 重传（超时重传、**选择重传**）

## 流水线协议

![](https://feishu.cn/file/OJXQbfTR1oBIpQxRyotc6JAwnwe)

## 面向连接传输：TCP

点到点 (point-to-point)：
一个发送方, 一个接收方
可靠、有序的字节流：
没有 “报文边界”
全双工数据：
- 同一个连接上双向数据流
- **MSS**: maximum segment size
- **MTU**: maximum transmit unit

累积确认 (cumulative ACKs)
流水线：
- TCP拥塞和流量控制设置滑动窗口大小
面向连接 (connection-oriented)：
- 在数据交换前，初始化发送方与接收方状态，进行握手 (交换控制信息)
流量控制 (flow controlled)：
- 发送方不能淹没接收方

### 拥塞控制原理

![](https://feishu.cn/file/W9h0bq06Qod74kxmgT0cD847ntf)

![](https://feishu.cn/file/I8JGbswmOoVOLFxVZNmc36X5ndg)

- **源端口和目的端口**：各占 2 字节。端口是传输层与应用层的服务接口。传输层的复用和分用功能通过端口实现。
- **序号**：占 4 字节。TCP 连接中传送的数据流中的每一个字节都有一个序号。序号字段的值则指的是本报文段所发送的数据的第一个字节的序号。
- **确认号**：占 4 字节，是期望收到对方的下一个报文段的数据的第一个字节的序号。

  - **若确认号 = N，则表明：到序号 N – 1 为止的所有数据都已正确收到。**
- **首部长度**：占 4 位，指出 TCP 报文段的首部长度。单位是 32 位字（以 4 字节为计算单位）。由于TCP报文段包含选项，其首部长度可变。
- **保留**：占 6 位，保留为今后使用，但目前应置为 0。
- **CWR(Congestion Window Reduced)**：CWR标志与后面的ECE标志用于IP首部的ECN字段。ECE标志为1时，则通知对方将拥塞窗口变小。
- **ECE(ECN-Echo)**：ECE标志表示ECN-Echo。置为1会通知通信对方，从对方到这边的网络有拥塞。在收到数据包的IP首部中ECN为1时将TCP首部中的ECE设置为1 。
- **紧急 URG**：控制位。当 URG = 1 时，表明紧急指针字段有效，告诉系统此报文段中有紧急数据，应尽快传送 (相当于高优先级的数据)。
- **确认 ACK：**控制位。只有当 ACK =1 时，确认号字段才有效。当 ACK =0 时，确认号无效。
- **复位 RST (ReSeT) ：**控制位。当 RST=1 时，表明 TCP 连接中出现严重差错（如主机崩溃或其他原因），必须释放连接，然后再重新建立传输连接。
- **同步 SYN (SYNchronization) ：控制位。**

  - 同步 SYN = 1 表示这是一个连接请求或连接接受报文。
  - 当 SYN = 1，ACK = 0 时，表明这是一个连接请求报文段。
  - 当 SYN = 1，ACK = 1 时，表明这是一个连接接受报文段。
- **终止 FIN (FINish) ：控制位。用来释放一个连接。**

  - FIN=1 表明此报文段的发送端的数据已发送完毕，并要求释放传输连接。
- **窗口：占 2 字节。**

  - 窗口值告诉对方：从本报文段首部中的确认号算起，接收方目前允许对方发送的数据量（以字节为单位）。
  - **窗口字段明确指出了现在允许对方发送的数据量。窗口值经常在动态变化。**
- **检验和：占 2 字节。**检验和字段检验的范围包括首部和数据这两部分。

  - 在计算检验和时，要在 TCP 报文段的前面加上 12 字节的伪首部。

  ![](https://feishu.cn/file/N8BRbHeIpon4JFxzi5Pc2uKOndd)
- **紧急指针：占 2 字节。**在 URG = 1时，指出本报文段中的紧急数据的字节数（紧急数据结束后就是普通数据），指出了紧急数据的末尾在报文段中的位置。
- **选项：**长度可变，最长可达 40 字节。时间戳：

  ![](https://feishu.cn/file/TqvebaXxRoxOqQxFWZtcIRq9n8g)

  ![](https://feishu.cn/file/B7gIbbEUDo4w6xxyN6zc1AJ5nKd)

  ![](https://feishu.cn/file/RVJabXFmhoRJtdxTfkkcui1fntb)

  ![](https://feishu.cn/file/QDWbbVN4vof1eaxmw84cUdq1nGd)

  - 占 10 字节。最主要的 2 个字段：时间戳值字段（4字节）和时间戳回送回答字段（4字节）。
  - 2 个主要功能：

    1. 计算往返时间 RTT
    2. 防止序号绕回 PAWS (Protect Against Wrapped Sequence numbers)。
  - 序号重复时，为了使接收方能够把新报文段和迟到很久的旧报文段区分开，可以在报文段中加上时间戳。
- **填充：**使整个 TCP 首部长度是 4 字节的整数倍。

![](https://feishu.cn/file/CAmMbA5oHoPMdVxNUEWcdLY6nUb)

### TCP序号、ACKs

序号：
报文段中第1个字节在字节流中的位置编号
确认号：
期望从对方收到下一个字节的序号
- 累积确认 (cumulative ACK)
Q: 接收方如何处理失序报文段？
A: TCP规范没有说明， 由实现者自行选择实现：抛弃/缓存

![](https://feishu.cn/file/VF6ebelhboSqh9xfkkpcJKgGn2e)

![](https://feishu.cn/file/SQUBbjCoto81lrxwJ0dcpFKonAg)

### TCP往返时延（RTT）和超时

*Q:* 如何设置 TCP 超时值？
- 比 RTT长，但 RTT是变化的！
- 太短：过早超时，产生不必要的重传
- 太长：对报文段的丢失响应太慢

*Q*: 如何估计 RTT?
SampleRTT: 从发送报文段到接收到ACK的测量时间
- 忽略重传
SampleRTT会变化，希望估计的RTT“较平滑”
- 平均最近的多次测量值，并不仅仅是当前SampleRTT

`EstimatedRTT = (1 - a) * EstimatedRTT+a * SampleRTT`

- 指数加权移动平均 (exponential weighted moving average, EWMA)
- 过去的样本指数级衰减来产生影响
- 典型值: $\alpha = 0.125$

![](https://feishu.cn/file/PZYLbVqjnofeh2xfQKGchskVnDc)

超时间隔：EstimatedRTT “安全余量”

给定估计的RTT的值，TCP计算超时间隔为估计的RTT加上“安全裕度”

直觉是，如果我们看到SAMPLERTT的变化很大-RTT估算值波动很大，那么我们将需要更大的安全余量。因此，TCP将超时间隔计算为估算的RTT加上RTT偏差量度的4倍。RTT中的偏差被计算为最近测得的SampleRTT与估算RTT之差的EWMA。

- EstimatedRTT 较大的变化：需要更大的安全余量

![](https://feishu.cn/file/JOHPbM7B3oU1HqxQV8Xcgy5knah)

- **DevRTT**: EstimatedRTT 与 SampleRTT 之间差值的指数加权移动平均值$DevRTT = (1-\beta)*DevRTT + \beta*|SampleRTT-EstimatedRTT|\\typically, \beta = 0.25$

初始时，TimeoutInterval 设置为1秒

第一个样本RTT获得后

**EstimatedRTT = SampleRTT**

**DevRTT = SampleRTT/2**

**TimeoutInterval = EstimatedRTT+max(G, K\*DevRTT)**（K=4，G是用户设置的时间粒度）

### TCP可靠数据传输

TCP在IP不可靠服务的基础上创建可靠数据传输服务
- 流水线发送报文段
- 累积确认
- 使用单个重传计时器

重传触发事件
- 超时事件
- 重复ACK
后面先考虑简化的TCP发送方：
- 忽略重复ACK
- 忽略流量控制，拥塞控制

### TCP发送方事件（简化）

事件：从应用程序**接收数据**
- 用序号创建报文段
- 序号是报文段中第一个数据字节的数据流编号
- 如果还未启动定时器，则启动定时器

  - 定时器用于最早的尚未确认的报文段
  - 设置超时间隔： **TimeOutInterval**

事件：**超时**
- 重传导致超时的报文段
- 重启定时器
事件：**收到 ACK**
- 如果确认了先前未被确认的报文段

  - 更新被确认的报文段序号
  - 如果还有未被确认的报文段，重启定时器

有了这些TCP序列号，确认和计时器的详细信息，我们现在就可以大致描述TCP发送方和接收方的工作方式。

![](https://feishu.cn/file/G1KibI21lolljux61yLcUeHJnYe)

![](https://feishu.cn/file/IphNbGLYioZ35KxV4K5cwpAgnxe)

与其立即确认报文段，许多TCP实现将等待半秒以使另一个有序段到达，然后为这两个段生成单个累积ACK，从而减少了ACK流量。

![](https://feishu.cn/file/QONIbSlAOoVlFCx3LFhcXA6onmh)

为了加强对TCP可靠性的理解，让我们看一些重传方案。

在第一种情况下，传输TCP段，并且丢失ACK，并且TCP超时机制导致传输另一个副本，然后重新确认发送方。

在第二个示例中，发送并确认了两个段，但是第一个段存在过早的超时，该超时会重新发送。

注意，当接收到该重传的段时，接收方已经接收到了前两个段，因此，对于迄今为止接收到的两个段，都重新发送累积的ACK，而不是仅针对该第一段重新发送ACK。

![](https://feishu.cn/file/EZHab1rPxospwTxBX1fcUPcAnIg)

在最后一个示例中，再次发送了两个段，第一个ACK丢失了，但是第二个ACK，累积的ACK到达了发送方，然后发送器可以知道第三个段，即使ACK已经到达，也可以发送第三个段 因为第一个报文段丢失了。

### TCP快速重传

超时触发重传存在问题：**超时周期往往太长**
- 重传丢失报文之前要等待很长时间，因此增加了网络的时延

- 发送方可以在超时之前通过检测重复的ACK检测报文段丢失

  - 发送方常常一个接一个地发送很多报文段
  - 如果报文段丢失，则发送方将可能接收到很多重复的 ACKs
- 如果发送方收到3个对同样报文段的确认（在收到第一个确认后又收到3个ACK），则发送方认为该报文段之后的数据已经丢失。

  - 启动**快速重传**：在定时器超时之前重发丢失的报文段

![](https://feishu.cn/file/LIw6bJuXEoq5ozxr10kc6iuonoh)

### TCP快速重传算法

![](https://feishu.cn/file/UR4ubcpIMowLskx99TQc8o8ynn6)

### 流量控制

> 在深入探讨TCP流控制的细节之前，让我们首先了解一下一般情况并激发对流控制的需求。
>
> 该图显示了典型的传输层实现。报文段被带到协议栈的传输层，并且报文段的有效载荷从段中删除并写入INTO套接字缓冲区。
>
> 数据如何从套接字缓冲区中取出？正如我们在第2章中了解到的，由应用程序执行套接字读取。因此，问题是“如果网络层提供数据的速度快于应用程序层处理从套接字缓冲区中删除数据的速度，那会发生什么？”
>
> 一个人类比喻，表明需要进行流量控制的说法是： “没人可以用水管喝酒”。
![](https://feishu.cn/file/HhajbesmPoaIugxggFRcteDenMd)

![](https://feishu.cn/file/HnW9bXCeEoeRipxCyyTcX9czn2e)
> 流量控制是一种机制，可以防止接收方的灾难性事件被发送速度过快的发送方淹没——它允许接收方明确控制发送方，因此发送方不会通过发送太多，发送得太快而溢出接收方的缓冲区。
接收方控制发送方，因此发送方不会由于发送太多、发送得太快而使接收方的缓冲区溢出

TCP 接收方通过在TCP头部中包含 **rwnd** 域，通告其接收缓冲区的剩余空间 (假设 TCP 接收方丢弃失序的报文段)

**rwnd = RcvBuffer –  (LastByteRcvd – LastByteRead)**

**LastByteRcvd**：最后一个接收到的字节位置。

**LastByteRead**：最后一个被应用层读取的字节位置。

- **RcvBuffer** 大小通过套接字选项设置（典型缺省值为4096字节）
- 许多操作系统自动调整 **RcvBuffer**

发送方限制未确认（发送中）的数据不超过接收窗口 **rwnd**

- **LastByteSent-LastByteAcked ≤ rwnd**

保证接收缓冲区不溢出

![](https://feishu.cn/file/UPSKbfWySozbFfx7Y5dceeg7nzd)

这是TCP实施流量控制的方式。

基本思想很简单——接收方通知发送方有多少可用缓冲区空间，并且发送方被限制为只能发送不超过此数量的数据。

右图中的值 **rwnd**。此信息在TCP头中的“接收者通告窗口” 中从接收方传送到发送方，并且该值将随着可用缓冲区空间量随时间的变化而变化。

### 连接管理

> TCP发送方和接收方具有许多共享状态，它们必须在实际通信之前建立。
>
> 首先，它们都同意希望互相交流；其次，有连接参数——**初始序号**和**初始接收方通告的缓冲区空间**，它们将需要就此达成共识。
>
> 这是通过所谓的握手协议完成的——客户端将我们连接到服务器，然后服务器进行应答。
>
> 在深入探讨TCP握手协议之前，我们首先考虑一下握手问题，即建立共享状态。

发送方/接收方在进行数据交换之前，需先进行“握手” ：

- 同意建立连接（彼此知道对方愿意建立连接）
- 同意连接参数（例如，初始**序号** **seq #**, 接收缓冲区大小 **rcvBuffer**）

![](https://feishu.cn/file/JWdDbj0rOoN9y6xqxyAc6xDtnZf)

#### 两次握手

建立连接：

![](https://feishu.cn/file/KjgybRnIEo8pzkxc1vbcXKhGnrg)

![](https://feishu.cn/file/XYKqbXXlro7BooxAR0Gc1zjenRg)

![](https://feishu.cn/file/UqdRbGnOOodz8Wxoer7cXnHfn4f)

![](https://feishu.cn/file/XJ5cb9dzVo9JJWxSNV4cPt8Fnsf)

> 3 次握手完成两个重要功能，既要双方做好发送数据的准备工作，也要允许双方就初始序列号进行协商，这个序列号在握手过程中被发送与确认。
>
> 现在把3次握手改成2次握手，死锁是可能发生的。
>
> 例如，A和B 通信。
>
> 设A 给B发送一个建立连接的请求分组，B收到了这个分组，并发送了ACK分组。按照2次握手的约定，B认为此连接已经建立了，可以开始发送数据分组了。
>
> 但是，A在B的ACK分组丢失的情况下，不知道B是否已准备好，不知道B建议的序号，也不知道B是否同意A建议的序号，甚至怀疑B是否收到A发送的连接请求分组。
>
> 因而，A认为此连接未建立，忽略B发来的任何分组，只等待接收连接确认分组ACK。而B在发出的分组超时后，又重复发送同样的分组。这样就形成了死锁。

### 三次握手

TCP 的三次握手，操作如下：

0、TCP 服务器进程先创建传输控制块 TCB，准备接受客户进程的连接请求。然后服务器进程就处于 LISTEN 状态，等待客户的连接请求。如有，即作出响应。

1、A 的 TCP 客户进程也是首先创建传输控制模块 TCB，然后向 B 发出连接请求报文段，这时首部中的同步位 SYN = 1，同时选择一个初始序号 seq = x。TCP 规定，**SYN 报文段（即 SYN = 1 的报文段）不能携带数据，但要消耗掉一个序号。**这时，TCP 客户进程进入 SYN-SENT（同步已发送）状态。

2、B 收到连接请求报文段后，如同意建立连接，则向 A 发送确认。在确认报文段中应设置 SYN = 1，ACK = 1，确认号是 ack = x + 1，同时也为自己选择一个初始序号 seq = y。请注意，这个报文段也不能携带数据，但同样要消耗掉一个序号。这时 TCP 服务器进程进入 SYN-RCVD（同步收到）状态。

3、TCP 客户进程收到 B 的确认后，还要向 B 给出确认。确认报文段的 ACK 置 1，确认号 ack = y + 1，而自己的序号 seq = x + 1。TCP 的标准规定，ACK 报文段可以携带数据。但如果不携带数据则不消耗序号，在这种情况下，下一个数据报文段的序号仍是 seq = x + 1。这时，TCP 连接已经建立，A 进入 ESTABLISHED（已建立连接）状态。

当 B 收到 A 的确认后，也进入 ESTABLISHED 状态。

![](https://feishu.cn/file/QAZBbAU7Voq0A4x65sZcD0kWn8d)

Step 1: 客户机向服务器发送 TCP SYN 报文段
- 指定初始序号
- 没有数据
Step 2: 服务器收到SYN报文段，用 SYNACK报文段回复
- 服务器为该连接分配缓冲区和变量
- 指定服务器初始序号
Step 3: 客户机接收到 SYNACK，用ACK报文段回复，可能包含数据

![](https://feishu.cn/file/P1UHbp6OEoxSXoxIfFAcs56PnMh)

![](https://feishu.cn/file/WgXcb4XoAoRGmQxd2xSca8uAnXc)

### TCP关闭连接：四次挥手

1. 客户机向服务器发送TCP FIN控制报文段；
2. 服务器收到FIN，回复ACK确认，进入半连接状态；
3. 服务器关闭客户机的连接，发送FIN给客户机；
4. 客户机收到FIN，回复ACK确认

   - 进入 “超时等待” – 将对接收到的FIN进行确认
   - 服务器接收ACK，连接关闭
注意：少许修改，可以处理并发的FIN。

![](https://feishu.cn/file/OVyyb8xJToOJWnxJ4z8cIgGbnid)

![](https://feishu.cn/file/ThMpbn4i0ovYmyxphgycW5YmnZd)

### TCP释放连接

![](https://feishu.cn/file/GLrDbmu2po1Yj5xOfqlcWj0mn7b)

### TCP有限状态机\*

![](https://feishu.cn/file/FUNDbtFPCoGkSTxP96Nc0VMOnWb)

### 拥塞控制原理

拥塞：

非正式地: “太多的源发送太多太快的数据，使网络来不及处理”

表现：

- **丢包** (路由器缓冲区溢出)
- **长时延** (路由器缓冲区中排队)

![](https://feishu.cn/file/MdHabKEZroBNu2xS3q4cFDqpnCg)

![](https://feishu.cn/file/CcQHbxHybo8ylzxpt6XcMk82n4f)

![](https://feishu.cn/file/L5Q4bP7TWoUqhJxDkXXcUy6cnGd)

![](https://feishu.cn/file/BuIAbiNwQo4C3mx28ZDcsgOrnod)

![](https://feishu.cn/file/KPSUbtifYowOO3xIJi4c07wanAb)

![](https://feishu.cn/file/CWbibPG3YoL9UNxJQzIcqsfLnCh)

**拥塞的“代价”：**

- 比额定的“吞吐量”做了更多的工作 (重传)
- 不必要的重传：链路承载了一个分组的多个拷贝

  - 降低了最大可达到的吞吐量

![](https://feishu.cn/file/OXunbmSgTonR2oxSTTectEhlnse)

![](https://feishu.cn/file/TB9HbLwQZoYfekxPYfscNHrpnQb)

### 拥塞的原因和代价

- 吞吐量永远不会超过容量
- 随着容量的临近，延迟增加
- 丢失/重传会降低有效吞吐量
- 不必要的重传会进一步降低有效吞吐量
- 由于下游分组丢失造成上游传输容量/缓冲的浪费

![](https://feishu.cn/file/EcDZbebn6ollMix4SDlcLzUxnLb)

### 拥塞控制方法

端到端的拥塞控制：

- 不从网络中得到明确的反馈
- 从端系统根据观察到的时延和丢失现象**推断**出拥塞
- **TCP所采用的方法**

网络辅助拥塞控制：
- 路由器利用数据流通过拥塞的路由器，向发送/接收主机提供**直接**反馈
- 可以指示拥塞级别或明确设置发送速率
- 指示发送方按照一定速率发送
- TCP ECN, ATM, DECbit protocols

![](https://feishu.cn/file/RBdHb9o5DoHMXaxKrkVcyhp5nCg)

## TCP拥塞控制

### AIMD（拥塞避免）

方法：发送方增加发送速率，直到丢包（拥塞）发生，然后在发生丢包事件时降低发送速率

![](https://feishu.cn/file/HTjpbAN8sokJHdxiI88cu8uWnTc)

> 拥塞控制与流量控制的关系：
>
> 拥塞控制所要做的都有一个前提，就是网络能够承受现有的网络负荷。
>
> 拥塞控制是一个全局性的过程，涉及到所有的主机、所有的路由器，以及与降低网络传输性能有关的所有因素。
>
> 流量控制往往指在给定的发送端和接收端之间的点对点通信量的控制。
>
> 流量控制所要做的就是抑制发送端发送数据的速率，以便使接收端来得及接收。

乘性减 (Multiplicative decrease) 详情：发送速率：

- 检测到 **3 个重复 ACK**，减半 (TCP Reno)
- 由于**超时**而发生**丢包**，降低到 1 MSS (maximum segment size) (TCP Tahoe)

使用AIMD的原因：

AIMD是一个分布式异步算法，已显示出：

- 在整个网络范围内优化拥堵流量！
- 具有理想的稳定性

### TCP拥塞控制

![](https://feishu.cn/file/CXRlbRgdDoLRLfxswzQcyPCxnPd)

实际上是：**LastByteSent – LastByteAcked  ≤  min{cwnd, rwnd}，**假设接收缓存足够大，以至于可以忽略接收窗口 rwnd 的限制（与流量控制形成对比），因此在发送方中未被确认的数据量仅受限于 cwnd。

四种拥塞控制算法（ RFC 5681） ：

- 慢开始 (slow-start)
- 拥塞避免 (congestion avoidance)
- 快重传 (fast retransmit)
- 快恢复 (fast recovery)

### TCP慢启动

当连接开始的时候，以指数速率增加发送速率，直到第1次报文丢失事件发生为止：
- **初始，拥塞窗口值cwnd = 1 MSS**
- **每 RTT 倍增 cwnd**
- **每收到一个ACK，增加 cwnd**
总结: **初始速率很低，但以指数快地增加！**
**可获得的带宽可能 >> MSS/RTT**
- 希望尽快达到期待的速率，或者达到某个阈值 **ssthresh**
目的：探测网络的负载能力或拥塞程度。
算法：由小到大逐渐增大注入到网络中的数据字节，即：由小到大逐渐增大拥塞窗口数值。
2 个控制变量：
（1）拥塞窗口 cwnd
初始值：2 种设置方法。
1 至 2 个最大报文段 MSS （旧标准）
2 至 4 个最大报文段 MSS（RFC5681）
（2）慢开始门限 ssthresh
防止拥塞窗口增长过大引起网络拥塞。

![](https://feishu.cn/file/CD4EbiJYEoAtjux3bb9cklFvnmb)

![](https://feishu.cn/file/TUzVbz9fFoRSA2xo3HHc1T0Yneb)

### TCP对拥塞事件（丢包）的反应

怎么理解不同的丢包事件？

- **3 个重复的ACK**表明网络仍具有传输一些数据的能力
- 在三个重复ACK之前收到**超时**是“更加严重的警告”

> 这里 重复 理解为 冗余，更确切一点，即收到一个ACK后，后面三个重复的ACK是冗余的ACK。

**超时：**

- **TCP RENO:** cwnd 设置为 **1 MSS**，重新开始慢启动（指数增长到 ssthresh，然后线性增长）
- **TCP Tahoe:** cwnd设置为 1 MSS，重新开始慢启动（指数增长到 ssthresh，然后线性增长）

**3个重复ACK：**

- **TCP RENO:** cwnd设置为 **减半 + 3 MSS**，然后线性增长
- **TCP Tahoe:** cwnd设置为 1 MSS，然后线性增长

### TCP从慢启动、拥塞避免切换到快速恢复

在慢启动或拥塞避免阶段收到三个重复ACK后，

ssthresh = cwnd/2, cwnd = ssthresh + 3 \* MSS, 进入快速恢复状态：

- 对于引起TCP进入快速恢复的缺失报文段，对收到的每个**重复ACK**，   cwnd = cwnd + 1\*MSS，依旧处于快速恢复状态
- 当收到丢失报文段的ACK（**new ACK**），降低 cwnd，cwnd = ssthresh，进入拥塞避免状态
- 当出现**超时**事件，ssthresh = cwnd/2, cwnd = 1\*MSS，进入慢启动状态

![](https://feishu.cn/file/BaIYbXY0FoHPDwxMrk6cFWEsnyh)

### 总结

![](https://feishu.cn/file/TCiPb86oqocHSDxzANmcb5EYnXb)

### TCP平均吞吐量

- 假设忽略慢启动
- 设发生丢包时，窗口长度是W（字节）
- 如果窗口为 W，吞吐量是 **W/RTT**
- 当丢包发生后，窗口降为 **W/2**  ，吞吐量为 **W/2RTT**
- 一个连接的平均吞吐量为 **(0.75W)/RTT**

![](https://feishu.cn/file/GpoAbbPPhoTIrHxEcd7cqr7Lnbb)

### TCP未来

![](https://feishu.cn/file/OwKdbm6SxoW97Dxjt7BcTkz0ngh)

### TCP公平性

公平目标：如果 ***K*** 个 TCP 会话共享带宽为 ***R*** 的瓶颈链路，每个会话应有 ***R/K*** 的平均链路速率

![](https://feishu.cn/file/SbQZbNMcUoirDPxJfSsczJdNnsb)

![](https://feishu.cn/file/DsuAbc8UNoOg4dxYnvqc0KOtnNh)

公平性和UDP
- 多媒体应用通常不使用TCP

  - 不希望通过拥塞控制来抑制速率
- 用UDP代替TCP：

  - 音频/视频以恒定速率发送，能容忍报文丢失
- 没有“互联网警察”管制拥塞控制

公平性和并行TCP 连接
- 应用程序可以打开两个主机之间的多个并行连接
- 网络浏览器执行此操作，例如，在速率为R的链路上执行9个连接：

  - 如果新应用要求1个TCP，获得速率为R / 10
  - 如果新应用程序要求11个并行TCP，获得带宽超过R / 2

![](https://feishu.cn/file/TXuBbJFf7olf0dxmoVzcteCzn0e)

# 第四章 网络层

## 网络层：概览

- 数据平面 data plane
- 控制平面 control plane

路由器内部有什么

- 输入端口，交换端口，输出端口
- 缓冲区管理，调度

IP： Internet Protocol

- 数据报格式
- 寻址
- 网络地址转换
- IPv6

通用转发，SDN

- 匹配+动作
- OpenFlow：产生动作的匹配+动作

Middleboxes

### 网络层服务与协议

从发送主机到接收主机的报文段传输
发送方：将报文段封装为数据报，然后传递到链接层
接收方：将报文段传送到传输层
每个因特网设备中的网络层协议：**主机，路由器**
路由器：
检查通过它的所有IP数据报中的头部字段
沿端到端路径，将数据报从输入端口移动到输出端口，进行传输数据报

![](https://feishu.cn/file/VVP8bYByMofZStx7J8ecZocDnGd)

### 网络层两个关键功能

网络层功能：

- 转发：将数据包从路由器的输入链路移动到适当的路由器输出链路
- 路由：确定数据包从源到目标所采用的路由

  - 路由算法

### 网络层：数据平面、控制平面

Data plane:
- **本地：**每个路由器自身的功能
- 确定到达路由器输入端口的数据报如何转发到路由器输出端口
![](https://feishu.cn/file/CfIiby1f0otQqmxQdkjcoDGWnqe)

Control plane
- **整个网络**逻辑范围
- 决定数据报在端到端路径上的路由器之间如何路由
两种控制平面的实现方式：
- 传统的路由算法：在路由器内实现
- 软件定义网络（software-defined networking, SDN)：在远程服务器上实现

转发存在于每个路由器中，是数据平面实现的唯一功能。

**网络层数据平面和控制平面的主要功能。**

数据平面的主要功能是分组转发，即将数据报从其输入链路转发到它们的输出链路。例如，数据平面的输入端口执行物理层功能，终止路由器上的传入物理链路，执行链路层功能以与传入链路另一侧的链路层互操作，并在输入端口执行查找功能。

控制平面的主要功能是路由，即确定数据包从其源到目的地的路径。控制平面负责执行路由协议，响应连接到上层或下层链路，与远程控制器通信以及执行管理功能。

![](https://feishu.cn/file/DQ0EbmbrNoCJdzxNeczcidnlnsg)

### 控制平面

#### 传统方式

![](https://feishu.cn/file/LnPAbPSjloX6yBxJ1Y9cA69GnV6)

#### SDN方法

![](https://feishu.cn/file/KokubOLUaoXtUtxJnQPcbVaIn7e)

### 连接建立\*

**传输层连接**

- 如TCP协议，在数据实际传输之前，需要发送方和接收方经过三次握手建立所需的状态信息。两个进程之间建立连接。

**网络层连接**

- 指网络层数据分组开始传输前，在所选择的从源到目的地路径上的各路由器之间相互握手，建立连接状态。如ATM、帧中继、MPLS的网络层。（已经很少使用）

**如今的因特网网络层不执行连接建立。**

### 网络层的服务模型

**网络层可能提供的服务**
- 确保交付：确保分组到达目的地。
- 具有时延上界的确保交付：主机到主机的时延。
- 有序分组交付：按发送顺序到达。
- 确保最小带宽：当发送主机以低于特定比特率的速率发送比特，分组不会丢失，在一定时延到达。
- 确保最大时延抖动：发送方发送两个连续分组的时间间隔与接收到的间隔相同。

**因特网的网络层提供的服务**
- **单一服务，即尽力而为服务(best-effort service)** 。
- 分组间的定时不能被保证；
- 分组的接收顺序与发送顺序不一定相同；
- 传送的分组不能保证最终交付，即网络可能未向目的地交付分组。

![](https://feishu.cn/file/H6xfbSNU2o1XgAxhOIGcQbRBndd)

![](https://feishu.cn/file/VXqWbY8MXoHTsQx4uFHcTkpQn1e)

> 关于尽力而为
>
> - 机制的简单性使Internet得以广泛部署
> - 足够的带宽配置可使实时应用程序（例如交互式语音、视频）的性能在“大部分时间”内“足够好”
> - 可复制的、应用层的分布式服务（数据中心，内容分发网络）连接到客户端的网络附近，从而允许从多个位置提供服务
> - “弹性”服务的拥塞控制非常有用
>
> *尽力而为服务模式的成功仍有争论*

## 虚电路和数据报网络

### 连接和无连接服务

***数据报*** 网络提供网络层的***无连接*** 服务

***虚电路*** 网络提供网络层的 ***连接*** 服务

类比于TCP/UDP的面向连接/ 无连接的传输层服务：

- 任何网络中的网络层只提供两种服务之一，不会同时提供。

  - 虚电路网络：提供连接服务。
  - 数据报网络：提供无连接服务。
- 传输层：面向连接服务在网络边缘的**端系统**中实现。
- 网络层：面向连接服务在**端系统及网络核心的路由器**中实现。

### 数据报网络

- 在网络层无呼叫的过程
- 路由器： 不需要维护端到端连接的状态
- 没有网络等级的“连接”的概念
- 使用目的主机的地址进行分组转发

![](https://feishu.cn/file/WGGUb6yg5o2KOfxW89BcztyRnJe)

特点：

由互连计算机的需求发展而来。与电话网相反。

- 网络层服务模型简单。
- 端系统功能复杂：高层实现许多功能，如按序传送、可靠数据传输、拥塞控制与DNS名字解析等。

**带来的结果**

- 因特网服务模型提供的服务保证最少（可能没有），对网络层的需求最小，使得互连使用各种不同链路层技术的网络变得更加容易。
- 许多应用都在位于网络边缘的主机（服务器）上实现。

## 路由器的工作原理

### 路由器体系结构

路由器的两个关键功能:

- 运行**路由**算法/协议(RIP, OSPF, BGP)
- **转发**功能：将分组从路由器的输入链路传送到适当的输出链路。

![](https://feishu.cn/file/GtX8bXmjMoLedpx0Ni1cXUBYnzg)

### 输入端口功能

- 第一个线路端接模块：将一条物理链路端接到路由器的物理层
- 第二个数据链路处理模块：实现路由器的数据链路层功能
- 第三个查找与转发模块：实现查找与转发功能，以便分组通过路由器交换结构转发到适当的输出端口

![](https://feishu.cn/file/Q9Pmbo1XJofE5xxglN2cAl9snhb)

#### 查找/转发模块

确定将一个到达的分组通过交换结构转发给哪个输出端口。 通过查找转发表实现，这里的转发表是存储在输入端口的内存中。

分布式交换：

- 选路处理器计算转发表，给每个输入端口存放一份转发表拷贝。
- 在每个输入端口本地做出交换决策，无须激活中央选路处理器。
- 可避免在路由器中某个单点产生转发处理瓶颈。
- 目的：以线速完成输入端口的处理
- 排队：如果数据报到达输入端口的速度快于输入端口将数据报转发到交换结构的速度，就会发生排队

### 转发表

路由器有4条链路（0～3），地址与链路接口关系：设目的地址32位， 40亿个可能的IP项

- *路由器转发方法：*根据到达分组的目的地址在转发表中查询，找到相应的输出链路接口，并将分组转发出去。
- *转发表：*每台路由器有一张。目的地址与链路接口的映射表。转发表中的表项数与地址位数有关，每个可能的地址对应一项。

![](https://feishu.cn/file/SGf3b8CIAo75Udx1tHpc3gBbngh)

![](https://feishu.cn/file/YX9pb6ecdog7rax5FpRccO2rnFc)

### 最长前缀匹配

对于给定的目的地址，使用最长地址前缀匹配来完成输出端口的查找。

> 例如，对于上面的数据报转发表，下面两个 ip 分别对应链路端口 0 和 1
>
> ![](https://feishu.cn/file/Od1qbu1kroSQVpxTv8EcN5CEnkb)

最长前缀匹配 (longest prefix matching)：通常使用三态内容可寻址存储器（ternary content addressable memories, TCAM）执行内容可寻址

- 内容地址表 (content addressable): 存放地址到TCAM：在一个时钟周期内检索地址，而不管表的大小如何
- Cisco Catalyst: TCAM中有 \~1M 的路由表条目

> 路由器转发表只维持转发状态信息；
>
> 转发表由选路算法修改（1～5分钟更新）；虚电路网络转发表随虚电路的建立和拆除更新。
>
> 一个端系统发送给另一个端系统的一批分组可能在网络中选择不同的路径，到达的顺序可能不一致。
>
> example

### 交换结构

将分组从输入端口缓存交换（转发）到恰当的输出端口缓存中

![](https://feishu.cn/file/MDZHbqw7iodoNwxMVrlc286Vnnc)

交换速率：数据包从输入传输到输出的速率

- 通常以输入/输出线速的倍数来衡量
- N个输入：交换速率N倍于线速

![](https://feishu.cn/file/FIc3bAFFFoJ7DNxkyLTcnMHinM9)

#### 经内存的交换结构

- 早期用计算机作为路由器时采用的结构(第一代)
- 输入端口与输出端口之间的交换由CPU(选路处理器)控制完成
- 输入端口与输出端口类似I/O设备：

  - 当分组到达输入端口时，通过中断向选路处理器发出信号，将分组拷贝到处理器内存中；
  - 选路处理器根据分组中的目的地址查表找出适当的输出端口，将该分组拷贝到输出端口的缓存中。

![](https://feishu.cn/file/EeZ2bULAEonuDDxSMCPceJVLnBe)

- 转发速度

  - 交换速度受总线带宽的速度限制 (每个分组穿过两次总线)
  - 若总线带宽为每秒写入或读出B个分组，则总的转发吞吐量 (分组从输入端口被传送到输出端口的总速率)小于B/2。

  ![](https://feishu.cn/file/N2MqbfGw0oVf7ixQzl6cpG5cnxc)

#### 经总线的交换结构

输入端口通过一条共享总线将分组直接传送到输出端口，不需要选路处理器的干预。

- 每次只能有一个分组通过总线传送。
- 分组到达一个输入端口时，若总线正忙，会被暂时阻塞，在输入端口排队
- 路由器交换带宽受总线速率限制。

![](https://feishu.cn/file/A3Y1bldBMoGsSqxzkqMc6xIVnEc)

#### 经交换矩阵的交换结构

**纵横式交换机：由2*n* 条总线组成，*n* 个输入端口与*n* 个输出端口连接。**

到达输入端口的分组沿水平总线穿行，直至与所希望的输出端口的垂直总线交叉点：

- 若该条垂直总线空闲，则分组被传送到输出端口；
- 否则，该到达的分组被阻塞，必须在输入端口排队。

![](https://feishu.cn/file/AbBmbxinioP2FOxB9TdcJQJfn8d)

多级交换 (multistage switch): *nxn* switch from multiple stages of smaller switches

- 高级设计：利用并行性
- 在进入时将数据报分段为固定长度的信元 (cell)
- 通过交换矩阵来交换信元，在出口处重新组装数据报

![](https://feishu.cn/file/EVeeb6n27o0IUQxhL0AcKC6znih)

经交换矩阵(互连网络)进行交换

![](https://feishu.cn/file/KRcbbG4rgoSJraxAlBrcOgaSnIQ)

### 输入端口排队

当交换结构的速度慢于输入端口的速度，就会在输入端口的缓冲区发生排队

- 会导致排队延时和由于输入缓冲区溢出导致的丢包！

**线头阻塞（Head-of-the-Line (HOL) blocking）**: 在队列前面的被阻塞的数据报会阻止队列中的其他数据报被转发。

![](https://feishu.cn/file/KSK6bp5iEozSWDxuvGtcCZtknid)

### 输出端口排队

- 取出存放在输出端口内存中的分组，并将其传输到输出链路上。
- 当交换结构将分组交付给输出端口的速率超过输出链路速率，就需要**排队与缓存**管理功能。
- 当输出端口的缓冲区溢出时，就会出现**丢包**。

![](https://feishu.cn/file/YxdTbHhlwosVz8xJZPwcRM0bnjd)

![](https://feishu.cn/file/HGVqb3IlQoDJrwxgB7AclQfpnqf)

- 当经过交换结构到达的速度超过了输出端口的处理线速就会发生**排队**
- 当输出端口的缓冲区溢出时就会发生**丢包**

![](https://feishu.cn/file/DaL0by05YoPPSsxBNsLcPpXjnxh)

### 缓冲

![](https://feishu.cn/file/HuR8b9oIWoz5sEx7JVJc7Skmnee)

#### 缓冲区管理

缓冲区管理：
丢弃: 当缓冲区已满时，丢弃要添加的数据包
尾部丢弃：丢弃到达的分组
优先级：按照优先级丢弃/删除
标记：标记哪些数据包以指示拥塞（ECN，RED）

![](https://feishu.cn/file/EetcbgzlloBS5xxwVRPceKXynWb)

![](https://feishu.cn/file/XfDBbALeOoJ0KfxmPumcxG4qndb)

![](https://feishu.cn/file/DlDxbYcH2o7GknxNWGyc1AYnnNb)

![](https://feishu.cn/file/XJ08b2e3wo5InoxxDg9cyoPvnRe)

![](https://feishu.cn/file/Wjj3bDFLooERzOxwouHcDLTHnVe)

> 补充：网络中立
>
> 什么是网络中立？
>
> 技术上： ISP应该如何共享/分配其资源
>
> •调度，缓冲区管理是相应的机制
>
> 社会、经济原则
>
> •保护言论自由
>
> •鼓励创新、竞争
>
> 强制执行法律法规和政策

路由器补充

## IP协议✋（**网际协议：IPv4、寻址、IPv6及其他)**

![](https://feishu.cn/file/KL4sbEVK1oMgFYxAzpBcyHXunae)

### IP数据报格式（IPv4）

![](https://feishu.cn/file/HllabI6FAoLrggxM7j0cUqDInZc)

### IP数据报

![](https://feishu.cn/file/CbXwbK3YuoiTz5xWSmHczQfFn6e)

- 版本：占 4 位，指 IP 协议的版本，目前的 IP 协议版本号为 4 (即 IPv4)。
- 首部长度：占 4 位，可表示的最大数值是 15 个单位(一个单位为 4 字节)，因此 IP 的首部长度的最大值是 60 字节。
- 服 务 类 型：占 8 位，用来获得更好的服务。在旧标准中叫做服务类型，但实际上一直未被使用过。

> 1998 年这个字段改名为区分服务。只有在使用区分服务（DiffServ）时，这个字段才起作用。在一般的情况下都不使用这个字段

- 总长度：占 16 位，指首部和数据之和的长度，单位为字节，因此数据报的最大长度为 65535 字节。总长度必须不超过最大传送单元 MTU。
- 标识（identification）占 16 位，它是一个计数器，用来产生数据报的标识。
-  标志(flag) 占 3 位，目前只有两位有意义。第1位：保留，一般置为0第2位：“不分片位”，DF (Don't Fragment) 。第3位：“更多片位”，MF (More Fragment)。

  - 只有当 DF = 0 时才允许分片。

  - MF = 1 表示后面“还有分片”。MF = 0 表示最后一个分片。
- 片偏移（13 位）指出：较长的分组在分片后，某片在原分组中的相对位置。片偏移以 8 个字节为偏移单位。
- 生存时间（8 位）记为 TTL (Time To Live)，数据报在网络中可通过的路由器数的最大值。

  - 数据报每经过一台路由器，TTL值减1。若TTL=0，则该数据报必须丢弃。
- 上层协议(8位)字段：指出此数据报携带的数据使用何种协议，以便目的主机的 IP 层将数据部分上交给哪个处理过程

  ![](https://feishu.cn/file/Acapby7OPoTIWyx45AIc3afCnuc)

  - 协议号是将网络层与传输层绑定到一起的黏合剂；
  - 端口号是将传输层和应用层绑定到一起的黏合剂。
- 首部检验和(16 位)字段只检验数据报的首部不检验数据部分。这里不采用 CRC 检验码而采用简单的计算方法。

  > 为什么TCP/IP在传输层/网络层都执行差错检测？
  >
  > 1.**两者校验和计算的内容不同。**IP层只对IP首部计算了校验和，而TCP/UDP对整个TCP/UDP报文段进行了校验和计算。
  >
  > 2.**TCP/UDP和IP不一定属于同一个协议栈。**TCP能够运行在其他的协议上（比如ATM，IPX, Apple Talk DDP等），IP携带的数据也不一定必须要传递给TCP/UDP（传输层还有SCTP等协议）。

  ![](https://feishu.cn/file/U7V4bvDmhoELzxxop60c6WIonHe)

  - 源IP地址和目的IP地址都各占 4 字节

![](https://feishu.cn/file/TntpblVz5oja2mxIus2cE8TnnFb)

![](https://feishu.cn/file/Fg85bev7iojigwxbeYTcB9mRnoh)

> 例子

### IP地址

IP 地址: 分配给主机或路由器接口的标识符
接口: 主机/路由器与物理链路之间的边界
- 路由器有多个接口
- 主机可以有多个接口
- 每个接口有一个IP地址
IP地址有两种：IPV4和IPV6
- IPV4：32个二进制位长（4字节），常用点分十进制表示
- IPV6：128个二进制位长（16字节）常用冒号分隔表示

![](https://feishu.cn/file/PNhxbCxGioK78DxNAFkcSiWXnHc)

- 分类的IP地址。这是**最基本的编址方法**，在 1981 年就通过了相应的标准协议。
- 子网的划分。这是对最基本的编址方法的**改进**，其标准[RFC 950]在 1985 年通过。
- **CIDR构成超网。**这是比较新的**无分类编址方法 (CIDR)**。1993 年提出后很快就得到推广应用。

### IPv4编址

32比特的二进制表示和点分十进制表示法

- 将4个字节中的每一个字节分别用十进制数来表示，4个十进制数之间用 “.” 分隔。

如：

![](https://feishu.cn/file/BHuubG7JmoQdZNxRhTUcZl6enkh)

根据不同的取值范围，早期将IP地址分为五类。IP地址中前5位用于标识IP地址的类别，

- A类地址的第一位为“0”
- B类地址的前两位为“10”
- C类地址的前三位为“110”
- D类地址的前四位为“1110”
- E类地址的前五位为“11110”。

![](https://feishu.cn/file/Ex9EbIGRpoFc3oxLR1TctJtZnIg)

其中，A类、B类与C类地址为基本的IP地址。

每一类地址都由两个固定长度的字段组成，其中一个字段是网络号 net-id，它标志主机（或路由器）所连接到的网络，而另一个字段则是主机号 host-id，它标志该主机（或路由器）。两级的 IP 地址可以记为：

![](https://feishu.cn/file/OulmbxQnoosWcyx8EK9cn635nre)

![](https://feishu.cn/file/E2NCbFguboah4qxFkHycnMSlnZc)

### 特殊IP地址段

本地回环地址

127.0.0.1-127.255.255.254

这是预留的一组IP地址，主要是用来识别主机本身的地址。也叫做“localhost”，一般用来测试。

私有地址（Private address）

10.x.x.x,  172.16.x.x-172.31.x.x,  192.168.x.x

这三个地址段被称为私有IP地址段，也就是局域网所使用的地址段，在公网上不能被路由

0.0.0.0

这个地址严格上来说都不是真正意义上的IP地址。主要是用来标识不清楚的网络和主机的。系统遇到无法识别的网络或主机的时候会统一的归纳到这个地址

255.255.255.255

这个地址是受限的广播地址。主要指一个网段内的所有主机

### IP地址的一些重要特点

- **IP地址是一种分等级的地址结构。分两个等级的好处是：**

  - 第一，IP 地址管理机构在分配 IP 地址时只分配网络号，而剩下的主机号则由得到该网络号的单位自行分配。这样就方便了 IP 地址的管理。
  - 第二，路由器仅根据目的主机所连接的网络号来转发分组（而不考虑目的主机号），这样就可以使路由表中的项目数大幅度减少，从而减小了路由表所占的存储空间。
- **实际上 IP 地址是标志一个主机（或路由器）和一条链路的接口。**

  - 当一个主机同时连接到两个网络上时，该主机就必须同时具有两个相应的 IP 地址，其网络号 net-id 必须是不同的。这种主机称为**多归属主机(multihomed host)**。
  - 由于一个路由器至少应当连接到两个网络（这样它才能将 IP 数据报从一个网络转发到另一个网络），因此一个路由器至少应当有两个不同的 IP 地址。
- 用转发器或网桥连接起来的若干个局域网仍为一个网络，因此这些局域网都具有同样的网络号 net-id。
- 所有分配到网络号 net-id 的网络，无论是范围很小的局域网，还是可能覆盖很大地理范围的广域网，都是平等的。

![](https://feishu.cn/file/QSeLbNEuvoqtH2xgdf2cc9fYn0g)

路由器总是具有两个或两个以上的 IP 地址。

路由器的每一个接口都有一个不同网络号的 IP 地址。

> 两个路由器直接相连的接口处，可指明也可不指明 IP 地址。如指明 IP 地址，则这一段连线就构成了一种只包含一段线路的特殊“网络”。现在常不指明 IP 地址

### 子网划分

> 划分子网纯属一个单位内部的事情。单位对外仍然表现为没有划分子网的网络。

- 从主机号借用若干个位作为子网号 subnet-id，而主机号 host-id 也就相应减少了若干个位。

![](https://feishu.cn/file/X4qwbG39moYl4nxgNZscpezOn0p)

- 凡是从其他网络发送给本单位某个主机的 IP 数据报，仍然是根据 IP 数据报的目的网络号 net-id，先找到连接在本单位网络上的路由器。
- 然后此路由器在收到 IP 数据报后，再按目的网络号 net-id 和子网号 subnet-id 找到目的子网。
- 最后就将 IP 数据报直接交付目的主机。

### 子网掩码

当没有划分子网时，IP 地址是两级结构。

划分子网后 IP 地址就变成了三级结构。

划分子网只是把 IP 地址的主机号 host-id 这部分进行再划分，而不改变 IP 地址原来的网络号 net-id。

从一个 IP 数据报的首部并无法判断源主机或目的主机所连接的网络是否进行了子网划分。

使用**子网掩码(subnet mask)**可以找出 IP 地址中的子网部分。

![](https://feishu.cn/file/BOudbfa5Io1jTCxpCLecL0fpnjb)

![](https://feishu.cn/file/WBnub7MPHoZkoJxR6s9cGGSTnbb)

![](https://feishu.cn/file/WKtQbmnPtoZZHSx6VBxcoClnnRh)

不同的子网掩码得出相同的网络地址。但不同的掩码的效果是不同的。

#### 子网

什么是一个子网 ?（从IP地址的观点来看）
- 设备接口的IP地址具有同样的网络部分
- 没有路由器的介入，物理上能够相互到达
定义子网的方法：
- 将每个接口与其主机或路由器分离，创建隔离网络的“孤岛”
- 每个隔离的网络称为一个**子网**

![](https://feishu.cn/file/SihvbZ2tvo5vcLxC5x4cxAfMnTg)

> [网络地址是互联网上的节点在网络中具有的逻辑地址，可对节点进行寻址。 IP地址是在互联网上给主机编址的方式，为每个计算机分配一个逻辑地址，这样不但能够对计算机进行识别，还能进行信息共享。 IP主机位全0 即为网路地址(1)](https://cloud.tencent.com/developer/article/2079092)[(2)](https://www.zhihu.com/question/387013176)。[IP地址分为网络地址和主机地址两部分，网络地址代表一个子网(3)](https://zhidao.baidu.com/question/1690620029479190788.html)。[本地IP是指在路由器局域网内的IP，而网络IP是指网络所用的IP，是由三大运营商分配的IP地址(4)](https://www.zhihu.com/question/582532387)。
>
> IP 地址与网络地址的区别就是 IP 地址可分配给主机，网络地址不可分配给主机。IP 地址一般是指主机的地址。网络地址是网络地址（网络号）路由器或三层交换机对数据包进行路由选择的。子网掩码和 IP 地址相与得到了了网络地址。

![](https://feishu.cn/file/WvTobXh9FoeWv8xwklhcmDXbnYd)

![](https://feishu.cn/file/ALbEbxQ23o0FRXxYNogc4b1cnqc)

### 无分类编址CIDR

- CIDR 消除了传统的 A 类、B 类和 C 类地址以及划分子网的概念，因而可以更加有效地分配 IPv4 的地址空间。
- CIDR使用各种长度的“网络前缀”(network-prefix)来代替分类地址中的网络号和子网号。
- IP 地址从三级编址（使用子网掩码）又回到了两级编址。

![](https://feishu.cn/file/AeKObUNQwoekJAxR4gbcqC9MnRb)

#### 无分类的两级编址

无分类的两级编址的记法是：

CIDR 还使用“斜线记法”(slash notation)，它又称为CIDR记法，即在 IP 地址面加上一个斜线“/”，然后写上网络前缀所占的位数（这个数值对应于三级编址中子网掩码 1 的个数）。

CIDR 把网络前缀都相同的连续的 IP 地址组成“CIDR 地址块”。

- 任意长地址的网络部分
- 地址格式：a.b.c.d/x，其中 x 是网络部分的比特长度

#### CIDR地址块

128.14.32.0/20 表示的地址块共有$2^{12}$个地址（因为斜线后面的 20 是网络前缀的位数，所以这个地址的主机号是 12 位）。

这个地址块的起始地址是 128.14.32.0。

在不需要指出地址块的起始地址时，也可将这样的地址块简称为“/20 地址块”。

128.14.32.0/20 地址块的最小地址：128.14.32.0

128.14.32.0/20 地址块的最大地址：128.14.47.255

![](https://feishu.cn/file/SzxCb2xzAo7oPbxSexbcHCHnnhg)

在 **CIDR 之前**，全 0 和全 1 的子网号，分别和主网络的网络地址和广播地址相重叠，一般不建议使用（RFC950）；但 **CIDR 之后**，可以使用全 0 和全 1 的子网号（RFC 1878）。

### 路由聚合

一个 CIDR 地址块可以表示很多地址，这种地址的聚合常称为路由聚合，它使得路由表中的一个项目可以表示很多个（例如上千个）原来传统分类地址的路由。

路由聚合也称为构成超网(supernetting)。

CIDR 虽然不使用子网了，但仍然使用“掩码”这一名词（但不叫子网掩码）。

**假设有16个C类网络，从 201.66.32.0 到 201.66.47.0，它们可以用掩码 255.255.240.0 统一表示为网络 201.66.32.0。**

#### 构成超网

前缀长度不超过 23 位的 CIDR 地址块都包含了多个 C 类地址，这些 C 类地址合起来就构成了超网。CIDR 地址块中的地址数一定是 2 的整数次幂。

网络前缀越短，其地址块所包含的地址数就越多。而在三级结构的IP地址中，划分子网是使网络前缀变长。

### IP地址获取

主机获取IP地址的方式：

- 手工指定（保存在系统配置中）

  - Windows: 控制面板->网络
  - UNIX/LINUX: 在/etc/rc.config中，可使用**ifconfig**命令配置
- DHCP: Dynamic Host Configuration Protocol

  - 自动从一个DHCP服务器得到IP地址
  - 方便灵活

#### 动态主机配置协议

- plug-and-play（即插即用）
- DHCP概述：

  - 主机广播 **DHCP DISCOVER** 消息
  - DHCP 服务器用 **DHCP OFFER** 消息响应
  - 主机请求IP地址 **DHCP REQUEST** 消息
  - DHCP 服务器确认 **DHCP ACK/NACK** 消息
  - DHCP 终止租用期 **DHCP RELEASE** 消息

![](https://feishu.cn/file/URIqbpHIhoVpIHx58FTcRKyan3c)

![](https://feishu.cn/file/DrArbMDH1olWP7xHKrYcPKp3nQe)

![](https://feishu.cn/file/GcSybWmIGoU6WrxdyP9cgqj4nMf)

DHCP分配的不仅仅是IP地址，还可分配：

- 客户的第一跳路由器的地址（网关）
- DNS服务器的IP地址或域名
- 子网掩码

DHCP是应用层协议

### NAT网络地址转换（network address translation）

就外部世界而言，本地网络中的所有设备仅共享一个IPv4地址

![](https://feishu.cn/file/KTaeblZFko0VLQxsKRqcTwkmnbf)

本地网络中的所有设备在“专用” IP地址空间（10 / 8、172.16 / 12、192.168 / 16）中具有32位地址，这些地址只能在本地网络中使用

好处：

- 供应商ISP只需为所有设备提供**一个**IP地址
- 可以在不通知外界的情况下更改本地网络中主机的地址
- 可以更改ISP而无需更改本地网络中设备的地址
- 安全性：本地网络中的设备不可直接寻址，外界可以看到

实现：NAT 路由器必须 (透明地)：

- 外出的分组：替换每个外出的分组的(源IP 地址，端口号) 为 (NAT IP 地址，新端口号)

  - 远程客户/服务器用(NAT IP地址, 新端口号)作为目的地来响应。
- **(在NAT转换表中) 记录**每个(源IP 地址，端口号)到 (NAT IP地址，新端口号) 转换配对
- 进来的分组：对每个进来的分组，用保存在NAT表中的对应的 (源IP 地址，端口号) 替换分组中的目的域 (NAT IP 地址，新端口号）

![](https://feishu.cn/file/Lbo8bJ8HVodrT4xVDaQcw1E2n6M)

#### 限制

16-bit 端口号: 一个局域网地址可以同时支持60,000个并发连接!

NAT 存在争议

- 路由器只应该处理到第三层
- 违反了端到端主张

  - 应用程序设计者在设计时不得不将NAT加以考虑
  - 如P2P应用程序
- 应使用IPv6来解决地址短缺问题

### ICMP 因特网控制报文协议（**Internet Control Message Protocol**）

用于主机路由器之间彼此交流网络层信息

- 差错报告：不可到达的主机，网络、端口、协议
- 请求/应答 (用于ping, traceroute)

位于IP之上

- 因为ICMP消息是装载在IP分组里的

![](https://feishu.cn/file/JTuRbm14Fo046FxSsCBceWy9nGf)

### Traceroute和ICMP

源端发送一系列的UDP分组给目的端
- 第一个分组 TTL =1
- 第二个分组 TTL = 2, 等等
当第n个分组到达第n个路由器时
- 路由器丢弃该分组
- 并给源端发送一个ICMP报文   (**type 11, code 0**)
- 这个报文包含了路由器的名称和IP地址

当源端收到ICMP报文时，计算传输往返时间RTT
对每个TTL作三次
**停止发送的依据：**
- UDP报文最终到达目的端
- **目的端返回回应应答的 ICMP 报文** (**type 3, code 3**)
- 源端停止发送

### IPv6

![](https://feishu.cn/file/Dp6PboUxboTSV5xBvrsc9tbYnac)

> **与 IP v4比较，IP v6：**
>
> **无首部长度：**IPv6 首部长度固定为 40 字节
>
> **无校验和：**全部去掉，减少每一跳的处理时间
>
> **无选项**（使得首部固定为40字节）**：**使用扩展首部来实现选项功能。
>
> 服务类型字段 TOS -> **流量类型 Traffic class**
>
> 总长度 -> **有效载荷长度**
>
> 协议字段 -> **下一个首部**
>
> TTL 字段 -> **跳数限制**
>
> **无分片/组装**

#### 扩展首部

IPv6 把原来 IPv4 首部中选项的功能都放在**扩展首部**中，并将扩展首部留给路径两端的源站和目的站的主机来处理。

数据报途中经过的路由器都不处理这些扩展首部（只有一个首部例外，即**逐跳选项**扩展首部）。这样就大大提高了路由器的处理效率。

在 RFC 2460 中定义了六种扩展首部：**逐跳选项**、路由选择、分片、鉴别、封装安全有效载荷、目的站选项

#### 地址表示

为了使地址再稍简洁些，IPv6 使用**冒号十六进制记法**(colon hexadecimal notation, 简写为 colon hex)。

每个 16 位的值用十六进制值表示，各值之间用冒号分隔。例如：

**68E6:8C64:FFFF:FFFF:0:1180:960A:FFFF**

在十六进制记法中，允许把数字前面的 0 省略。例如把 0000 中的前三个 0 省略，写成 1 个 0。

冒号十六进制记法可以允许**零压缩** (zero compression)，即一连串连续的零可以为一对冒号所取代。

        **FF05:0:0:0:0:0:0:B3**    可压缩为：    **FF05::B3**

**注意：在任一地址中只能使用一次零压缩。**

冒号十六进制记法可结合使用点分十进制记法的后缀，这种结合在 IPv4 向 IPv6 的转换阶段特别有用。

例如：**0:0:0:0:0:0:128.10.2.1**

    再使用零压缩即可得出：  **::128.10.2.1**

CIDR 的斜线表示法仍然可用。

例如：60 位的前缀 12AB00000000CD3 可记为：

    12AB:0000:0000:CD30:0000:0000:0000:0000/60

或 12AB::CD30:0:0:0:0/60 （零压缩）

或 12AB:0:0:CD30::/60 （零压缩）

> IPv4到IPv6

## 通用转发和SDN

“匹配加动作”抽象：在任何层中匹配到达的数据包报头中的位，并采取措施

- 可匹配许多头部字段领域（链路层，网络层，传输层）
- 本地动作：丢弃，转发，修改或将匹配的数据包发送到控制器
- 是整个网络范围内“编程”行为

网络可编程性的简单形式

- 可编程，按数据包的“处理”
- 历史根源：主动网络
- 今天：更通用的开源网络编程语言：**P4**（[https://p4.org/](https://p4.org/)）

![](https://feishu.cn/file/K3hFbb0IYo2in7xiHgucFX64nee)

> 这里省略了\*内容，可以自己看第四章的ppt

## 路由算法✋🤯

### 选路算法

**选路算法：根据给定的网络抽象图，找出从源节点到目的节点间的最低费用路径。**

转发：将数据包从路由器的输入端口移动到适当的路由器输出端口（data plane)

路由：决定数据包从源到目标所采用的路由（control plane）

构造网络控制平面的两种方法：

- 每个路由器控制（传统方法）
- 逻辑集中控制（软件定义网络，software defined networking）

![](https://feishu.cn/file/G0eIbnEN9ouBMWxLHeIc3O8enEc)

![](https://feishu.cn/file/BRwcb9Wmzon10ixC1APcPfjsnkg)

### 路由的基本概念

**默认路由器**：与主机直接相连的路由器，又叫*第一跳路由器*。每当主机发送一个分组时，都先传送给它的默认路由器。
- *源路由器：*源主机的默认路由器。
- *目的路由器：*目的主机的默认路由器。
- 从源主机到目的主机的选路归结为从源路由器到目的路由器的选路。
**路由算法**：是确定一个分组从源路由器到目的路由器所经路径的算法
- 路由算法的关键：在给定的一组路由器以及连接路由器的链路中，找到一条从源路由器到目的路由器的“好”路径。

![](https://feishu.cn/file/HKMIbhvIXo7Ia6xCnHEcQEIHnwh)

### 网络的抽象图模型

用“节点图”表示网络的结构

图G = (N，E)表示N个节点和E 条边的集合，每条边是来自N的一对节点。

- 节点：表示路由器(做出分组转发判决的点)，如u，v，w，x，y，z。
- 边：连接节点的线段，表示路由器之间的物理链路，如(u，v)、 (u，x) 、(u，w)、…

![](https://feishu.cn/file/F2FVbFll4oERPoxLzBKcZi1cn9b)

##### 费用（cost）

Cost可以表示对应链路的物理长度、或链路速度、或与链路相关的费用。

定义：c(x, y) 表示节点 x 和节点 y 之间边的费用（从节点 x 到节点 y 的链路费用）。

- 若节点x与节点y直接相连（x与y是邻居）

  - 则 c(x, y ) = 链路费用
  - 如 c(u, v) = 2，节点u与节点v互为邻居
- 若节点x与节点y不直接相连（x与y不是邻居）

  - 则 c(x, y) = ∞
  - 如 c(u, y) = ∞，c(u, z) = ∞
- c(x, y) = c(y, x)

  - 如 c(u, v) = c(v, u) = 2

### 路由算法

![](https://feishu.cn/file/S2wbbtDZ5opSMBxjcGdcciJAnLg)

### 链路状态选路算法

**Dijkstra最低费用路径算法**

所有节点知道网络拓扑，以及每条链路的费用信息

- 通过链路状态广播来实现
- 所有节点拥有相同的信息

计算任意一个节点（源节点）到所有其他节点的最低费用路径

- 给出该节点的**转发表**

**迭代：**通过k次迭代后可以知道到达k个目的节点的最低费用路径

**基本思想**：以源节点为起点，每次找出一个到源节点的费用最低的节点，直到把所有的目的节点都找到为止。

术语定义

- ***c*(*x, y*)*：***表示从节点x到y的链路费用;

                = ∞ 不是直接邻居

- ***D*(*v*)**：表示从源节点到目的节点v的当前路径的费用；
- ***p*(*v*)**：表示从源节点到目的节点v的路径上的前驱节点(例如w是v的前驱节点)；
- ***N’***：表示已经找到最低费用路径的节点集合。

**/\* 到 v 的新费用：或者是到 v 的老费用，或者是到 w 加上从 w到 v 的已知最短路费用\*/**

算法组成：

由一个初始化步骤和其后的循环组成。

循环执行的次数与网络中的节点个数（除源节点）相同。

结束时，算出从源节点到网络中所有其他节点的最短路径。

算法描述

1. 初始化（1#～6#）

            N**’** = {源节点u}；

  对所有不在N**’**中的节点v，标出其D(v)值：

- 节点v与源节点u直接相连，D(v) = c(u, v)
- 节点v与源节点u不直接相连 ，D(v) = ∞

```SQL
初始化:
N' = {u}
对所有节点v
if v 临近 u
 then D(v) = c(u, v)
else D(v) = ∞
```

1. 找出一个到源节点的费用最低的节点w，并以此更新其它点D(v) 值

从不在N' 中的节点中找出一个D(w)值最小的节点w，并将w加入到N' 中。(9#～#10)

对不在N’ 中，但与节点w是邻居的节点v，用新的值更新

                         **D(v) = min[D(v)，D(w) + c(w, v)]**

          将节点v原值与节点v现经节点w到源节点的值比较，取小值。

1. 重复步骤2，直到所有的网络节点都在N' 中为止。

计算复杂度：

设n个节点(除源节点)，最坏情况下要经多少次计算才能找到从源节点到所有目的节点的最低费用路径?

第一次迭代：搜索所有的n个节点以确定最低费用节点

第二次迭代：检查n-1个节点；

第三次：检查n-2个节点；

依次类推，所有迭代中需要搜寻的节点总数为n(n+1)/2。

- 算法复杂性为n平方阶序O($n^2$aw2)。
- 更有效的执行可能: O(nlogn)

**构建转发表**

![](https://feishu.cn/file/SwuHbSH9ro380ax4lH1c3MUvn2d)

将网络中每一个节点作为源点，分别用上述方法计算，可以得到每一个节点的转发表。

> 注意：
>
> - 通过跟踪先前节点可构造最小成本路径树
> - 关联关系可能存在（可能被任意打破）

![](https://feishu.cn/file/DgJKbbf6totwlRx3e0PcE9USnQe)

避免振荡：

- 使链路费用不依赖于所承载的流量：不可行；
- 避免所有的路由器同时运行LS算法：比较合理。
- 即使路由器以相同周期运行LS算法，在每个节点上算法的执行时刻也不同。

**因特网的自同步：**

- 即使路由器初始时以同一周期但不同时刻执行算法，算法执行时刻最终会同步并保持。
- 采用随机时间的方法，即每台路由器随机发送链路通告。

### 距离向量路由算法DV

距离向量路由算法是一种迭代的、异步的和分布式的算法。

- 分布式：每个节点都从其直接相连邻居接收信息，进行计算，再将计算结果分发给邻居。
- 迭代：计算过程一直持续到邻居之间无更多信息交换为止。
- 异步：不要求所有节点相互之间步伐一致地操作。
- 自我终结：算法能自行停止。

#### 距离向量算法

![](https://feishu.cn/file/BS1gb46oWoejC6xTjHTcX8NGnQh)

![](https://feishu.cn/file/V0YWbG98eouRefxid3KcbWUenAe)

迭代，异步：每个局部迭代由以下因素引起：
- 本地链路代价变化
- 来自邻居的DV更新消息
分布式，自我停止：每个节点仅在其DV更改时通知邻居：
- 邻居然后通知其邻居 – 仅在必要时
- 没有收到通知，不采取任何行动

![](https://feishu.cn/file/VPAfbi05VooFHbxHm8WccSvbnFc)

#### 节点的距离向量表

![](https://feishu.cn/file/UORPbdKvGornCxxamH7ca0PTn4b)

![](https://feishu.cn/file/ID8jbPfrPoeVivxGtFOcJI3JnNd)

**更新距离向量**

![](https://feishu.cn/file/QrahbA3AhojSMfxvqDmcMBDqnhh)

![](https://feishu.cn/file/Wr9CbiYuOoasfixcoXpckzbtnmc)

#### 状态信息扩散

![](https://feishu.cn/file/ArMLbaTgpoHKlRxZeRRcyaFMnkg)

### 链路费用改变与链路故障

当一个节点检测到从它到邻居的链路费用发生变化时，就更新其距离向量，如果最低费用路径的费用发生变化，通知其邻居。

- 某链路费用减少时，节点之间链路费用减少的“好消息”在网络中能迅速传播。
- 某链路费用增加时，链路费用增加的“坏消息”传播很慢。当链路费用增加很大，会出现“计数到无穷”问题。

> 毒性逆转为\*内容，自己看ppt

### LS算法和DV算法比较

**消息复杂度：**

- LS算法：知道网络每条链路的费用，需发送***O*(*nE*)**个报文；当一条链路的费用变化时，必须通知所有节点
- DV算法：迭代时，仅在两个直接相连邻居之间交换报文；当链路费用改变时，只有该链路相连的节点的最低费用路径发生改变时，才传播已改变的链路费用。

**收敛速度：**

- LS算法：需要***O***(***nE***)个报文和***O***(***n*(2)**)的搜寻，可能会振荡
- DV算法：收敛较慢。可能会遇到选路回环，或计数到无穷的问题。

> n是节点（路由器）的集合，E是边（链路）的集合

**健壮性**：当一台路由器发生故障、操作错误或受到破坏时，会发生什么情况?

- **LS算法：**路由器向其连接的一条链路广播不正确费用，路由计算基本独立（仅计算自己的转发表），有一定健壮性。
- **DV算法：**一个节点可向任意或所有目的节点发布其不正确的最低费用路径，一个节点的计算值会传递给它的邻居，并间接地传递给邻居的邻居。**一个不正确的计算值会扩散到整个网络**。

> 练习

## 层次选路（因特网中的路由协议）

![](https://feishu.cn/file/HZntbxw7RoxqeUxqV1hcXHENniF)

使用域内路由协议，也被称作内部网关协议 (IGP)。标准的域内路由协议:

- RIP: 路由信息协议（具体内容看PPT）
- OSPF: 开放式最短路径优先用**链路状态算法** 每个router都广播**OSPF通告**，OSPF通告里为每个邻居路由器设一个表项（记录每个邻居的链路特征和费用）。通告会散布到整个自治系统 (通过洪泛法) **OSPF 优点 (RIP所没有的)**

  ![](https://feishu.cn/file/XK14bHVI7ooK1nxgvDScnDmYnbf)

  - 分发LS 分组
  - 每个节点具有拓扑图
  - 路由计算使用 Dijkstra算法

  - OSPF信息直接通过 IP传输 (不是 TCP 或 UDP）

  - **安全：**所有OSPF 消息需要认证 (防止恶意入侵)
  - 允许**多个相同开销**的路径 (在 RIP中只有一条路径)
  - 对于每个链路，有**多个消费尺度用于不同的服务类型TOS** (例如在尽力转发时卫星链路代价设置为**“低”**，而对实时应用设置为高)
  - **单播和多播**综合支持：

    - 多播 OSPF (MOSPF) 使用和 OSPF同样的链路数据库
  - 在大的区域中使用层次 OSPF
- IGRP: 内部网关路由协议 (Cisco 所有)

### Internet域间选路BGP

> BGP协议的特点BGP是一种AS(自治区域)外部路由协议，主要负责本自治区域和外部的自治区域间的路由可达信息的交换。因此，它所关心的拓扑结构是AS(自治区域)的拓扑结构。

![](https://feishu.cn/file/Sn6mbNjhRorJooxLAtEchKKnngV)

![](https://feishu.cn/file/Ey9Vb8ZnVoRQ9txW1lScbF1enPo)

#### BGP会话与通告

- 路由器对（BGP对等方）通过**半永久TCP**连接来交换选路信息：BGP 会话
- BGP会话和物理链路无关（并不总是和某条物理链路对应）。
- 当AS2通告一个前缀给AS1，说明AS2能够转发目的地址前缀是这个通告前缀的所有分组。
- AS2能够在它的通告中汇总了这些前缀。

![](https://feishu.cn/file/Kly1bdYTNo7pWVxMGKrc07bfn2g)

#### 传播可达信息

![](https://feishu.cn/file/X3TvbXR5MoT4iWxAhGEcatU2n1f)

#### 路径属性和BGP路由

当通告前缀时，通告包含了BGP属性.

- **前缀 属性 =“路由”**

两个重要的属性：

- **AS-PATH:** 包含了前缀的通告已经通告过的那些AS，如 AS 67 AS 17

  > AS-Path本身采用一种防止产生路由循环的机制，路由器不会导入任何已经在AS-Path属性中所包含的路由。
- **NEXT-HOP:** 指出到达下一个AS的具体AS间边界路由器（可能存在多条从当前AS到达下一个AS的链路）

当网关路由器接收到路由通告时，使用输入策略来决定接收/舍弃该通告。

#### BGP路由选择

路由器可能知道到相同前缀的多条路由，路由器必须从中选择。

**排除规则**（应用排除规则直到有一条留下）

- 本地偏好值属性：具有最高偏好值的路由被选择
- 最短 AS-PATH 的路由
- 最靠近 NEXT-HOP路由器的路由：**热土豆路由**
- 其他标准

#### BGP报文

BGP 报文交换使用 TCP

- **OPEN**：建立到对方的TCP连接，并对发送者进行认证
- **UPDATE**：通告新路径 (或者撤销旧路径)
- **KEEPALIVE**：在没有UPDATES时保持连结活跃；也对OPEN请求作出应答
- **NOTIFICATION**：报告前面报文的错误；也用于关闭连结

##### BGP选路策略

![](https://feishu.cn/file/KtOkbGeHqo0b77xdgT3cml7dnkd)

![](https://feishu.cn/file/BQQvbyuxbo0Ua2xnaMvcixqLnkh)

![](https://feishu.cn/file/R3Npb3NCBovzSSxKxapcEmS6nKd)

## SDN

> OpenFlow详细介绍看PPT

## 总结

**网络层提供的服务和功能**

- 主机通信
- 虚电路和数据报
- 转发
- 选路

**路由器工作原理**

**网际协议IP**

- IP报文、IP分片和重组
- IP编址和IP子网
- IP地址分类和无分类编址CIDR
- NAT网络地址转换
- IPv6协议及特点、IPv4和IPv6互通

**选路算法**

- 链路状态选路算法
- 距离向量算法
- 层次选路

**因特网中的选路协议**

- 内部网关协议：RIP、OSPF、IGRP
- 外部网关协议：BGP

**SDN**

- 概念，用途，架构
- OpenFlow

# 第五章 数据链路层

6.1节介绍链路层概述，内容包括链路层提供的服务和链路层的实现位置；

6.2节介绍差错检测和纠错技术，内容包括奇偶校验、校验和校验，以及循环冗余检测；

6.3节介绍多路访问链路和协议，内容包括信道划分协议、随机接入协议、以及轮流协议；

6.4节介绍交换局域网，内容包括链路层寻址和ARP、以太网技术、链路层交换机和虚拟局域网技术。

## 链路层概述

主机和路由器: **节点(nodes)**
沿着通信路径连接相邻节点的通信信道：**链路(links)**
- 有线链路(wired links)
- 无线链路(wireless links)
第二层的分组: **数据帧(frame)**, 它是封装了的数据报
数据链路层的职责是将数据报从一个节点传送到与该节点**直接**有物理链路相连的另一个节点。

![](https://feishu.cn/file/QbFZbtSCeoaGxpxY4UhcC13dnjh)

数据报可以在**不同的链路**上，通过**不同的链路层协议**发送：

e.g., Ethernet on first link, frame relay on intermediate links, 802.11 on last link

每个链路层协议提供**不同的服务**：

e.g., 可以提供/也可以不提供可靠数据传输服务

### 链路层提供的服务

**封装成帧，链路接入(framing, link access):**

- 封装数据报为数据帧，增加头部，尾部信息
- 如果是共享链路，首先需要接入到链路
- 在数据帧头部中，用MAC地址来标识源目的MAC地址
- 不同于IP地址

**在相邻节点之间可靠传输数据帧**

- 第3章：传输层实现数据可靠传输
- 在比特错误率很低的链路(光纤、双绞线)很少使用
- 无线链路：高比特错误率

> 问题：为什么要在链路层和端到端都实现可靠传输？

**流量控制(flow control):**

用于控制发送节点向直接相连的接收节点发送数据帧的频率

**差错检测(error detection):**

- 差错可能由信号衰减、噪声引入
- 接收方检测是否出现错误：

  - 通知发送方重传或丢弃数据帧

**错误纠正(error correction):**

接收方标识和纠正比特错误，而不需要请求重传

**半双工和全双工(half-duplex and full-duplex):**

在半双工模式，链路的两个节点都可以发送数据，但是不能同时发送

- 在主机和网络设备(路由器)上实现
- 在主机上，链路层的主体部分是在**网络适配器**上实现的(称为网卡)

  - 以太网卡，802.11卡；以太网芯片组
  - 实现链路层和物理层的功能
- 硬件、软件、固件的组合

![](https://feishu.cn/file/QUfcbOXrQo7eSvxRe0qcphGvnFb)

![](https://feishu.cn/file/FnrHbIozpoSc2yxWoIscqFLKn5c)

## 差错检测和纠错

**比特级差错检测和纠错**
- 对一个节点发送到一个相邻节点的帧，检测是否出现比特差错，并纠正。
- 相关技术很多。
- 差错检测和纠错的过程
**差错检测并非100%可靠**
- 协议可能丢失一些错误
- 差错校验位越多，检测和纠正功能越好
**发送节点**
- 将数据D附加若干差错检测和纠错位EDC，一起发送到链路。
- 数据D包括网络层传来的数据报，以及链路级寻址信息、序列号和其他字段。
- 保护范围包括数据D的所有字段。

![](https://feishu.cn/file/SIOJbCPe9ozXRfxRdnRcVSTanyh)
**接收节点**
- 接收比特序列D'和EDC'。
- 如果发生传输比特错误（0->1，1->0），D'和EDC'可能与发送的D和EDC不同。
- 接收方根据D'和EDC'，判断D'是否和初始的D相同（D的传输是否正确）。

  - 正确：解封取出数据报，交给网络层；
  - 出错：差错处理。

差错检测和纠正技术不能保证接收方检测到所有的比特差错，即*可能出现未检测到的比特差错*，而接收方并未发现。

选择一个合适的差错检测方案使未检测到的情况发生的概率很小即可。差错检测和纠错技术越好，越复杂，开销更大。

**奇偶校验**：最基本的方法。

**Internet校验和**：常用于传输层。

**循环冗余检测**：常用于链路层。

### 一比特奇偶校验

![](https://feishu.cn/file/FlplbNQIloVbaVxEGwycOh5unqF)

### 二维奇偶校验

![](https://feishu.cn/file/A2i2bL0ouo3WkbxzaEScOYIvnic)

**特点：**

- 可以检测并纠正单个比特差错（数据或校验位中）。
- 能够检测(但不能纠正)分组中任意两个比特的差错。

### Internet校验和方法

![](https://feishu.cn/file/JSjYbti1UopLZdxUy5fcf50Tntb)

- 分组开销小：检查和位数比较少
- 差错检测能力弱
- 适用于传输层（差错检测用软件实现，检查和方法简单、快速）
- 链路层的差错检测由适配器中专用的硬件实现，采用更强的CRC方法

### 循环冗余检测

计算机网络中广泛采用

- **循环冗余检测CRC (cyclic redundancy check)编码：**

  - 即*多项式编码*，把要发送的比特串看作为系数是0或1的一个多项式，对比特串的操作看作为多项式运算。
  - $10111 \rightarrow x^4+x^2+x+1$
- **基本思想：**

  - 设发送节点要把数据*D*（*d* 比特）发送给接收节点。
  - 发送方和接收方先共同选定一个*生成多项式 G*（*r*+1比特），最高有效位 (最左边)是1。

#### 基本思想

**发送方：**

- 计算出一个 r 位附加比特 R，**添加到D的后面产生DR**（d+r 比特）
- DR 能被生成多项式 G 模2运算整除，一起发送。

**接收方：**

- 用生成多项式 G 去除接收到的 DR（d+r比特）

  - 余数非0：传输发生差错；
  - 余数为0：传输正确，去掉尾部 r 位，得所需数据 D。

![](https://feishu.cn/file/COAXbMmddoJIZoxdBxMcaKJnnDc)

- 模2运算：

  ![](https://feishu.cn/file/SkPwbBocRoxSf7x8dYCc1nJLnOb)

#### 计算R（CRC比特）

![](https://feishu.cn/file/ButOb8SGjoDlsCxjOfqcWla3nPb)

> 注意：这里的 n 是一个序列，不是一个数。

#### CRC的特点

生成多项式G的选择：常见的有8、12、16和32 比特生成多项式G。

国际标准已经定义了8-、16-、32-位生成多项式G；8-位CRC用于ATM信元首部的保护；32-CRC用于大量链路层IEEE协议。其他检错方法不常用，故不作专门介绍

- CRC8生成多项式为$G(x) = x^{8}+x^{5}+x^{4}+1$
- CRC16生成多项式为$G(x) = x^{16}+x^{12}+x^{5}+1$
- CRC-32 生成多项式为$G(x) = x^{32}+x^{26}+x^{23}+x^{22}+x^{16}+x^{11}+x^{10}+x^{16}+x^{8}+x^{7}+x^{5}+x^{4}+x^{2}+x+1$

CRC特点：**能检测小于 r+1 位的突发差错（所有连续的 *r* 比特或者更少的差错可以检测到）、任何奇数个比特差错。**

### 差错检测方法比较

- 奇偶校验能力最弱，CRC校验能力最强。
- 奇偶校验通常用于简单的串口通信
- Internet校验和通常用于网络层及其之上的层次，要求简单快速的软件实现方式
- CRC通常应用于链路层，一般由适配器硬件实现

## 多路访问链路和协议

两种网络链路：

- 点对点链路：链路两端各一个节点。一个发送和一个接收。如点对点协议PPP。
- 广播链路：多个节点连接到一个共享的广播信道。

广播：任何一个节点传输一帧时，信号在信道上广播，其他节点都可以收到一个拷贝。常用于局域网LAN中，如早期的以太网和无线局域网。

> 本节主要学习**广播链路的信道共享技术**

**多路访问问题**：如何协调多个发送和接收节点对共享广播信道的访问。相关技术即是多路访问协议（也称多址访问协议）。

### 多路访问协议

目的：协调多个节点在共享广播信道上的传输。

- 避免多个节点同时使用信道，发生冲突（碰撞），产生互相干扰。

冲突（collide）：两个以上的节点同时传输帧，使接收方收不到正确的帧（所有冲突的帧都受损丢失）。

- 造成广播信道时间的浪费。
- 多路访问协议可用于许多不同的网络环境，如有线和无线局域网、卫星网等。

理想的多址访问协议

速率为 R bps的广播信道

1. 当一个节点有数据发送时，它能以R bps的速率发送
2. 当有M个节点要发送数据，每个节点的平均发送速率为 R/M
3. 完全分散：

   - 不需要主节点协调传输
   - 不需要时钟、时隙同步
4. 简单

多路访问协议类型

- 信道划分协议

  - 把信道划分为小“片” (时隙)
  - 给节点分配专用的小“片”
- 随机访问协议

  - 不划分信道，允许冲突
  - 能从冲突中“恢复”
- 轮流协议主要有TDMA、FDMA、CDMA三种。设信道支持 *N* 个节点，传输速率是 *R* b/s。

  - 通过轮流访问信道避免冲突，要发送的节点越多轮流时间越长

  #### 信道划分协议

  - **时分多路访问TDMA (time division multiple access)**将时间划分为*时间帧*，每个时间帧再划分为*N个时隙*（长度保证发送一个分组），分别分配给*N*个节点。每个节点只在固定分配的时隙中传输。TDMA的特点：

    - 避免冲突、公平：每个节点专用速率$R/N$b/s
    - 节点速率有限：$R/N$b/s
    - 效率不高：节点必须等待它的传输时隙
  - **频分多路访问FDMA (frequency division multiple access)**将总信道带宽 R b/s划分为 N 个较小信道（频段，带宽为R/N），分别分配给 N 个节点。FDMA特点：

    - 避免冲突、公平：N个节点公平划分带宽；
    - 节点带宽有限、效率不高：节点带宽为R/N。

  ![](https://feishu.cn/file/AEc6bB8ApokjTnxY4cKc0vPKnSg)

  - **码分多路访问CDMA (frequency division multiple access)**

    - 每个节点分配一个唯一的编码
    - 每个节点用它唯一的编码来对它发送的数据进行编码
    - 允许多个节点“共存” ，信号可叠加，即可以同时传输数据而无冲突 (如果编码 是“正交化”的)

#### 随机访问协议

基本思想：

- 发送节点以信道全部速率（*R* b/s）发送；
- 发生冲突时，冲突的每个节点分别等待一个随机时间，再重发，直到帧(分组)发送成功
- 节点间没有协调者

典型随机访问协议：

- ALOHA协议(纯ALOHA，时隙ALOHA)
- 载波监听多路访问CSMA协议
- 带冲突检测的载波监听多路访问CSMA/CD
- 带冲突避免的载波监听多路访问CSMA/CA

#### 轮流协议

**多路访问协议理想特性：**

- 只有一个节点活动时，吞吐量R b/ s；
- 有M个节点活动时，吞吐量R/M b/ s。
- ALOHA和CSMA协议有第一个特性，但没有第二个特性

1. 轮询协议

轮询(polling):
主节点“邀请”从节点依次传送
问题:
- 轮询的开销
- 延时
- 单点故障(主节点)

![](https://feishu.cn/file/KECtbXT7DobPdwxtr8vcbD4gn3d)

轮询协议要求首先从连入共享信道的节点中选择一个作为主节点，其余节点为从节点。

主节点以循环的方式轮询每个节点。例如主节点首先向节点1发送一个报文，告诉它（节点1）能够传输的帧的最多数量。如果节点1有数据要发送，则最多可发送允许的最多数据的数据；然后主节点会继续询问节点2，节点3。

轮询的优点是消除了困扰随机接入的碰撞和空时隙问题，这使得轮询能取得更高的效率。

但是它也有缺点：

- 轮询引入了额外的开销，poll报文；
- 该协议引入了轮询时延，即通知一个节点“它可以传输”所需的时间。
- 如果主节点有故障，整个信道都会变得不能工作。

1. 令牌传递协议

令牌传递(token passing):
控制令牌顺序从一个节点传递到下一个节点。
问题:
- 令牌开销
- 延时
- 单点失效(token)

![](https://feishu.cn/file/S2Vdbvl6DoIGZmxjjoScgSQ5n1f)

在这种协议中没有主节点，一个称为令牌的小的特殊帧在节点之间以某种固定的次序进行交换。

例如节点1可能总是把令牌发送给节点2，节点2可能总是把令牌发送给节点3，而节点4总是把令牌发送给节点1.

当一个节点收到令牌时，仅当它有一些数据帧要发送时，它才持有这个令牌，否则，它立即向下一个节点转发该令牌。

当一个节点收到令牌时，如果它确实有数据帧要传输，它发送最大数目的帧数，然后把令牌转发给下一个节点。

令牌传递是分布式的，有很高的效率。但是它也有一些问题：

例如一个节点的故障可能会使整个信道崩溃。

### 总结

![](https://feishu.cn/file/FVlLbgzdpo9pkExTlm6cQdjsnrd)

## 交换局域网

- 局域网：Local Area Network ( LAN )
- 多址访问协议广泛应用于局域网
- 基于随机访问的CSMA/CD广泛应用于局域网
- 基于令牌传递技术的令牌环和FDDI在局域网技术中变得次要或被淘汰
- 链路层技术的发展，使得局域网、城域网、广域网的概念变得越来越模糊和不重要
- 主要特点：网络为一个组织所拥有，且地理范围和站点数目均有限
- 局域网按拓扑结构进行分类：星形网、环形网、总线网、树形网和网状网

### 常见的网络拓扑结构

#### 星型结构

- 辐射状连接
- 中央结点集中式通信控制
- 优点：结构简单，访问协议简单，单个节点的故障不会影响到整个网络。
- 缺点：对中央结点的可靠性要求很高，一有故障，全网瘫痪。

![](https://feishu.cn/file/Pgfbbe3r8oyI25xvPwWcyPGFnRe)

#### 总线结构

所有的站点都连接在同一根传输线，即“总线”上
- 优点：结构简单，易于扩充
- 缺点：故障检测比较困难

![](https://feishu.cn/file/Toa9b05rcorGRcxrukPc5sFonyf)

#### 环形结构

站与站点之间首尾相接，形成一个环，数据只能沿单方向传输
- 优点：这种结构适合于光纤介质。实时性较强
- 缺点：如果处理不当，站点的故障会引起全网故障

![](https://feishu.cn/file/BzfmbWe8xoff1HxiLiLcXHlEn1c)

#### 树形结构

它是从星型拓扑演变而来的，形状像一棵倒挂的树
- 特点：与星型拓扑大致相似。它与星型结构相比降低了通信线路成本，增加了网络复杂性

![](https://feishu.cn/file/SUVAbYr00oaZ3qxjWcCcGjqTn6g)

#### 网状结构

网状网络的每一个站点都与其它站点一一直接互连
- 优点：连接方法主要是利用冗余的连接，实现站与站之间的高速传输和高容错性能，以提高网络的速度和可靠性
- 缺点：关系复杂，建网难，维护难

![](https://feishu.cn/file/Tax3bLfNNo53HAx2BLVcP31lnUe)

### 计算机与局域网的连接

计算机与局域网通过网络接口板进行连接，网络接口板又称通信适配器（Adapter）或网络接口卡NIC（Network Interface Card），通常我们称为“网卡”。

![](https://feishu.cn/file/IimIbmgYRoGViExokBScUDuXnE3)

![](https://feishu.cn/file/HIkjbFODboiNMbxdbEBcYltKnYd)

### 链路层寻址和ARP

每个节点有网络层地址和链路层地址。

网络层地址：节点在网络中分配的一个唯一地址（IP地址）。用于把分组送到目的IP网络。长度为32比特（IPv4）。

链路层地址：又叫做MAC地址或物理地址、局域网地址。

- 用于把数据帧从一个节点传送到另一个节点(同一网络中)。

MAC地址（LAN地址、物理地址）：

- 节点“网卡”本身所带的地址（唯一）
- MAC地址长度通常为6字节(48比特)，共$2^{48}$个
- 6字节地址用16进制表示，每个字节表示为一对16进制数
- 网卡的MAC地址是永久的（生产时固化在其ROM里）

### 局域网地址

局域网中每个网卡都有唯一的局域网地址

![](https://feishu.cn/file/InyHb5me1os2b9x55ElcmluLnfd)

### MAC地址分配

由专门机构IEEE管理物理地址空间，负责分配六个字节中的前三个字节（高24位，地址块）

- MAC 地址是平面结构：带有同一网卡的节点，在任何网络中都有同样的MAC地址。
- IP地址具有层次结构：当节点移动到不同网络时，节点的IP地址发生改变。

![](https://feishu.cn/file/K6TIb3c7joJnwXxz6H6ctCNZnth)

### MAC地址识别

由“网卡”负责MAC地址的封装和识别。

- **发送适配器**：将目的MAC地址封装到帧中，并发送。所有其他适配器都会收到这个帧。
- **接收适配器**：检查帧的目的MAC地址是否与自己MAC地址相匹配：

  - 匹配：接收该帧，取出数据报，并传递给上层。
  - 不匹配：丢弃该帧。
- **广播帧：**发送给所有节点的帧

> 广播帧是发送给所有节点的帧，因此它的目的MAC地址需要用广播地址，广播地址就是全1地址：FF-FF-FF-FF-FF-FF

### 节点的三种不同地址表示

**应用层的主机名、网络层的IP地址和链路层的MAC地址**

> 第一种表示是：应用层的主机名，例如域名；
>
> 第二种表示是：网络层的IP地址，用于在网络层寻址，即路由器根据目的IP地址来进行转发；主机也根据目的IP地址是否是本机地址来判断是否接收。
>
> 第三种表示是：链路层的MAC地址，用于在链路层寻址，即实际链路传输时，每个主机网卡根据目的MAC地址是否是本机的MAC地址来判断是否接收。

实际在链路上传输时，根据MAC地址，确定相应的节点

**地址之间如何进行转换：**
       **主机名**$\rightarrow$**IP地址**$\rightarrow$**MAC地址**
- *DNS域名系统：*将主机名解析到IP地址。DNS为在因特网中任何地方的主机解析主机名。
- *ARP地址解析协议：*将IP地址解析到MAC地址。ARP只为在同一个LAN上的节点解析IP地址。

![](https://feishu.cn/file/CATzbIrdZo0jLJxbc1Ecn9Z9nux)

### ARP(Address Resolution Protocol): 地址解析协议

![](https://feishu.cn/file/Mc6Zbw2NEoF7EKx0CTHcZ9A6nUd)

1. 主机A希望发送数据报给主机B

   - B的MAC地址不在A的ARP映射表中
2. 主机A 广播 ARP查询分组, 其中包含**B的IP地址**

   - **目的MAC地址 = FF-FF-FF-FF-FF-FF**
   - 局域网中所有节点收到ARP查询分组
3. 主机B收到ARP查询分组，返回B的MAC地址给主机A

   - 包含有B的MAC地址的帧发送给主机A(单播)
4. 主机A在它的ARP表中缓存 **IP-to-MAC 地址对，**直到信息

   - 软状态：信息超时会被删除，除非有新的更新消息
5. ARP是即插即用的:

   - 节点创建ARP表不需要网络管理员的干预

![](https://feishu.cn/file/VY4vbS0RKo7CkExFQaQcKwnMn1e)

![](https://feishu.cn/file/GLrxbWpAPoZwzSxbJTRcqGJlnRf)

![](https://feishu.cn/file/YId3bSw0HoLfqTxpjNWcYChFnRb)

![](https://feishu.cn/file/R52Ib4E3Uo3lFZxed2tclHZrn5e)

![](https://feishu.cn/file/CiOfbSuifon89Gx7VcFcm79EnWf)

### 以太网（Ethernet）

到目前为止，以太网是最为著名的有线局域网技术

以太网成功的原因：

- 是第一个广泛使用的局域网技术；
- 简单、便宜；
- 版本不断更新，数据速率更高、成本更低。

![](https://feishu.cn/file/C1sCbOVhqo6xA1xMYHQcB98Fn6e)

#### 以太网的物理拓扑结构

总线(bus): 一直流行到90年代中期

- 所有节点都属于相同的冲突域

星形(star):目前流行

- 中心是交换机
- 每个端口运行一个独立的以太网协议(节点相互之间不发生碰撞)

![](https://feishu.cn/file/JDVsbv6I0oSMR8x5egrcULVtn8c)

#### 以太网物理层标准

![](https://feishu.cn/file/Ki0kb1xWvo7qzLxlZDBcF5gInRg)

以太网技术:10Base-T 和 100Base-T

- 10/100 Mbps速率；后者被称为 “快速ethernet”
- T 表示双绞线
- 各节点都连接到集线器上“星型拓扑结构”；在节点和适配器间最大距离为100米
双绞线（Twisted Pair）是由两条相互绝缘的导线按照一定的规格互相缠绕（一般以逆时针缠绕）在一起而制成的一种通用配线，属于信息通信网络传输介质。双绞线过去主要是用来传输模拟信号的，但现在同样适用于数字信号的传输。
分类：
- 1类线(CAT1)\~7类线(CAT7)，目前常用的是5类和超五类
- 按是否有屏蔽层，分为屏蔽线和非屏蔽线

![](https://feishu.cn/file/ADYFbqhTLoyvIsxYobjccpO0nfK)
- 双绞线的两头需要按一定顺序把各根线排好，然后接入水晶头中方可使用
- 国际上常用的制作双绞线的标准包括EIA/TIA 568A和EIA/TIA 568B两种

1000BASE系列：

1000BASE系列有四种传输介质标准：

- 1000BASE-T使用非屏蔽双绞线作为传输介质提供1000M的传输速度
- 1000BASE-LX使用单模光纤
- 1000BASE-SX使用多模光纤
- 1000BASE-CX使用平衡、屏蔽铜缆，它可以用于机房的互连

#### 以太网链路层控制技术

![](https://feishu.cn/file/ULEibcESpoTievx9VJ6ccTtEnog)

#### 以太网的帧结构

发送方适配器将IP数据报（或其他网络层协议分组）封装成以太网帧，并传递到物理层。

常用的以太网 MAC 帧格式有两种标准 ：

- DIX Ethernet V2 标准
- IEEE 的 802.3 标准

最常用的 MAC 帧是**以太网 V2 的格式**。

![](https://feishu.cn/file/FZ86b6EsroNAaqxxxm6cFAYyncA)

如图所示，包括了前同步码、目的MAC地址、源MAC地址、类型、数据和CRC校验码。

注意这里CRC检验的数据只包含目的MAC地址、源MAC地址、类型、数据四部分。

首先发送方的发送适配器将IP数据报封装成以太网帧，并传递到物理层。

*接收方的*接收适配器从物理层收到该数据帧，抽取出IP数据报，并传递给网络层。

![](https://feishu.cn/file/X2M2b1kCNon0IyxKQJXcD8S1nLg)

- 前同步码

  - 前7字节是“10101010”，最后一个字节是“10101011”。
  - 使接收方和发送方的时钟同步，接收方一旦收到连续的8字节前同步码，可确定有帧传过来。
  - 前同步码是“无效信号”，接收方收到后删除，不向上层传送。
  - CRC的校验范围不包括前同步码。
- 源、目的MAC地址(各6字节)如果主机A向主机B发送一个IP数据报，主机B只接收目的MAC地址与自己MAC地址匹配的数据帧或广播地址的数据帧，并将数据字段的内容传递给网络层。否则，丢弃该帧。
- 类型字段(2 字节)以太网可以“多路复用”（支持）多种网络层协议。通过“类型”字段区分。

  - 发送方填入网络层协议“类型”编号；
  - 接收适配器根据“类型”字段，将数据字段传递给相应的网络层协议。
- 数据字段(46～1500 字节)携带网络层传来的IP数据报

  - 以太网的最大传输单元MTU是1500字节：

    - 若IP数据报超过1500字节，必须将该数据报分段。
  - 最小长度是46字节：

    - 如果IP数据报小于46字节，必须填充为46字节。接收方网络层去除填充内容。
- 循环冗余检测CRC(4字节)

  - 发送主机计算CRC：范围包括目的地址、源地址、类型、数据字段的比特，结果放入帧CRC字段。
  - 接收主机进行CRC校验：接收主机对收到的帧进行同样计算，并校验结果是否和CRC字段的内容相等。若计算结果不等于CRC字段的值(CRC校验失败)，该帧有差错。

#### 不可靠的无连接服务

以太网向网络层提供的服务。

- **无连接服务：**通信时，发送方适配器不需要先和接收方适配器“握手”。
- **不可靠的服务：**接收到的帧可能包含比特差错。

  - 收到正确帧，不发确认帧；
  - 收到出错帧，丢弃该帧，不发否定帧。
  - 发送适配器不会重发出错帧。
  - 丢弃数据的恢复是通过终端传输层的可靠数据传输机制来实现的
  - **以太网并不知道是传输新数据，还是重传数据。**
- 以太网的MAC协议：使用无时隙的CSMA/CD协议（二进制指数回退）CSMA/CD的基本原理是：所有节点都共享网络传输信道，节点在发送数据之前，首先检测信道是否空闲，如果信道空闲则发送，否则就等待；在发送出信息后，再对冲突进行检测，当发现冲突时，则取消发送。

### 链路层交换机

链路层设备

- 存储转发数据帧
- 检查达到的数据帧的MAC地址，有选择的转发数据帧到一个或多个输出链路，当数据帧被转发到一个共享网段时，使用CSMA/CD来访问共享链路

透明

- 主机不关心是否存在交换机

即插即用和自学习

- 交换机不需要手工配置

![](https://feishu.cn/file/Kvj9bfPYOom43Lxk96gcGzBLnQb)

#### 支持多节点同时传输

- 每个主机由单独的链路直接连到交换机端口
- 交换机可以缓存数据帧
- 以太网协议在每个输入链路使用，无碰撞，全双工
- 每条链路自身是一个碰撞域
- 交换机：A-to-A‘和B-to-B’可以同时传输，而不会发生碰撞

![](https://feishu.cn/file/Bgn2buwwwoMeGQxhYalcBVo1nzh)

#### 自学习

- 交换机会学习通过哪些端口可以到达哪些主机
- 当收到数据帧时，交换机“学习”发送主机的位置：进入的局域网网段(到达端口)
- 在转发表中记录发送主机/位置对

![](https://feishu.cn/file/Y2fmbdwv8oFmiGx24KKcbGsgnSe)

#### 数据帧的过滤/转发

当交换机收到数据帧：

1. 记录到达链路和发送主机的**MAC地址**
2. 使用数据帧的目的MAC地址，**在转发表中检索**
3. **如果在转发表条目中找到对应的MAC地址**
4. 执行{

  **如果** 目的MAC地址对应的端口与数据帧的达到端口相同

  **则** 丢弃该数据帧

  **否则** 转发该数据帧到条目指定的端口

}

1. **否则，向除到达端口之外的所有端口转发(flood，泛洪)**

#### 交换机互连

交换机可以互连在一起

![](https://feishu.cn/file/TUHfbmHA9o0keWxdrrwclDY4nhh)

**问题：**A发送数据帧给G——S1是怎么知道要把数据帧先转发到S4和S3的？

**回答**：**泛洪和自学习**

当数据帧到达S1时，可能S1的转发表中没有G主机的MAC地址的表项，于是S1将该数据帧泛洪，那么S4的端口也会收到这个泛洪的数据帧，

如果S4的转发表也没有G主机的MAC地址对应的表项，则S4会继续泛洪，于是S3也会收到数据帧，如果S3的转发表仍然没有G主机的MAC地址，则S3会继续向它的端口泛洪，直到数据帧到达G主机。

#### 交换机的交换特点

-  识别目的MAC地址，根据交换表进行端口选择
- 识别源MAC地址更新交换表

**交换机的交换方式：**

- 存储转发（缓存整个帧后再转发）

  ![](https://feishu.cn/file/VWaRbhI1dozA0YxwQFdcV7WcnFd)
- 快速分组又称直通交换（识别出目的地址直接转发）**存储转发：**具有差错检测功能，转发时延较大，适用于出错率高的链路。**快速分组又称直通交换：**不具有差错检测功能，转发时延较小，适用于时延要求高，出错率低的链路。

  ![](https://feishu.cn/file/T0bibIpA5oTciyx6aB6cQz04n9g)

#### 三层交换机

三层交换是相对于传统的交换概念而提出的

- 传统的交换技术是在OSI网络参考模型中的第二层（即数据链路层）进行操作的，通常称做“二层交换机”。、
- 三层交换技术能够在网络模型中的第三层实现数据包的高速转发。
- 简单地说，三层交换技术就是二层交换技术+三层转发技术，三层交换机就是“二层交换机+基于硬件的路由器”

![](https://feishu.cn/file/UfG1b3H27oqudvxowZyc7gXynSe)

> 一次路由，多次交换

##### 工作原理

- 发送站点A在开始发送时，把自己的IP地址与B站的IP地址比较，判断B站是否与自己在同一子网内。
- 若目的站B与发送站A在同一子网内，则进行二层的转发。
- 若两个站点不在同一子网内，则发送站A要向“缺省网关”发出ARP请求，请求获得B的MAC地址。
- l如果三层交换机知道B的MAC地址，则向A回复B的MAC地址。否则三层交换机根据路由信息向B站广播一个ARP请求，B站得到此ARP请求后向三层交换机回复其MAC地址，三层交换机将B站的MAC地址保存到二层交换引擎的MAC地址表中，并回复给发送站A。
- A直接用B的MAC地址封装数据帧，三层交换机接收到数据后直接进行二层交换。

机构网络

![](https://feishu.cn/file/WUMqbi51mo5OROxliddcO0fFnq9)

#### 交换机&路由器

两者都是存储转发设备：
- 路由器: 网络层设备(检查网络层头部)
- 交换机：链路层设备(检查链路层头部)
两者都有转发表：
- 路由器：使用路由算法计算转发表，基于IP地址转发
- 交换机：通过泛洪、自学习来学习转发表，基于MAC地址转发

![](https://feishu.cn/file/ScELbp4ChojaKJxfngichMonnuf)

#### 交换机优缺点

优点

- 即插即用：不需网络管理员干预；
- 较高的分组过滤和转发率：二层数据处理；
- 拓扑结构限制为一棵生成树： 防止广播帧循环。

缺点

- 较大的ARP表产生可观的ARP流量和处理量；
- 可能产生“广播风暴”：某台主机失控，并传输无穷的以太网广播帧流，交换机将转发所有这些帧，导致整个以太网的崩溃。

#### 路由器优缺点

优点

- 网络寻址是层次的；
- 若网络中存在冗余路径，分组不会在路由器中循环。
- 无生成树限制，使用路由器构建因特网可以采用大量丰富的拓扑结构。
- 可以使用源和目的之间的最佳路径。
- 为第二层的广播风暴提供防火墙保护。

缺点

- 非即插即用：路由器及主机都需配置IP地址。
- 每个分组的处理时间比交换机长。

> **小网络（几百台主机）：采用交换机。**
>
> **大网络（几千台主机）：使用路由器。**

![](https://feishu.cn/file/YBl1bPRjNoXsdNx7FGHcqmw7ncg)

### VLAN

![](https://feishu.cn/file/UTm7bsN6doo89WxoYRkcyNFMnho)

#### 基于端口的VLAN

**流量隔离：**从1-8号端口进/出的帧，只能访问1-8号端口
**动态成员：**端口可以在VLAN之间动态调整
**VLAN间转发：**通过路由完成（在实际中，厂商会将路由功能和交换功能都整合在一台设备中）

![](https://feishu.cn/file/X7f8bv8uJoPn0OxeEwGcmCRtn9e)

#### 跨越多个交换机的VLAN

![](https://feishu.cn/file/AMgrbBa7xoApZFxu0Ndcab66nqf)

- ***Trunk Port*（干线端口）:** 每台交换机上的一个特殊端口被配置为干线端口，干线端口属于所有VLAN，发送到任何VLAN的帧经过干线链路转发到其他交换机。干线端口承载定义在多个物理交换机之上的VLAN间的流量
- 某一个VLAN内的流量帧，如果要跨域物理的交换机，需使用802.1q格式（带有VLAN ID 信息）
- 802.1q协议的作用：对干线端口之间传输的帧，添加/移除额外的头部字段

## 总结

- 链路层功能、提供的服务
- 差错检测方法
- 多路访问链路和协议
- 局域网技术
- 以太网技术(链路层和物理层的实现方式)

  - 帧格式
  - 以太网提供无连接、不可靠的服务
  - 以太网采用的CSMA/CD原理
  - 物理层曼彻斯特编码\*
- 集线器和交换机
- VLAN

# 第六章

## 网络编程相关基础知识

### 客户机/服务器体系结构

服务器：
- 总是打开的主机
- 具有固定的、众所周知的IP地址
- 主机群集常被用于创建强大的虚拟服务器
客户机:
- 同服务器端通信
- 可以间断的同服务器连接
- 可以拥有动态IP地址
- 客户机相互之间不直接通信

![](https://feishu.cn/file/MkoZb2iOto25cAxuCp1ctxZvnug)

### 并发与并行

**并行(*Parallelism*)**
- 真正同时发生
**并发(*Concurrency*)**
- 看起来同时发生一般采用分时机制
并发的价值
- 减少客户平均网络服务等待时延
操作系统并发
- 时间片、多CPU、多核
服务器并发
- 多进程、多线程、I/O复用

![](https://feishu.cn/file/VCpqbxqtNoPWQtxUdatcTXeKn3c)

### 字节序

**字节(*Byte*)**

- 传输和存储信息的最小单位。
- 各种数据类型，都是由字节构成。

**主机字节序(*Big-Endian | Little-Endian*)**

- 不同类型的机器处理数据时，会按特定的字节排列顺序读取存储器。

![](https://feishu.cn/file/YX5MbSJGoolCeYxLIUycPCB8nAc)

![](https://feishu.cn/file/VVR0bZC8VowQfJxNvZocaL38ngh)

> **如果我们将0x1234abcd写入到以0x0000开始的内存中，则结果为：**
>
>              big-endian  little-endian
>
>  0x0000    0x12             0xcd
>
>  0x0001    0x34             0xab
>
>  0x0002    0xab             0x34
>
>  0x0003    0xcd             0x12

***Network-Endian***

网络字节顺序是TCP/IP中规定好的一种数据表示格式，它与具体的CPU类型、操作系统等无关，从而可以保证数据在不同主机之间传输时能够被正确解释。

- 网络字节顺序采用Big-Endian排序方式，总是从低位地址开始传输。
- 发送数据包时，程序将主机字节序转换为网络字节序；接收数据包时，则将网络字节序转换为主机字节序。

![](https://feishu.cn/file/JttKbXf3LoY9apxgjKccdd4Lnah)

> The result in Ubuntu is “little-endian”.

![](https://feishu.cn/file/Z4rKbA3FXoWoGrxEbIeco8X9nUe)

![](https://feishu.cn/file/O9nubbbLEoODl3xiAYgc6UAqnff)

> EXAMPLE

### ILP/LP/LLP约定

C 语言只规定了，long 型占用字节数不小于 int 型， int 型不小于 short 型，所以不同的编译器对于每种数据类型就有不同的实现。

数据（字长）模型是编译器用来确定基本数据类型长度的，有 LP64、ILP64、LLP64、ILP32、LP32。

- integers (I), long integers (L), and pointers (P)

![](https://feishu.cn/file/PWvbbs7bZolNCuxzq4nc4WMTnSh)

### 数据结构对齐

数据结构对齐是操作系统为了快速访问内存⽽采取的⼀种策略，简单来说，就是为了防止内存的⼆次访问。操作系统在访问内存时，每次读取⼀定的长度（这个长度就是操作系统的默认对齐系数，或者是默认对齐系数的整数倍）。如果没有内存对齐时，为了读取⼀个变量，会产⽣内存的⼆次访问。

编译器为什么会填充？

- 平台原因(移植原因)：不是所有的硬件平台都能访问任意地址上的任意数据的。
- 性能原因：数据结构(尤其是栈)应该尽可能地在自然边界上对齐。为了访问未对齐的内存，处理器需要作两次内存访问；而对齐的内存访问仅需要一次访问。
- 计算机网络编程中，要仔细设计数据结构，保证必要的对齐。

对齐系数

- 每个特定平台的编译器都有自己的默认**“对齐系数”** 。
- 通过预编译命令**#pragma pack(n)，n=1,2,4,8,16**来改变这一系数，其中的 ***n*** 就是指定的“对齐系数”。

结构体对齐规则：

- 结构体变量的首地址能够被其**最宽基本类型成员**的大小所**整除**；
- 结构体每个成员相对结构体首地址的偏移量(offset)都是成员大小的整数倍，如有需要编译器会在成员之间加上填充字节；
- 结构体的总大小为**结构体最宽基本类型成员大小的整数倍**，如有需要编译器会在最末一个成员之后加上填充字节。

> example

## Socket套接字与循环服务器

### 接口协议

1. TCP/IP协议存在于OS中，网络服务通过OS提供
2. TCP/IP要尽量避免让接口使用某一个厂商的OS中特有的特征（而其他厂商没有）
3. TCP/IP和应用程序之间的接口应该不精确指明：

   - 不规定接口的细节
   - 只建议需要的功能集
   - 允许系统设计者选择有关API的具体实现细节

### 不精确指明的协议接口

优点：提供了灵活性和容错能力

- 便于各种OS实现TCP/IP
- 接口可以是过程的，也可以是消息的

缺点：不同的OS中的接口细节不同

- 移植性差
- 程序员需要重新学习接口知识

接口协议举例：

- Berkeley UNIX中的套接字接口
- Microsoft Windows中的Windows Socket

### 接口协议的功能

![](https://feishu.cn/file/GYxpbaoK3odf2hx7JZac6z6hnoh)

### 系统调用

操作系统内核提供一系列具备预定功能的多内核函数，通过称为系统调用(***System Call***)的接口呈现给用户。

为安全考量，诸如I/O操作等**特权指令被限制在内核态模式方可执行**，系统调用使得应用程序**从操作系统获得服务**。

![](https://feishu.cn/file/P3JabwOlSogirHxy5UzcOrLjn8d)

### LINUX中提供的基本I/O功能

理解基本I/O如何扩展功能，六个基本的系统函数：

![](https://feishu.cn/file/Q2Qabh7UJoRE5xxZFIYcOHnFncd)

### 将Linux I/O用于TCP/IP

1. 扩展文件描述符，可用于网络通信
2. 扩展 read, write，可用于操作网络标识符
3. 额外功能的处理，通过增加新系统调用实现：

   - 指明本地和远端的端口，远程IP地址
   - 使用TCP还是UDP
   - 启动传输还是等待传入连接
   - 可以接受多少传入连接
   - 传输UDP数据

### Socket基本概念

协议操作接口，而非协议本身

- Socket是一个主机本地应用程序所创建的, 为操作系统所控制的接口， Client/Server模式的通信接口。
- 应用进程通过这个接口,使用传输层提供的服务, 跨网络发送(/接收)消息到(/从)其他应用进程。

![](https://feishu.cn/file/Kz4PbpHlqoTOhnxTeiTcrcm6nwe)

### Berkeley UNIX Sockets API

Berkeley 套接字

- ARPA要求伯克利分校将TCP/IP移植到UNIX中
- 需要创建一个接口，便于应用程序使用这个接口进行网络通信
- 尽可能使用现有的系统调用，称为BSD UNIX 套接字

  - **BSD，Berkeley Software Distribution**
- 成为事实上的标准

### POSIX标准

POSIX，可移植操作系统接口

> Portable Operating System Interface of UNIX，缩写为 POSIX

- POSIX标准定义了操作系统应该为应用程序提供的接口标准，是IEEE为要在各种UNIX操作系统上运行的软件而定义的一系列API标准的总称，其正式称呼为IEEE 1003，而国际标准名称为ISO/IEC 9945。
- POSIX标准意在期望获得源代码级别的软件可移植性。换句话说，为一个POSIX兼容的操作系统编写的程序，应该可以在任何其它的POSIX操作系统（即使是来自另一个厂商）上编译执行。
- POSIX 并不局限于 UNIX，当前Linux遵循POSIX Socket

### 主动套接字和被动套接字

创建方式相同，使用方式不同

- 被动：等待传入连接的套接字，如服务器套接字
- 主动：发起连接的套接字，如客户端套接字

指明端到端地址：创建时不指定，使用时指明

- **TCP/IP需要指明协议端口号和IP地址**
- **TCP/IP协议族：PF_INET**
- **TCP/IP地址族：AF_INET**
- **注意：具有相同的数字值**

> PF是protocol family，AF是address family，TCP/IP套接字设计者认为可能某个协议族有多种形式的地址，所以在API上把它们分开了，创建socket用PF，bind/connect用AF。但如今一个PF只有一个AF，从来没有过例外，所以可混用。

### 套接字类型

![](https://feishu.cn/file/NKSFbKXf2o8yZFxjbavc9qaSnHd)

### 地址结构

Socket 通用地址结构**sockaddr**

- Socket是传输层/网络层编程接口，由于传输层/网络层的各种实现不同，可能会有不同的编址方案。通用地址为了适应这种需求而定义。
- 通用地址有很大局限性，实际并不具有通用性，例如针对AF_INET6/AF_LOCAL类型的Socket地址，sockaddr结构实际上只能标识出这个地址的类型。

![](https://feishu.cn/file/FMJzbGX8ao0lWGxz4tmcPb9nnJN)

![](https://feishu.cn/file/KJGJb3r6ao7Do3x2zTrcPlt9nwd)

![](https://feishu.cn/file/LnypbiFv4o2XpVxuvaecsRlDnpe)

### 地址转换函数

### 简单TCP循环服务器Socket编程基本步骤

![](https://feishu.cn/file/GoVnbOdsIoYqyXxGpNmcpUJVnzf)

![](https://feishu.cn/file/BtwobPmCSoCzQxxCzwicizfRnMe)

### 简单UDP循环服务器Socket编程基本步骤

![](https://feishu.cn/file/GACybwE4Ro1RDWxlPBFc3zOKnag)

![](https://feishu.cn/file/Sey5bXCuNozqoTxiwuXczQfdnuh)

### Socket核心函数

## 多进程、多线程并发服务器设计

### 多进程并发服务器模型

**迭代服务器**的特点
- 多用户的情况下，连接建立后，若没有accept，连接存放在listen函数队列
- accept 从已完成队列的对头摘取新套接字
- 对客户端的服务是一个**串行**的过程
![](https://feishu.cn/file/XIJObrjz6ojFw6xWIrmcaw6inXb)
采用**多进程**的方式引入并行
目的是：使得每个客户端都能够得到一个进程的服务
- 进程与fork函数

![](https://feishu.cn/file/MI6tb0HhuoEJtGxjJlQcnYUZnab)

### TCP服务器端口分配模型

![](https://feishu.cn/file/SdjDbB0mwo7YvExCoB2c1KU7nZc)

### fork函数

![](https://feishu.cn/file/VtstbUgKNo7QHxxwmlucqzkPnGc)

fork函数返回一个整型的PID，父进程得到的是子进程的PID，子进程得到的是0。由此可判断当前进程是父进程还是子进程。

![](https://feishu.cn/file/JSqTbCJfOo4F9LxMb9ScjNzCn6d)

### 多进程-创建进程函数说明

在父进程中，已经打开的套接字描述符在父进程和子进程之间是共享使用的，因此fork后父子进程都要关闭自己不使用的套接字描述字，这样做有两方面的原因：避免出现不同步的情况和无法正常关闭套接字。

套接字描述符共享使用时close关闭套接字函数，采用的是套接字描述符引用计数的方式进行关闭，每一次close函数将计数减1，然后判断是否为0，如果为0才发送TCP的FIN关闭连接请求报文。

![](https://feishu.cn/file/EbRXb3llqomQYhxHlkhcow1Znpe)
![](https://feishu.cn/file/Z4EebgwomocrXqxLee3cFVStnsd)

![](https://feishu.cn/file/DWakbNxUFofDpfxeCldcgiHoncg)
从以上模板看出，产生新的子进程后，父进程要关闭连接套接字，而子进程要关闭监听套接字，主要原因是：
- 关闭不需要的套接字可节省系统资源，同时可避免父子进程共享这些套接字可能带来的不可预计的后果；
- 另一个更重要的原因，是为了正确地关闭连接。和文件描述符一样，每个套接字描述符都有一个“引用计数”。当fork函数返回后，listenfd和connfd的引用计数变为2，而系统只有在某描述符的“引用计数”为0时，才真正关闭该描述符。

### 多进程-终止进程函数说明

![](https://feishu.cn/file/KavlbWeFRoJ0Gtx7F9mcF83Nnpb)

> example
>
> 简单多进程服务器范例

### 多进程-获取子进程终止信息函数

![](https://feishu.cn/file/YDekbBPq9oU4EqxsLjac0isCndb)

![](https://feishu.cn/file/PANlbwEU2odb6qx0mHrcguUynmf)

![](https://feishu.cn/file/XSpmbSfBhojVlDxwl8hcseuPnBb)

### **信号**

**信号模拟了硬件中断**

- 在进程表的表项中有一个软中断信号域，该域中每一位，对应一个信号，当有信号发送给进程时，对应位置位。
- 一个对应位的信号处理是否被调用，需要首先判断该位的掩码是否被屏蔽
- 但是SIGKILL/SIGSTOP两个信号不能被屏蔽
- 当进程阻塞时，在响应信号后，按照中断返回的原则会返回到下一条指令执行
- 这就打断了阻塞，系统通常会返回**EINTR**

**收到信号的进程，处理方法可以分为三类：**

- 由信号处理函数来处理
- 忽略
- 采用系统默认的方式处理

### 多线程服务器\*

## I/O模型以及基于I/O复用的并发服务器设计

### Linux下常用的一些I/O函数

```MATLAB
read() / write()
readv() / writev()
recv() / send()
recvmsg() / sendmsg()
recvfrom() / sendto()
```

### 五种I/O 模式

1. 阻塞 I/O (Linux下的I/O操作默认是阻塞I/O，即open和socket创建的I/O都是阻塞I/O)
2. 非阻塞 I/O (可以通过fcntl或者open时使用O_NONBLOCK参数，将fd设置为非阻塞的I/O)
3. I/O 多路复用 (I/O多路复用，通常需要非阻塞I/O配合使用)—select，poll，epoll
4. 信号驱动 I/O (SIGIO)
5. 异步 I/O

![](https://feishu.cn/file/H5mVb8qziodkj6xlYPPc3KOInif)

#### **阻塞 I/O模式**

阻塞IO是最通用的IO类型，使用这种模型进行数据接收的时候，在数据没有到之前程序会一直等待。例如对于函数recvfrom()，内核会一直阻塞该请求直到有数据到来才返回。

![](https://feishu.cn/file/SU8fbuYwOo3bgZxYeGBcmGkWnyq)

#### **非阻塞 I/O模式**

当把套接字设置成非阻塞的IO，则对每次请求，内核都不会阻塞，会立即返回；当没有数据的时候，会返回一个错误。例如对recvfrom()函数，前几次都没有数据返回，直到最后内核才向用户层的空间复制数据。

![](https://feishu.cn/file/Rcd5bWIILoc2Kmx7BYQcUySwnse)

#### **I/O多路复用**

I/O多路复用的原理是为了避免CPU空转，使用一个代理（select/poll/epoll..）同时观察许多流的I/O事件，在空闲的时候，会把当前线程阻塞掉，当有一个或多个流有I/O事件时，就从阻塞态中醒来，于是我们的程序就会轮询一遍所有的流。例如select()函数按照一定的超时时间轮询，直到需要等待的套接字有数据到来，利用recvfrom()函数，将数据复制到应用层。

![](https://feishu.cn/file/BrJmbn5vHo1KiixKnDEcMSMynjc)

#### **信号驱动IO模型**

信号驱动的IO在进程开始的时候注册一个信号处理的回调函数，进程继续执行，当信号发生时，即有了IO的时间，这里即有数据到来，利用注册的回调函数将到来的数据用recvfrom()接收到。

```C
Signal(SIG.., (void *)func)
```

![](https://feishu.cn/file/B6EBbOjK2oHJzSx85Gocc1KnnDg)

#### **异步IO模型**

异步IO与前面的信号驱动IO相似，其区别在于信号驱动IO当数据到来的时候，使用信号通知注册的信号处理函数，而异步IO则在数据复制完成的时候才发送信号通知注册的信号处理函数。

![](https://feishu.cn/file/Z2OPbitxkoM0rQxOuSLcA52Hnyd)

![](https://feishu.cn/file/MbeZbLTngocg7bxMUr9c5Mh7nyd)

### **同步与异步IO**

POSIX定义这两个术语如下

- 同步I/O操作引起请求进程阻塞，知道I/O操作完成；
- 异步I/O操作不引起请求进程阻塞；

**IO的两个阶段都没有被阻塞，才能被称为异步IO**

- 因此，阻塞I/O模型、非阻塞I/O模型、 I/O复用模型和信号驱动模型都是同步I/O模型；最后一种才是异步IO

实际编程中，这几种IO模型经常根据需要混用

- 首先要避免被阻塞，但是阻塞都不好？
- 在事件的检查点要阻塞
- 避免采用信号机制，主要原因是信号是异步的，将使程序变得很难编写。

### **IO复用函数/系统调用**

- IO复用技术能够使能应用程序同时等待多个事件的发生
- IO复用技术的引入，使得网络编程的模式发生了巨大变化

常用的IO复用函数有

```C
select/poll/pselect
epoll (Linux)
kqueue (FreeBSD)
```

> **select 及 epoll 的内容，参见 “第四章IO复用技术部分扩展内容.pptx”**

## **客户端&服务器程序设计核心问题解析 \***
