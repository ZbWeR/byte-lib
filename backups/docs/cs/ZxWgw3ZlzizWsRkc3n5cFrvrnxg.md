---
title: 网络与信息系统安全综合设计实验
id: ZxWgw3ZlzizWsRkc3n5cFrvrnxg
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/ZxWgw3ZlzizWsRkc3n5cFrvrnxg"
objToken: D3tCdrwUvopsJaxDnWGc75MOnPO
objType: docx
source: catalog
---

> 🏆 [**更多复习文档在这里～**](https://g9tvo9xbp6.feishu.cn/wiki/AatBwiDa7ig7RJkzdlocLm1cnTh)

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**复习**文档
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运

🙍‍♂️合作者（排名不分先后）：

\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

![](https://feishu.cn/file/MxuubiIyHoqwOBx1iXncEoy3nVd)

![](https://feishu.cn/file/OwTVbeS4AoXA8uxustEciNf7n3f)

> 代码仅供参考 还请自行判断\~

## 〇 在线考试系统需求分析

数据、资源、管理、通信、共享、安全

### 原理

#### 网络信息系统

集成了计算机网络技术和信息系统技术的复杂系统

1. 计算机网络技术：通过计算机网络连接多个计算机系统，实现数据的存储、处理、传输和共享。
2. 信息系统技术：应用计算机技术、通信技术、多媒体技术、信息安全技术和行为科学等，用以实现信息传递、信息处理、信息共享，并在此基础上开展各种业务的系统，主要包括计算机网络、应用软件及网络安全等

**基本概念**

- 数据通信：网络信息系统的核心，在网络中的不同计算机或设备之间传输数据。
- 分布式处理：允许多个计算机共同完成任务，提高处理效率和可靠性。
- 资源共享：允许用户通过网络访问远程资源，如文件、打印机、数据库等。
- 信息安全：保护数据不受未授权访问和破坏，涉及到认证、授权、加密等安全机制。

**组成**

- 硬件
- 软件
- 网络协议
- 数据库
- 用户界面
- 应用程序
- 安全机制

#### 客户端/服务端（C/S）架构

一种分布式应用结构，将网络信息系统的功能分为两个主要部分

- 客户端 Client：用户直接与之交互的软件或设备。负责展示信息，接收输入，发送请求。
- 服务端 Server：托管应用程序、 数据库、文件和其他资源。负责接收请求，处理请求，返回结果。

**应用**

- 资源共享：多客户端共享服务器资源，无需安装
- 集中管理：维护和更新应用程序、数据、安全策略
- 可扩展性：增加服务器资源
- 负载均衡：部署多个服务器，分配客户端请求
- 安全性：Server 严格安全措施（防火墙、入侵检测）；Client 用户认证和授权
- 应用程序部署：安装型客户端、Web Apps
- 跨平台支持：运行在不同操作系统

**场景**

- 消费：AR/VR，车联网，远程医疗
- 生产：智能电网，工业互联网，基因工程

#### 在线考试系统需求分析

**原因**

基于C/S，涉及网络安全，要求机密性、完整性、访问控制、鉴别、审计、追踪、可用性、抗抵赖等，有效利用信息安全知识

**功能**

- 基本：用户登录、试题录入、在线答题、试题评分
- 引入安全机制

**结构**

- 试题信息
- 超级用户信息
- 用户记录

## 一 网络数据库

> 掌握网络编程及数据库操作的原理

### 原理

#### 网络通信

数据在网络中的传输方式，以及为了确保数据正确、高效传输而设计的一系列协议和标准。

**TCP/IP 协议栈**

- 链路层：物理媒介上发送和接收原始比特流，以太网
- 网络层：多个网络之间传输数据包，IP协议
- 传输层：端到端的数据传输服务，TCP/UDP
- 应用层：处理特定类型的网络应用程序，HTTP/FTP

**概念**

- 端口：应用层与某端口建立连接；传输层的数据收发位置
- 地址：网络ID+主机ID，表示主机在 Internet 的位置
- 网络字节顺序：起始位置 低位/高位字节，网络字节转换函数 ntohs/ntohl
- 连接：唯一标识两台主机的四元组 <srcip,srcport,dstip,dstport>

#### netlib v1.0

socket 编程，面向对象设计，无连接通信

- 自动地址绑定
- 数据接收
- 数据发送
- 应用层分片重组

**接口**

- `MSGHEAD`：消息头

  - `WORD m_type`：消息类型ID
  - `WORD m_subtype`：消息子类型ID
  - `DWORD m_datalen`：数据长度
  - 另有 MID m_id、SLICE m_slice，不用管理
- `Cmessage`：消息通信类，数据输入输出，分片数据处理，面向socket
- `Config`：配置类，应用数据收发，封装socket操作

  - `Bool Config::sendcmd(MSGHEAD *phead, char*psnddata, SOCKADDR *dst_addr)`：发送消息数据

    - `MSGHEAD *phead`：消息头数据
    - `Char *psnddata`：消息发送数据
    - `SOCKADDR *dst_addr`：目标主机ip地址
    - 注意：ip地址及端口号均应该为网络字节序
  - `bool Config::recvcmd(SOCKADDR *src_addr)`：接收消息数据

    - `SOCKADDR *src_addr`：发送主机ip地址

#### 数据库

存储、检索和管理数据的系统，以一种结构化的方式存储大量数据，并能够高效地查询和更新。

- **数据库 Database**：组织良好的数据集合，包含多个表（或称为关系），每个表由行（记录）和列（字段）组成。提供数据的持久存储、快速检索和数据完整性。
- **数据库管理系统 DBMS**：创建、管理和操作数据库的软件系统。提供了数据定义语言（DDL）、数据操作语言（DML）、事务控制语言（TCL）和数据控制语言（DCL）等工具，用于定义数据库结构、插入/查询/更新数据、 控制事务以及管理数据访问权限。负责数据的安全性、备份和恢复、并发控制等。
- **关系型数据库**：基于关系模型，数据以表格的形式存储。表之间可以通过共同的字段（外键）建立关系，实现数据的关联查询。
- **SQL语言**：专门用于管理和操作关系数据库的语言。声明式语言，用户只需指定要执行的任务（如查询、更新数据等），而不需要编写程序来实现这些任务的具体步骤。

  - 数据定义（DDL）：创建、修改和删除数据库和表结构。
  - 数据操作（DML）：插入、查询、更新和删除数据。
  - 数据控制（DCL）：管理用户对数据库的访问权限。
  - 事务控制（TCL）：管理事务，确保数据的一致性和完整性。
- **数据完整性**：确保数据的准确性和可靠性，主键、外键、唯一约束、检查约束等机制。
- **事务**：一组操作，要么全部成功，要么全部失败，确保数据的一致性，DBMS提供事务控制如提交（COMMIT）和回滚（ROLLBACK）操作。

**C/S结构中的数据库**

- 数据集中管理
- 数据共享
- 事务处理
- 数据安全性
- 数据备份与恢复
- 查询优化

#### Firebird 数据库

命令行工具 isql

缺省管理员及密码 `USER  'sysdba' PASSWORD 'masterkey'`

建立表 create table x (name, type, other)

建立生成器 create generator x; set generator x to 0;

建立触发器

#### IBPP 实现对 Firebird 操作

1. 数据库、用户名、密码 → IBPP::Database对象
2. Connect
3. 事务对象 IBPP::TransactionFactory → start 开始事务
4. 语句对象 IBPP::Statement
5. 创建SQL 语句字符串变量
6. 执行 SQL 语句

> 5 6 借由数据库 API 实现

1. tr.Commit 提交更改
2. tr.Rollback 取消更改

#### 数据库 API

`Bool CDATABASE::ExecSqlTransaction(CSQL &sql)`：以事务方式 执行提交的 sql 语句

`Bool AppendSQL((LPTSTR)(LPCTSTR)(strsql))`：向 CSQL 对象加入 SQL 语句

### 代码

1. 建立开发环境

   1. 加入 netlib 软件包、ibpp 文件

![](https://feishu.cn/file/PFEOb5mGwoGbVix1gCUcrM6bnNT)

1. 设计数据库

   1. 建立用户表

![](https://feishu.cn/file/Kx1fbkW2PoClTxxZP9fcM9kon9d)

1. Client 登录功能：提交用户名、密码

![](https://feishu.cn/file/XgmjbD9BGoL5WSxp1cycdt0Rn6g)

1. Experiment 检查登录：接收、比对数据库

![](https://feishu.cn/file/FD2nbiwvho3DttxVdN3cCgGrnCg)

## 二 加密机制

> 理解网络加、解密原理
>
> 掌握DH密钥交换技术

### 原理

#### 网络加密

- 通信模型

![基本模型](https://feishu.cn/file/KotdbRLGloYwPhxF4ZucsktKnag)

![不可信模型](https://feishu.cn/file/SqdEbbZb5o2k70xwxzWclOn2n5c)

- 加密、解密

  ![](https://feishu.cn/file/Y8XAbi2iYoqx0CxlBracCNU1n5e)

  - 加密 $E(P)=C$
  - 解密 $D(C)=P$
  - 先加密后解密 $D(E(P))=P$
- 加密算法

  - 对称加密算法：加解密密钥相同，速度快，DES、AES
  - 非对称加密算法：加解密密钥不同，速度慢，用于密钥分发，RSA、ECC
- 真实的网络加密

  - 混合加密系统：非对称加密 交换 对称密钥，进行数据传输（安全分发+传输效率高）
  - 加密协议：握手、协商加密参数，SSL/TLS（安全套接字层/传输层安全）
  - 密钥交换：建立安全通信前的密钥交换，Diffie-Hellman

#### Diffie-Hellman 算法

在不安全的通信渠道上允许两个通信方创建一个共享的秘密密钥

- 原理

  - 质数$P$，本原元$a$公开
  - 选一小于$P$的整数$k$作为私钥
  - 计算并交换 $b_{1}=a^{k_{1}}\mod P\\b_{2}=a^{k_{2}}\mod P$ $,0<b<p$
  - 会话密钥 $k=(a^{k_{1}})^{k_{2}}\mod P,0<k<P$
- 安全性

  - 依赖于离散对数安全，无法从公共值快速计算会话密钥
  - 缺点：中间人攻击
- 图解

![](https://feishu.cn/file/BJWhbLRsJofqzsxEohmcYgOvnJc)

#### DES 算法

分块、对称，64位明文 --64位key--> 64位密文（分为$L_0,R_0$各32位）

- 函数

  - `extern int DES_Encrypt(char *plainText, int datalen,char *keyStr,char *cipherText)`
  - `extern int DES_Decrypt(char *cipherText, int &cipherlen,char *keyStr,char **plainText)`

    - 注意此处的二级指针（在函数内分配内存并返回地址）
    - 此处按地址传递 `cipherlen` ：在函数内处理填充（padding），改为实际长度

### 代码

1. DH 中间密钥生成、传递、会话密钥生成

- Client

![](https://feishu.cn/file/TIn7bJjazonTRsxbqhhcaXRqn4f)

![](https://feishu.cn/file/OvmBbPiprouhhXxR5FkcKCthnLg)

- Experiment

![](https://feishu.cn/file/UsJzbnvQAokHLfxbaStckTgNnNh)

1. DES 加密、解密

- Client

![](https://feishu.cn/file/P2Vqb7lN4oRJSHx8MYCcnnQinub)

![](https://feishu.cn/file/ElU2bueVBoosTvx9D6mcxWOfnSh)

- Experiment

![](https://feishu.cn/file/D3z6b1Fjfobt3MxraeCcmPibnvb)

![](https://feishu.cn/file/OMbRb7DEcommZVxuFcMcqXQ0n6c)

## 三 认证技术

> 理解身份认证原理
>
> 掌握口令认证方法

### 原理

#### 身份认证

确认用户或系统的身份，确保只有授权的用户能够访问系统资源。

防止未授权的访问和潜在的安全威胁。

流程：访问资源 → 身份验证 → 提供信息 → 验证匹配→ 成功/失败

#### 口令认证

依赖于用户预先设置的、只有用户和系统知道的一串字符（即口令或密码）来确认用户的身份。

**安全性要求**：复杂性（大小写字母、数字、特殊字符）、最小长度（至少8）、定期更换

**存储传输**：加密/散列、安全通信协议

**弱点**：用户遗忘，重复口令，钓鱼、键盘记录器、社会工程学等

**攻击**：窃听、重放、字典、穷举、窥探、社会工程学、键盘记录器

**存储**：单向函数、加盐

### 代码

1. 校验码比较

![](https://feishu.cn/file/FnkYbYv7ao9THGxZ8NCcHMQYnke)

1. 口令存储

![](https://feishu.cn/file/Trd2bxfTeoC3jyxNHfzcjXHanZf)

- `sha1_write`：前两参数均为**指针类型**（传入地址 / 强制转换）

1. 口令查找

![](https://feishu.cn/file/KnNqbOO89omJpsxx4tMcOkGwnSf)

1. 口令验证

![](https://feishu.cn/file/IjVvbfwtaoIU24xzhfBc6M8LnLe)

第一个 `sha1_write` 也可换为

`strpasswd = std::string(chpasswd);`

`sha1_write(&ctx, (unsigned char *)(LPCTSTR)strpasswd.c_str(), strpasswd.size() + 1);`

## 四 访问控制技术

> 理解访问控制原理
>
> 掌握基于角色访问控制方法

### 原理

#### 访问控制

确保只有经过授权的个体或系统能够访问网络资源和信息

针对越权使用资源的防御，在身份认证的基础上，依据授权对提出的资源访问请求加以控制

- **客体**：需要保护的资源
- **主体**：主动的实体
- **授权**：可对该资源执行的动作
- **认证**：确认身份

ISO10181-3 访问控制模型

![](https://feishu.cn/file/MbtAbW5WEo94yvxUoiFckb0bnPe)

- AEF：表述系统安全访问控制策略的规则集

  - 发送消息（进行访问决策所使用的访问控制信息 ACI）
- ADF：进行访问判决，返回结果

  - 使用消息 / 其他的访问控制上下文信息（如访问的时间地点）进行访问判决
  - 返回结果：允许访问 / 错误消息

一般实现

| 实现机制 | 实现方法 |
|-|-|
| **基于访问控制属性** | **访问控制表 / 矩阵** |
| **基于角色、资源分级（安全标签）** | **多级访问控制** |

**访问控制矩阵**：行对应于用户，列对应于目标，元素规定被准予的访问许可、实施行为

![](https://feishu.cn/file/XRoEblblTo8dodxC8SXc4YZhnUd)

**访问控制表 ACL**：每个客体附加一个可以访问的主体的明细表（基于规则，网络层面）

![](https://feishu.cn/file/WuyabpqKVo4j13x93xYceJXjnaf)

**访问能力表 CL**：每个主体都附加一个该主体可访问的客体的明细表（基于凭证，OS层面）

![](https://feishu.cn/file/ZbjSb8araobqzqxGOrFciOXRn0b)

**访问控制策略**

一组定义和实施的规则和实践，管理和限制用户或系统对网络资源的访问

- **自主访问控制 DAC**：有访问许可的主体能够直接或间接地向其它主体转让访问权。

  - 通过访问控制列表 ACL 实现。
  - **特点**：根据主体身份+访问权限决策；能够将访问权的子集授予其他主体；灵活性高
  - **访问类型**：访问模式（主体对客体的访问操作，读写运行）；访问许可（改变、转让能力，等级型、拥有型、自主型）
  - 基于身份的访问控制 IBAC
- **强制访问控制 MAC**：

  - 通过安全标签实现（单向信息流通）
  - **特点**：对访问进行检查，限制主体行为，根据主客体的级别决定访问模式
  - **访问控制关系**：

    - 上读/下写（确保完整性）：信息从高安全级流向低安全级（不被污染）
    - 下读/上写（确保机密性）：信息从低安全级流向高安全级（不泄密）
  - 基于规则的访问控制 RBAC

| 自主访问 | 强制访问 |
|-|-|
| 配置粒度小、工作量大 | 配置粒度大、灵活度低、遵循统一策略 |
| 权限分配自主决定 | 管理员分配权限，系统强制执行 |

- **基于角色访问控制 RBAC**

#### 基于角色访问控制 RBAC

将权限与角色关联，简化权限管理并提高灵活性

- 角色：一组权限的集合，代表了某种职责或任务
- 角色与用户：用户被分配一个或多个角色，访问权限由其拥有的角色决定。

- 基于组的策略：一组用户对于一个目标具有同样的访问许可（访问矩阵多行压缩一行）

  - 定义组成员 → 授权用户组 → 改变成员
- **步骤**：角色识别 → 权限分配 → 角色分配 → 权限审核
- **优势**：管理简便、灵活、安全性
- **局限性**：角色爆炸、角色宽泛

### 代码

1. 角色管理数据库

![](https://feishu.cn/file/TKpMboeDqoiJ3ZxJXMtcj7NbnTf)

1. 添加用户（配置角色）

![](https://feishu.cn/file/TOvWb0Xh7oi2PbxkaGecQmRlnef)

1. 获得权限

![](https://feishu.cn/file/Cm4cbpOado4yiNxb944cWNpon7d)

![](https://feishu.cn/file/RvFdb2T2jol9EFxmXbFc04hjnpf)

1. 根据权限设置

![](https://feishu.cn/file/NTIcbxwOsorUjfxUxyrczHl9nzd)

## 五 数字签名技术

> 理解数字签名原理
>
> 掌握数字签名软件实现方法

### 原理

#### 数字签名

数据完整性：对抗对消息未授权的修改，可验证消息源且传输中未篡改

- **准确性、完整性、一致性、不可篡改性**
- 手段：哈希、数字签名、数据备份、事务管理、访问控制、数据校验
- **篡改检测码 MDC**：增加一个可验证的冗余（校验值），附在消息后

![](https://feishu.cn/file/FB1WbmTCJoSPiGxKUKfc1wNontd)

**数字签名**：基于非对称技术的 MDC

$SK_{A}$私钥，$K_{A}$公钥，$Sign_{A}(m)$数字签名（附加在文件上的用私有密钥生成的位串）

- 私钥加密，公钥解密：认为${M}_{sk}$只能由私钥拥有者生成，可被任何人用公钥验证——不可否认性
- 鉴别：使用公开密钥验证，从而确定数据完整性、发送者身份
- **特征**：可信、不可伪造、不可重用、不可篡改、不可抵赖
- 实际实现：公钥算法效率低，通常只对文件 Hash 值签名

应用场景：电子邮件、软件方法、网络协议、电子文档

区块链：交易验证、不可抵赖、安全性、多重签名、智能合约

### 代码

1. 签名生成

![](https://feishu.cn/file/VOyMbcBwwoEFtoxF6RjcSbqQnGm)

注意签名的消息类型为 `char*`

1. 签名验证

![](https://feishu.cn/file/QetKbCjWXoUp76xebwOcPMFqnFc)

1. 设计小程序

![](https://feishu.cn/file/VavObGsqgokqhpxnOfsck9BTnJG)

## 六 安全审计技术

> 理解安全审计原理
>
> 掌握安全审计数据库实现方法

### 原理

#### 安全审计

系统性的监控和评估过程，旨在确保系统和网络的安全性、合规性以及性能

对系统活动的记录和分析，还包括对安全策略、控制措施和操作流程的评估。

1. 明确审计目标和范围
2. 制定审计策略和计划

步骤：数据收集 数据分析 风险评估 报告建议 措施改进 持续监控

#### 网络安全审计

对网络中的各种设备和系统进行集中的、可视的综合审计，及时发现安全隐患，提高安全系统成效。

**日志**

记录了网络和系统活动的重要信息，用于检测安全事件、调查安全漏洞和遵守合规要求。

**问题**：完整性、安全性、有效性、可读性、标准化、留存时间、隐私、实时性、备份容灾、整合关联、合规性

**网络安全审计系统**

- **问题**：日志格式兼容，日志数据管理，日志数据集中分析（关联），分析报告及统计报表生成（自动化）
- **功能**：日志管理，日志查询与呈现，集中管理

### 代码

1. 数据库

![](https://feishu.cn/file/CoZyb1nOco85wrxgBQyckUbwn9f)

1. 发送日志

![](https://feishu.cn/file/CWlGbxrcgo1gfCx7byOcFNhfnyg)

1. 存储日志

![](https://feishu.cn/file/PRANbFe84oWwEOxLWVccacsYnNg)

![](https://feishu.cn/file/IJGAbD2dZoiAHXxiIzVc4vntnzb)

1. （Bonus）条件查询/删除

![](https://feishu.cn/file/CQ31beITIoCJvYxeBcFcMdWFn1g)

## 七 指纹仪

### 原理

#### 生物识别

- 生物特征：手形、指纹、脸形、虹膜、 视网膜、脉搏、耳廓等；行为特征有签字、声音、按键力度 等。
- 生物识别技术：利用人体生物特征进行身份认证的一种技术，通过计算机+（光学、声学、生物传感器、生物统计学），利用人体固有的生理特性和行为特征来进行个人 身份的鉴定

  - **优点**：安全性、效率、改善体验、合规要求
  - **挑战**：隐私、准确、多因素
- 生物识别系统：对生物特征进行取样，提取其唯一的特征并且转化成数字代码，并进一步将这些代码组合而成的特征模板。

  - 指纹识别系统：指纹扫描仪+数据库，捕捉指纹图像，并与数据库中的模板进行比对，以验证用户的身份。

#### 指纹仪

通过分析个体手指上的独特纹理图案来识别个人身份，具有高度的安全性和便利性。

**应用场景**

- 身份验证
- 访问控制
- 交易确认
- 用户便利（快速登陆）
- 数据保护

### 代码

1. 安装指纹仪驱动
2. 测试函数

![](https://feishu.cn/file/W079byhNfo0iFlx5JK5chKijn1b)

1. 数据库

![](https://feishu.cn/file/L5PqbfoYToFdVWxGlmtcjJSwnBf)

1. 添加用户、录入指纹

![](https://feishu.cn/file/IUK2bGqEKovIC0xJy8JcylZanqh)

1. 指纹登陆

![](https://feishu.cn/file/YkTPbHT2Koj4DqxCnqNcnWKTnze)

![](https://feishu.cn/file/JfyGbLrZzoLz7Sx4R74cV868nXf)

1. （Bonus）管理员指纹控制

![](https://feishu.cn/file/QB7jbDpwQozufvxzEIgcyl1Ln3d)

![](https://feishu.cn/file/RDhybt4UVocxgAxV7wUcAGMznTd)

# 可能有用的文件
