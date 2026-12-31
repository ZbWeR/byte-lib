---
title: 数据库丨2025
id: ORP1wIKn1iheWfkBHXscwdVunQd
college: software
collegeName: 软件学院
wikiUrl: "https://my.feishu.cn/wiki/ORP1wIKn1iheWfkBHXscwdVunQd"
objToken: LqeZdLLO5oQFk2x0j7scn8BfnVM
objType: docx
source: catalog
---

> ex部分为新版教材新增内容，old为25年新版课件未提到的内容

# 😀1.1 数据库及其系统概念

数据库是一种依照特定数据模型组织、存储和管理数据的文件集合。这些文件一般存放在外部存储器中，以便长久保存数据，并可快速访问。

> 数据库与普通数据文件的主要区别：
>
> • 数据库可以支持不同应用对数据共享访问，普通数据文件难以支持。
>
> • 数据库可实现复杂的数据管理，普通数据文件难以实现。
>
> • 数据库可独立应用程序，普通数据文件与应用程序紧耦合。
>
> • 数据库的操作访问与控制管理由数据库管理系统软件实现；普通数据文件的操作访问与控制管理，都必须由应用程序实现。

## 数据模型

数据模型是指描述事物对象的数据结构组成、数据语义联系、数据约束的抽象结构及其说明。

![](https://feishu.cn/file/Fy5Xb6ouloi7Rpx1CVCcVyqrnCa)

- 数据结构: 用于描述事物对象的静态特征，包括事物对象的数据组成、数据类型、数据性质等。
- 数据操作：用于描述事物对象的动态特征，包括数据的插入、修改、删除和查询等访问操作。
- 数据约束：用于描述数据结构中数据之间的语义联系、数据之间的制约和依存关系，以及数据动态变化的规则等。

数据库使用的数据模型有层次数据模型、网状数据模型、关系数据模型，以及其他数据模型如对象数据模型、键值对数据模型、列式数据模型、文档数据模型、图形数据模型等。

### 层次数据模型

采用树来组织、存储和管理数据。

![](https://feishu.cn/file/N6JJbRGF2oumN0xkqHscgHrTnsg)

### 网状数据模型

采用网状图结构组织、存储和管理数据。

![](https://feishu.cn/file/ThJjbpSUdobn6kxsl3mccyeLnOc)

### 关系数据模型

采用二维表结构组织、存储和管理数据，并以关联列实现表之间的联系。

关系数据模型优点：

• 数据结构简单、操作灵活

• 支持关系与集合运算操作

• 支持广泛使用的SQL数据库操作语言标准

• 拥有众多的软件厂商产品与用户

关系数据模型局限：

• 只用于结构化数据的组织与存储管理

• 支持的数据类型较简单

• 难以支持互联网广泛应用的非结构化数据和复杂数据管理

## 数据库系统

数据库系统（Database Systems）是一类基于数据库进行数据管理与信息服务的软件系统。

![](https://feishu.cn/file/Inc6bSzaioVZDTxVYSDcf7VqnCq)

数据库系统由用户、数据库应用程序、数据库管理系统和数据库四个部分组成。

- 数据库用户（Users）是指数据库系统的使用人员
- 数据库应用程序是一种在DBMS支持下对数据库中数据进行访问处理的应用程序。

  - 数据库应用程序基本功能:• 通过窗口输入框采集用户输入数据• 通过接口连接访问数据库 • 执行用户数据查询• 通过表单列表输出结果数据• 。。。
- 数据库管理系统数据库管理系统（Database Manage System，DBMS ）——是一种专门用来创建数据库、管理数据库、维护数据库，并提供外部对数据库进行访问的系统软件。数据库管理系统一般具有如下基本功能:• 创建数据库、数据库表以及其它对象• 读写、修改、删除数据库表中数据• 维护数据库结构• 执行数据访问规则• 提供数据库并发访问控制和安全控制• 执行数据库备份和恢复• 。。。

  ![](https://feishu.cn/file/TSmMbOHiZo2eSyxdfxHcRFLkn3c)
- 数据库数据库(Database)是一种依照特定数据模型组织、存储和管理数据的文件集合。

  ![](https://feishu.cn/file/BRCmb2Y9VoVaWxxIjQYc0j1Snlf)

## 关系数据库中数据内容

在关系数据库中，除了存储和管理应用的用户数据外，还需要存储与管理数据库本身的元数据、索引数据、运行数据等系统数据。

![](https://feishu.cn/file/Ib9dbmkkEo2qN1x2APXccJXmnTh)

## 关系数据库的对象组织

• 用户表：存储用户的应用数据

• 系统表：存储数据库系统自身数据

• 视图：通过虚拟表实现数据查询处理

• 索引：通过目录数据结构支持快速的数据查询

• 约束：对关系表及其数据施加规则

• 存储过程：在数据库内部实现特定功能程序的数据处理

• 触发器：在数据库内部实现数据操作事件触发自动执行的过程程序

![](https://feishu.cn/file/S6sObXlq5okLhLxYwt2cwAETnWc)

# 😁1.3 数据库应用系统

## 数据库应用系统类型

- 业务处理系统
- 管理信息系统
- 决策支持系统

## 数据库系统应用结构

### 单机用户结构

![](https://feishu.cn/file/RZzQbp2POoXvHVxk9IMcpWJDnnd)

**特点**：在单机用户结构系统中，整个数据库应用系统都装在一台计算机上，由一个用户进行访问操作，数据不能共享，数据冗余度大。

### 集中式结构

![](https://feishu.cn/file/RSm7bYWkBoc51Gx3b0icNlbEnLh)

**特点：**数据库系统的应用程序、DBMS、数据，都部署在同一服务器上运行，多个用户使用自己的计算机终端网络连接服务器，并可实现共享访问数据库。

**优缺点**：结构简单，易于维护，但是当终端用户增加到一定数量后，服务器及网络将成为数据存取访问的瓶颈，使系统的性能大大地降低。

### 客户/服务器结构

![](https://feishu.cn/file/URkEbhOofoQ3WgxhD2ZcfvBxnge)

**特点：**数据库应用系统的数据集中在数据库服务器管理、应用分布客户机处理。客户端应用程序通过网络并发访问数据库服务器中的数据库。

**优缺点：**在客户/服务器结构系统中，客户机程序与数据库服务器分工进行数据处理，提高了系统的负载分担能力，但仍会因大量客户端并发访问数据库服务器，导致系统性能瓶颈。

### 分布式结构

![](https://feishu.cn/file/FWODb3MUloal4RxtRpFcivx9npe)

**特点：**分布式结构的数据库系统既实现数据分布，又实现处理分布。分布式数据库系统的各服务器结点数据库在逻辑上是一个整体，但物理分布在计算机网络的不同服务器结点上运行。每个数据库服务器可通过网络既支持多个本地客户机访问，也支持远程客户机访问。网络中的每一个数据库服务器都可以独立地存取与处理数据，并执行全局应用。

**优缺点：**分布式结构数据库系统适合跨地区的大型机构及企业等组织对数据库应用的需求，其处理性能强，但数据库的分布处理与维护有一定的开销与技术难度。

## 数据库应用系统生命周期

- 需求分析系统分析人员与用户交流，利用软件工程方法获取系统数据需求信息，并采用需求模型定义系统数据组成，及其数据字典。
- 系统设计系统设计人员根据系统功能和性能需求，对系统数据库进行设计，包括系统概念数据模型、系统逻辑数据模型和系统物理数据模型设计。
- 系统实现按照系统设计方案进行数据库创建与应用编程实现，主要包括DBMS安装部署、数据库创建、数据对象创建、应用编程实现等方面的工作。
- 系统测试系统测试人员将测试数据上载到数据库中，对数据库对象进行测试操作访问，实现数据库功能和性能测试。
- 系统运行与维护系统运维人员在信息系统投入运行过程中，对数据库系统进行定期维护和优化，以保证数据库系统正常地、高效地运行。

# 😆1.4 典型数据库管理系统

![](https://feishu.cn/file/CFqVbysSaol5gsxPEtpcXDnEn1g)

![](https://feishu.cn/file/Ub6zbCQYnob45Hx5KmucLQewn7d)

## 桌面DBMS系统和企业级DBMS系统应用比较

![](https://feishu.cn/file/CkF5b6f2LodYgixgusJcMmd4nxh)

![](https://feishu.cn/file/VVYabHkNGoWdhSxwvtYcfUwgnwc)

# 🎇2.1 关系及其相关概念

## 关系、实体的概念

**实体（entity）：**是指包含有数据特征的事物对象在概念模型世界中的抽象名称。

在关系模型中，使用“关系”来存储“实体”中的数据。

**关系（relation）：**是指具有关系特征、用于存放实体数据的二维表。关系也常被称为关系表。

## 关系特征

![](https://feishu.cn/file/EE4hb30dFojzxBxTNOSc1rxOnFf)

• 表中每行存储实体的一个实例数据

• 表中每列包含实体的一项属性数据

• 表中单元格只能存储单个值

• 不允许有重复的行

• 不允许有重复的列

• 列顺序可任意

• 行顺序可任意

## 关系的数学定义

![](https://feishu.cn/file/An3xboUx3o5DHUxkcXEcyXgLnSd)

## 关系的键✋

在关系中，可以用来**唯一标识元组**的属性列，称为键（Key），其它属性列都为非键列。

- 复合键（Compound Key）：是指关系中用来唯一标识元组的**多列**作为键。

  ![](https://feishu.cn/file/KfXnbPRjpoBAr4xM34ec448Lnhb)
- 候选键（Candidate Key）：关系中可能有多个列均适合作为键，将其中每个都称为候选键。

  ![](https://feishu.cn/file/SePkbBg90olgKHxixcBcl4wUnNf)
- **主键**（Primary key）是关系表中最有代表性的一个候选键，每个关系表中只能定义一个主键。主键的作用• 唯一标识关系表的每行（元组）• 与关联表的外键建立联系，实现关系表之间连接• 数据库文件使用主键值来组织关系表的数据存储• 数据库使用主键索引快速检索数据

  ![](https://feishu.cn/file/PocybOpaYo3zQWxSBXWcL5ijnKe)

![](https://feishu.cn/file/ZanIbMrtJo1eJsxs9QucRQZvn9g)

## 关系模式语句表示

![](https://feishu.cn/file/PIzSbKfMCoSfJdxaw5AcNE8bnth)

# 🎆2.2 关系模型原理

## 关系模型及其组成

关系模型（Relation Model）——是一种基于二维表结构存储数据实体及实体间联系的数据模型。

- 数据结构

  ![](https://feishu.cn/file/RQjHbzIFyoQYABxugb3cvSSnnKe)
- 数据操作集合运算操作包括选择（select）、投影（project）、连接（join）、交（intersection）、并（union）、差（difference）等。专门针对元组的关系操作包括数据行插入（Insert）、 修改（Update）、删除（Delete）操作。

  ![](https://feishu.cn/file/BKdvbXq0zopVlFxa4cfcKdCZnLe)
- 数据关系约束在关系模型中，数据关系约束是指关系表中实体数据完整性、关联表之间数据一致性等要求，一般由业务需求来确定。在关系模型中，可定义关系表的数据约束如下：• 属性列取值类型• 属性列取值范围• 属性列取值是否唯一• 属性列是否允许空值• 关联表的参照完整性约束

## 关系模型数据操作✋

关系模型数据操作采用基于关系代数的数据操作，包括传统的集合运算操作和专门的关系运算操作。

### 关系“并运算∪”操作

![](https://feishu.cn/file/IPdfb3fkBoNk4SxZOk9c5ruAnth)

### 关系“差运算-”操作

![](https://feishu.cn/file/IL9tbjTd9oHUn1xjNZictcL3n41)

### 关系“交运算∩”操作

![](https://feishu.cn/file/MkBtbLq8Boz0pQxaMu3caseCnDg)

### 关系“笛卡尔积x”操作

![](https://feishu.cn/file/VcrgbUb9YopVnSxzrLlckJxqnEd)

## 关系运算✋

> 表示记号
>
> - $\mathrm{R}, \mathrm{t} \in \mathrm{R}, \mathrm{t}\left[\mathrm{A}_{\mathrm{i}}\right]$设关系模式为$R\left(A_{1}, A_{2}, \cdots, A_{n}\right)$它的一个关系设为$R$。$t \in R$表示$t$是$R$的一个元组，$t\left[A_{i}\right]$则表示元组$t$中相应于属性$A_{j}$的一个分量
> - $A, t[A], \bar{A}$若$\mathrm{A}=\left\{A_{i 1}, A_{i 2}, \cdots, A_{i k}\right\}$, 其中$A_{i 1}, A_{i}   \cdots, A_{i k}$是$A_{1}, A_{2}, \cdots, A_{n}$中的一部分,则$A$称为属性列或域列。$t[\mathrm{~A}]=\left(t\left[A_{i 1}\right], t[A_{i 2}], \cdots, t\left[A_{i k}\right]\right)$表示元组$t$在属性列$A$上诸分量的集合。$\overline{\mathrm{A}}$则表示$\left\{A_{1}, A_{2}, \cdots, A_{n}\right\}$中去掉$\left\{A_{i 1}, A_{i 2}, \cdots, A_{i k}\right\}$ 后剩余的属性组。
> - $\stackrel\frown{t_{t}t_{s}}$$R$为$n$目关系，$S$为$m$目关系，$\stackrel\frown{t_{t}t_{s}}$为元组的连接。它是一个$n+m$列的元组, 前$n$个分量为$R$中的一个$n$元组, 后$m$个分量为$S$中的一个$m$元组。
> - 像集$Z_x$给定一个关系$R(X, Z), X$和$Z$为属性组。当$t[X]=X$时, $x$在$R$中的象集（Images Set）为:$Z_{\mathrm{x}}=\{t[Z] \mid t \in R, \quad t[X]=x\}$它表示$R$中属性组$X$上值为$x$的诸元组在$Z$上分量的集合。

### 选择

选择又称为限制（Restriction）

- 选择运算符的含义：在关系$R$中选择满足给定条件的诸元组$\sigma_{\mathrm{F}}(R)=\{t \mid t \in R \wedge F(t)=\text { '真' }\}$F: 选择条件, 是一个逻辑表达式
- 选择运算是从行的角度进行的运算

  ![](https://feishu.cn/file/ObuLbejOLoklw0xYEJBcWLaWnGM)

  ![](https://feishu.cn/file/M6Rcbd1m8orLSQxp3aAcwJSGnHg)

### 投影

- 投影运算符的含义：从$R$中选择出若干属性列组成新的关系$\Pi_{A}(R)=\{t[A] \mid t \in R\}$A：R中的属性列
- 投影操作主要是从列的角度进行运算但投影之后不仅取消了原关系中的某些列，而且还可能取消某些元组（避免重复行）

  ![](https://feishu.cn/file/S07sbDaGpoKhCUxqZ7FcyuzFnEd)

  ![](https://feishu.cn/file/F34tbEzQfosfHlxxb6RcmfJwnsd)

### 连接（join）

![](https://feishu.cn/file/Uo8Ub3VjgoKU51xkKxdcLRmhnfg)

![](https://feishu.cn/file/RnfYb3PJYom4bhxvTyGcn6IanGd)

![](https://feishu.cn/file/ZlphbGVjioe3r4xMRticxcY1nVd)

![](https://feishu.cn/file/MaJrb0u1iobz9AxQuStc8EoGn4d)

![](https://feishu.cn/file/SE6HbfMkEozbFOxI8GzcMoBanUc)

![](https://feishu.cn/file/KL7pbcQG1ocGUUx9vFlcCLOInEb)

### 象集(old)

给定一个关系$R(X, Z)$，$X$和$Z$为属性组。当$t[X]=x$时，$x$在$R$中的象集 (Images Set) 为:

$$Z_{\mathrm{x}}=\{t[Z] \mid t \in R, t[X]=x\}$$

它表示$R$中属性组$X$上值为$x$的诸元组在$Z$上分量的集合。

![](https://feishu.cn/file/Lo7TbpOGJoeEN8xEI5dc4TxynAf)

### 除（division）(old)

给定关系$R(X, Y)$和$\boldsymbol{S}(Y, Z)$，其中$\boldsymbol{X}， \boldsymbol{Y} ， \boldsymbol{Z}$为属性组。$R$中的$Y$与$S$中的$Y$可以有不同的属性名，但必须出自相同的域集。$\boldsymbol{R}$与$\boldsymbol{S}$的除运算得到一个新的关系$P(X) ， \boldsymbol{P}$是$R$中满足下列条件的元组在$X$属性列上的投影 : 元组在$X$上分量值$x$的象集$Y_{x}$包含$S$在$Y$上投影的集合。

$$R \div S=\left\{t_{\mathrm{r}}[X] \mid t_{\mathrm{r}} \in R \wedge \Pi_{\mathrm{r}}(S) \subseteq Y_{x}\right\}$$

 $Y_{x}$：$x$在$R$中的象集,  $x=t_{\mathrm{r}}[X]$

除操作是同时从行和列角度进行运算

> 个人理解：
>
> $R$中的$Y$与$S$中的$Y$可以有不同的属性名，但必须出自相同的域集：Y的定义域相同
>
> - 找出R和S相同的属性列，然后找出均有的值（对R，S相同的属性列做投影）
> - 找出**被除关系R**与S中不相同的属性列X，然后在X上做取消重复值的投影
> - 求R中X对应的象集Y，Z
> - 最终结果是包含S中Y，Z所有值的X对应的象集
>
> 找出R中X的所有像集，包含所有S中相关属性投影的像集对应的X即为答案

![](https://feishu.cn/file/EmG2bcNvpovoPNxV6g7cAuShnDe)

## 关系模型完整性

关系模型完整性是指在关系数据模型中对关系实施的完整性约束。

完整性约束作用：

• 消除关系表的元组重复存储

• 保持关联表的数据一致性

• 实现业务数据规则

关系模型完整性约束组成：

• 实体完整性约束

• 参照完整性约束

• 用户自定义完整性约束

### 实体完整性

实体完整性是指在关系表中实施的主键取值约束，以保证关系表中的每个元组可以被唯一标识。

实体完整性约束规则：

- 每个关系表中的主键属性列都不允许为空值（NULL），否则就不可能标识实体。
- 现实世界中的实体是靠主键来标识，主键取值应该唯一，并区分关系表中的每个元组。

### 参照完整性

参照完整性是指关系表之间需要遵守的数据约束，以保证关系之间关联列的数据一致性。

参照完整性约束规则：若关系R中的外键F与关系S中的主键K相关联，则R中外键F值必须与S中主键K值一致。

外键（Foreign key）：在关联的两个关系中，它们具有一个或多个相同属性。若关联列在第一个关系中作为主键，则在第二个关系中作为外键。

**参照完整性是指外键取值必须与现有主键值对应**。

### 用户自定义完整性

用户自定义完整性是指用户根据具体业务对数据处理规则要求所定义的数据约束。

> 各个完整性
>
> [彻底聊聊关系数据库中的完整性约束:实体完整性、参照完整性和用户定义的完整性_实体完整性,参照完整性,用户定义完整性-CSDN博客](https://blog.csdn.net/qq_36061501/article/details/122187825)
>
> - 实体完整性：是用来唯一标识实体的要求（即现实世界中唯一存在的一个事物、人或个体）。不能为空，需要唯一确认，表示的是这一条记录的实体的完整唯一，通常用主键描述，不能为空且不重复。
> - 参照完整性：它表示的是两个关系之间的联系，是表与表之间的引用。对应的就是外键，[外键约束](https://so.csdn.net/so/search?q=%E5%A4%96%E9%94%AE%E7%BA%A6%E6%9D%9F&spm=1001.2101.3001.7020)实现参照完整性。
>
> **外码（外键）要么取空值，要么取引用的表的主码（主键）值，或码的值。**
>
> - 用户定义的完整性：这是针对某个具体的业务、特定的实际需求而定义的，关系中的属性需要满足的条件或取值范围等。即数据库管理系统提供并实现由用户自己定义的某个完整性。

![](https://feishu.cn/file/YIfRbbx8VoNKV4x7ALHcgJrAnye)

> 这个自己看吧（）

# ✨3.1 SQL语言概述

SQL（ Structured Query Language,结构化查询语言 ）是一种对关系数据库进行访问的数据操作语言。

语言特点：

- 一体化
- 使用方式灵活
- 非过程化
- 语言语句简单

## SQL对关系数据库的操作原理

![](https://feishu.cn/file/OYz1bxoq5oof6Dx6TEBcC6JJnsc)

SQL主要操作功能：

• 数据库对象创建、修改、删除

• 数据库表的数据插入、修改、删除、查询、统计

• 存储过程、触发器、函数等程序执行

• 数据库权限、角色、用户等管理

## SQL语言语句类型

### 数据定义语言

数据定义语言（Data Definition Language，DDL）是SQL语言中用于创建、修改或删除数据库对象的语句。

```SQL
CREATE DATABASE - 创建新数据库
DROP DATABASE – 删除数据库
ALTER DATABASE - 修改数据库属性
CREATE TABLE - 创建新表
ALTER TABLE – 修改数据库表结构
DROP TABLE - 删除表
CREATE INDEX - 创建索引
DROP INDEX - 删除索引
```

### 数据操纵语言

数据操纵语言（Data Manipulation Language，DML）是SQL语言中用于增添、修改、删除数据的语句。

```SQL
INSERT - 向数据库表中插入数据
UPDATE - 更新数据库表中的数据
DELETE - 从数据库表中删除数据
```

### 数据查询语言

数据查询语言（Data Query Language，DQL）是SQL语言中用于对数据库进行数据查询的语句。比如`select`

### 数据控制语言

数据控制语言（Data Control Language，DCL）是用于对数据库对象访问权进行控制的SQL语句。

```SQL
GRANT – 授予用户对数据库对象的权限
DENY – 拒绝授予用户对数据库对象的权限
REVOKE – 撤消用户对数据库对象的权限
```

### 事务处理语言

事务处理语言（Transaction Process Language，TPL）是SQL语言中用于数据库内部事务处理的语句。

```SQL
BEGIN TRANSACTION – 开始事务
COMMIT – 提交事务
ROLLBACK – 回滚事务
```

### 游标控制语言

游标控制语言（Cursor Control Language，CCL）是SQL语言中用于数据库游标操作的语句。

```SQL
DECLARE CURSOR – 定义游标
FETCH INTO – 提交游标数据
CLOSE CURSOR– 关闭游标
```

## SQL语言的数据类型

### 基本数据类型

• 字符：CHAR、VARCHAR、TEXT

• 整数：SMALLINT、INTEGER

• 浮点数：NUMBER(n,d)、FLOAT(n,d)

• 日期：DATE、DATETIME

• 货币：MONEY

# 🎉3.2 数据定义SQL语句（创建、修改、删除）

## 数据库

- 创建语句

  ```SQL
  CREATE  DATABASE  <数据库名>;
  ```
- 修改语句

  ```SQL
  ALTER  DATABASE  <数据库名> <修改内容>;
  ```
- 删除语句

  ```SQL
  DROP  DATABASE  <数据库名>;
  ```

## 数据库表

- **创建表结构SQL语句列完整性约束表约束定义主键**使用列约束关键词PRIMARY KEY定义表的主键列只能定义单列主键，若要定义由多个列构成的复合主键，则需要使用表约束方式来定义。优点：• 便于定义复合主键• 可命名主键约束• 便于定义代理键**表约束定义代理键**在一些关系表中，为了方便数据处理，可以使用代理键去替代复合主键。在SQL语句中，关系表的代理键采用表约束方式来定义。**表约束定义外键**在数据库中，一些关系表之间存在关联。在一个表中作为主键的列，在另外的关联表中则作为外键。

  ```SQL
  CREATE TABLE  <表名>
   （
       <列名1>  <数据类型>  [列完整性约束]，
       <列名2>  <数据类型>  [列完整性约束]，
       <列名3>  <数据类型>  [列完整性约束]，
       …
     )；
  ```

  ```SQL
  PRIMARY KEY——主键
  NOT NULL——非空值
  NULL——空值
  UNIQUE——值唯一
  CHECK——有效性检查
  DEFAULT——缺省值
  ```

  ```SQL
  CREATE TABLE  <表名>
   （
       <列名1>  <数据类型>  [列完整性约束]，
       <列名2>  <数据类型>   [列完整性约束]，
       <列名3>  <数据类型>  [列完整性约束]，
          …
       CONSTRAINT  <约束名>  PRIMARY Key(主键列)
     )；
  ```

  > 代理键是一个人工创建的列，用于唯一标识关系表中的记录。与主键不同，代理键的值没有实际意义，只是用于唯一标识记录。代理键的特点如下：
  >
  > - 唯一性：每个记录都必须具有唯一的代理键值。
  > - 可空性：代理键值可以为空。
  > - 可更改性：代理键值可以更改。
  >
  > 代理键通常是使用自动递增或唯一标识符生成的，例如使用序列、标识列或GUID。

  ```SQL
  CREATE TABLE  <表名>
   （
       <代理键列名>  <Serial数据类型>  NOT NULL，
       <列名2>  <数据类型>  [列完整性约束]，
       <列名3>  <数据类型>  [列完整性约束]，
          …
       CONSTRAINT  <约束名>  PRIMARY Key(代理键列名)
     )；
  ```

  ```SQL
  CREATE TABLE  <表名>
   （
       <列名1>  <数据类型>  [列完整性约束]，
       <列名2>  <数据类型>   [列完整性约束]，
       <列名3>  <数据类型>  [列完整性约束]，
          …
       CONSTRAINT  <约束名>  FOREIGN Key(外键列)
     )；
  ```
- **修改表结构SQL语句**[PostgreSQL ALTER TABLE 命令 | 菜鸟教程](https://www.runoob.com/postgresql/postgresql-alter-table.html)**主要语句修改方式类型：**

  ```SQL
  ALTER TABLE <表名> <修改方式>;
  ```

  - ADD，用于增加新列或列完整性约束

    ```SQL
    ALTER TABLE <表名> ADD <新列名称><数据类型>|[完整性约束]
    ```
  - DROP，用于删除指定列或列的完整性约束条件

    ```SQL
    ALTER TABLE<表名> DROP  COLUMN <列名>；
    ALTER TABLE<表名> DROP  CONSTRAINT<完整性约束名>；
    ```
  - RENAME，用于修改表名称、列名称

    ```SQL
    ALTER TABLE <表名> RENAME TO <新表名>；
    ALTER TABLE <表名> RENAME <原列名> TO <新列名>；
    ```
  - ALTER，用于修改列的数据类型

    ```SQL
    ALTER TABLE <表名> ALTER  COLUMN <列名> TYPE<新的数据类型>；
    ```
- **删除表结构SQL语句**

  ```SQL
  DROP TABLE <表名>;     # 注意: 该语句将删除该表的所有数据及其结构
  ```

## 索引

索引（Index）是一种按照关系表中指定列的取值顺序组织元组数据存储的数据结构，使用它可以加快表中数据的查询访问。

![](https://feishu.cn/file/WRxHb2RKSojGuzxe7bPcH3mgnsh)

索引作用：支持对数据库表中数据快速查找，其机理类似图书目录可以快速定位章节内容。

![](https://feishu.cn/file/CIOBbtF43oDHJmxwQQccPUC3nwd)

**索引创建SQL语句**

```SQL
CREATE INDEX  <索引名>  ON <表名><（列名）>；
```

**索引修改SQL语句**

```SQL
ALTER  INDEX  <索引名> <修改项>；
# e.g.
ALTER  INDEX  <索引名> RENAME TO <新索引名>；
```

**索引删除SQL语句**

```SQL
DROP  INDEX  <索引名> ；
```

# 🎊3.4 数据查询SQL语句

## 数据查询SQL语句格式

```SQL
SELECT  [ALL|DISTINCT]  <目标列>[，<目标列>…]
[ INTO <新表> ]
FROM  <表名|视图名>[，<表名|视图名>…]
[ WHERE  <条件表达式> ]
[ GROUP BY  <列名> [HAVING <条件表达式> ]]
[ ORDER BY  <列名> [ ASC | DESC ] ];
```

- **从单个表读取指定列**在关系数据库中，最简单的数据查询操作就是从单个关系表中读取指定列的数据，即关系的投影操作。

  ```SQL
  SELECT  [<目标列>, ..., <目标列>…]
  FROM  <关系表>；
  ```

  > 查询所有列数据： `select * from <table>`
  >
  > 过滤重复数据：添加`DISTINCT`关键字
  >
  > ```SQL
  >  select DISTINCT
from <table>
  > ```
- **从单个表读取指定行**SQL查询语句也可以从一个关系表中读取满足条件的指定行数据，即完成关系数据的元组选择操作。、

  ```SQL
  SELECT  *
  FROM  <关系表>
  WHERE  <条件表达式>;
  ```

  ![](https://feishu.cn/file/SKNebeiXeoiOrfx0y7tcL1SunBh)
- **从单个表读取指定行和列**在SQL查询语句中，还可以从一个关系表中读取指定行与指定列范围内的数据。既完成关系的行选择，又完成关系的列投影操作。

  ```SQL
  SELECT   <目标列>[，<目标列>…]
  FROM  <关系表>
  WHERE  <条件表达式>;
  ```

  ![](https://feishu.cn/file/SGdGbmqsDoiuu4xPY28cjf45ncg)

## WHERE条件子句

在WHERE子句中可以使用如下方式，指定范围数据。

- 使用`BETWEEN ``... ``AND ...`关键词来限定列值范围，还可以使用关键词`LIKE`与通配符来限定查询条件。
- 使用通配符来限定字符串数据范围。下划线（\_）通配符用于代表一个未指定的字符。百分号（%）通配符用于代表一个或多个未指定的字符。

在SQL查询Where子句中，还可以使用多个条件表达式，并通过逻辑运算符（AND、OR、NOT）连接操作，以及使用`IN`或`NOT IN`关键词，进一步限定结果集的数据范围。

## 对结果集进行排序

在SELECT查询语句返回的结果集中,行的顺序是任意的。如果需要结果集排序，可以在SELECT语句中加入`ORDER BY`关键字。

如果结果集需要按多个列排序，可以分别加入关键字ASC或DESC改变。

## 内置函数

SQL语言提供了大量内置函数，支持对SELECT查询结果数据进行处理。

典型SQL内置函数类型如下：

• 聚合函数

• 算术函数

• 字符串函数

• 日期时间函数

• 数据类型转换函数

### 聚合函数

聚合函数是一些对关系表中数值属性列进行计算并返回一个结果数值的函数。

## SQL内置函数与分组统计

在SQL语言中，可使用内置函数对查询结果集进行分组数据统计。这是通过在SELECT语句中加入Group By子语句来实现。

```TypeScript
SELECT    统计函数（目标列）
FROM  <表名>
[WHERE  条件]
GROUP  BY  <目标列>
[Having  条件];
```

> Group by与having理解
>
> ![](https://feishu.cn/file/PI9xbPTIxoKJlrxyxZ5cXUnEn3b)
>
> ![](https://feishu.cn/file/KGphbdWXjory1Jxl1t8cJKJenyb)
>
> ![](https://feishu.cn/file/LuC1bJ6CFo1yxcxDmROc7f1pn3g)

## 多表关联查询

### 子查询与多表关联

在实际应用中，通常需要关联多表才能获得所需的信息。在SELECT查询语句中，可使用子查询方式实现多表关联查询。

```TypeScript
SELECT    <目标列>[，<目标列>…]
FROM      <表名>
WHERE      <条件中嵌套另一关系表的SELECT 查询结果集>
```

### 使用连接关联多表查询

在使用多个表查询时，子查询只有在结果数据均来自一个表的情况下才有用。但如果需要从两个或多个表中获取结果数据，就不能使用子查询，而需要采用连接关联多表查询。

```SQL
SELECT    <目标列>[，<目标列>…]
FROM      <表名1>，<表名2>，…, <表名n>，
WHERE     <关系表之间的连接关联条件>
```

### SQL `JOIN ON` 连接查询语句

在SQL语言中，实现多表连接关联查询还可以使用JOIN…ON关键词的语句格式。其中两表连接关联查询的JOIN…ON语句格式如下：

```TypeScript
SELECT  <目标列>[，<目标列>…]
FROM  <表名1>  JOIN  <表名2>  ON <连接条件>;
```

> 如果查询条件中含有聚合运算的结果值，必须使用子查询。
>
> 换句话说，where子句用以对行进行选择，如果我们要在where子句中使用聚合运算的结果值，由于where子句会先于分组执行，单个查询是无法做到的。必须使用子查询。

### 外部连接

前节介绍的多表连接方式在SELECT查询语句称为内部连接。 在一些特殊情况下，如关联表中一些行的主键与外键不匹配，查询结果集就会丢失部分数据。

# 🎃3.5 数据控制SQL语句

在SQL语言中，数据控制SQL语句是一种可对用户数据访问权进行控制的操作语句，它可以控制特定用户或角色对数据表、视图、存储过程、触发器等数据库对象的访问权限。

## GRANT权限授予语句

```TypeScript
GRANT  <权限列表>  ON  <数据库对象>  TO  <用户或角色> [ WITH GRANT OPTION ]；
```

## REVOKE权限收回语句

REVOKE语句是一种由数据库对象创建者或管理员将赋予其它用户或角色的权限进行收回语句，它可以收回原授予给其他用户或角色的权限。

```TypeScript
REVOKE  <权限列表>  ON  <数据库对象>  FROM  <用户或角色> ;
```

## DENY权限拒绝语句

DENY语句用于拒绝给当前数据库内的用户或者角色授予权限，并防止用户或角色通过其组或角色成员继承权限。

```TypeScript
DENY  <权限列表>  ON  <数据库对象>  TO  <用户或角色> ;
```

# 🎐3.6 视图SQL语句

视图是一种通过基础表或其它视图构建的虚拟表。它本身没有自己的数据，而是使用了存储在基础表中的数据。

![](https://feishu.cn/file/Ua2wbJvHHoWPCNxPGcZcsoIInAe)

## 视图创建SQL语句

```TypeScript
CREATE  VIEW  <视图名>[(列名1)，(列名2)，…]  AS  <SELECT查询>；
```

# 🎑4.1 数据库设计概述

![](https://feishu.cn/file/MKzwbM0ChocgAmxhgRYcJnLJnSo)

- 数据库应用架构设计在不同应用需求场景中，数据库的应用架构方式是不同的。数据库应用架构可分为单用户结构、集中式结构、客户／服务器结构和分布式结构。
- 数据库结构模型设计数据库结构模型设计一般分为概念层、逻辑层、物理层设计，它们的设计模型分别为概念数据模型、逻辑数据模型和物理数据模型。
- 数据库应用访问方式设计数据库应用对数据库访问可以有多种方式，如直接本地接口连接访问、基于标准接口连接访问、基于数据访问层框架连接访问。

## 数据库结构模型

### 概念数据模型（Concept Data Model，CDM）

**是一种面向用户的系统数据模型，它用来描述现实世界的系统概念化数据结构。**使数据库设计人员在系统设计的初始阶段，摆脱计算机系统及DBMS的具体技术问题，集中精力**分析业务数据以及数据之间的联系等，描述系统的数据对象及其组成关系。**

### 逻辑数据模型 (Logic Data Model，LDM)

是在概念数据模型基础上，**从系统设计角度描述系统的数据对象组成及其关联结构，并考虑这些数据对象符合数据库对象的逻辑表示。**

### 物理数据模型（Physical Data Model，PDM）

是在逻辑数据模型基础上，针对具体DBMS所设计的数据模型。**它用于描述系统数据模型在具体DBMS中的数据对象组织、存储方式、索引方式、访问路径等实现信息。**

## 数据库开发过程及设计策略

### 数据库开发过程

![](https://feishu.cn/file/LoEpbDl6NojgNNxT596c5Rd7nLb)

![](https://feishu.cn/file/UGDkbWlnNoay7gxb7BLcM4dQnNf)

![](https://feishu.cn/file/HXJAbcJG4oz0gnxuqTcctkbLn9f)

设计策略：

• 自底向上设计

• 自顶向下设计

• 自内向外设计

• 混合策略设计

> POWERDESIGNER

# 🎏 4.2 E-R模型方法

E-R模型是“实体-联系模型”（Entity-Relationship Model）的简称。它是一种描述现实世界概念数据模型、逻辑数据模型的有效方法。

## E-R模型的基本元素

在E-R模型中，基本元素包括实体、属性、标识符和联系。

- 实体实体(Entity)是指问题域中存在的人、事、物、地点等客观事物在逻辑层面的数据抽象。它用于描述事物的数据对象，如客户、交易、产品、订单等。
- 属性属性是指描述实体特征的数据项。每个实体都具有1个或多个属性。

  ![](https://feishu.cn/file/BgQybCf43ogKdOxnqfFcppYqnRb)
- 标识符标识符是指标识不同实体实例的属性。标识符可以是1个或多个属性。

  ![](https://feishu.cn/file/IUGNb7bYXoTlidx55FXcB2hdnJe)

> 标识符与主键的区别是标识符是一个逻辑概念，主键是物理概念。

- 联系联系(Relationship)是指实体之间的联系，如“学生”与“成绩”的联系、“孩子”与“父亲”、“母亲”的联系等。联系中关联的实体数目称为联系度数。

  ![](https://feishu.cn/file/D2hQbZHvUoOKLDx0VPTcdTxdnkh)

## 实体-联系模型

- 二元实体联系模型

  - 一对一（1:1）
  - 一对多（1:N）
  - 多对多（M:N）

![](https://feishu.cn/file/XNjlbm44PoyKBVxTx5Kcx1ERnpf)

上述实体之间的联系反映了一个给定实体有多少实例与另一实体实例存在的数量对应关系。通常采用术语基数（Cardinality）来表示。

![](https://feishu.cn/file/UoOebzKjRoA7iRxClbnc3nrjn92)

在实体之间除了需要反映了数量对应关系，有时还需要反映实体参与关系的必要性，即可选（optional）或强制（mandatory）。

![](https://feishu.cn/file/QmQsbtnCCoLdRhxV2AGc8YgknHh)

![](https://feishu.cn/file/I1xvbwjwto6LwXxNotGcdlfynNe)

![](https://feishu.cn/file/QLajb0noSou36Ixnlnnc6YVFnUf)

## 实体继承联系

在E-R模型中，实体之间除了基本联系外，还存在继承联系。继承联系用于表示实体之间的相似性关系。

![](https://feishu.cn/file/VYDpbbFd6oCpWrxJuqccyLkIn8b)

在实体继承联系中，一端是具有公共属性的实体，称为父实体；另一端是与父实体具有相似属性，同时也具有特殊性的一个或多个实体，称为子实体。

在继承联系中，还可以分为互斥性继承联系和非互斥性继承联系。

![](https://feishu.cn/file/IabHbCqbfo5c52xVQM7cC5gWn5f)

除了互斥和非互斥的分类外，继承联系还可以分为完整继承和非完整继承。如果父实体实例必须属于子实体中的某一个，则称为完整继承联系；否则是非完整继承联系。

![](https://feishu.cn/file/SSLxbTf9koxTDaxAtJWcHMoXnHb)

![](https://feishu.cn/file/AaLsber3GonzKax6ifHce66xneh)

## 强弱实体联系

在E-R模型中，按照实体之间的语义关系，可以将实体分为弱实体和强实体。弱实体是指那些对于另外实体有依赖关系的实体，即一个实体的存在必须以另一实体的存在为前提。而被依赖的实体称为强实体。

![](https://feishu.cn/file/O5qbbcr7Qo7gKyxQ2THcoyjGn1b)

在E-R模型中，根据弱实体在语义上对强实体依赖程度的不同，弱实体又分为标识符（ID）依赖弱实体和非标识符（非ID）依赖弱实体两类。

如果弱实体的标识符中含有所依赖实体的标识符，则该弱实体称为标识符（ID）依赖弱实体。

![](https://feishu.cn/file/NSgJbX3TyobObMxhXRDcYT75nRb)

在有依赖联系的弱实体中，并非所有弱实体都是标识符（ID）依赖弱实体，它们可以有自己的标识符，这样的弱实体即为非标识符（ID）依赖弱实体。

![](https://feishu.cn/file/JdXMb2hR2osTquxxI17cmS4KnVg)

![](https://feishu.cn/file/R8B5bXwSToAEnXxt7W7cNzuSnhe)

> - 无论强实体还是弱实体，只是在后期向物理模型（关系模型）转换时处理上有不同。
> - 强弱是相对于其它实体而言的，某个实体（A实体）可能对于B实体而言是强实体，对于C实体而言是弱实体，在一个关系中非强即弱。

# 🎗️4.3 数据库建模设计

概念数据模型设计是通过对现实世界中数据实体进行抽取、分类、聚集和概括等处理，建立反映系统业务数据组成结构的过程。概念数据模型设计一般是采用E-R模型方法进行建模设计。

概念数据模型设计步骤：

• 业务数据分析，抽取数据实体

• 定义实体属性及其标识

• 建立实体联系，构建局部E-R模型图

• 分类、聚集和概括各个部分E-R模型图

• 完善全局E-R模型图，建立系统业务数据组成结构

设计实例自己看

## 数据库结构模型转换设计✋

数据库结构模型设计分为概念数据模型设计、逻辑数据模型设计、物理数据模型设计三个层次。在常规的数据库设计中，将依次对这三种模型进行设计，其中包括不同层次模型之间的转换设计。

![](https://feishu.cn/file/ECx2bgyIhobXruxjPC4cO5x4npf)

## 不同层次数据模型转换方案

![](https://feishu.cn/file/JogjbPOFEoqYNExtliFcUf2andg)

## CDM/LDM到PDM转换原理

当使用关系数据库时，物理数据模型（PDM）即为关系模型。CDM/LDM到PDM的转换其实就是E-R模型到关系模型的转换。

**E-R模型到关系转换原理**

- 将每一个实体转换成一个关系表，实体属性转换为关系表的列，实体标识符转换为关系表的主键或外键。
- 将实体之间的联系转化为关系表之间的参照完整性约束。

## 弱实体转换关系表

前面描述的实体转换为关系表的过程适用于所有的实体类型，但弱实体转换为关系表时，需要特别的处理。

![](https://feishu.cn/file/PdsgbZHQqo5BZfx8UPEcAHIdnMI)

![](https://feishu.cn/file/DiVHbq3bXozBxSx5gE5cuuCtnHh)

## 实体联系转换参照完整性约束

### 1:1实体联系转换表示

![](https://feishu.cn/file/JyKEbvxF9odMPGx0Xwkcebdtncc)

两种转换方案：一种是将学生表的主键“学号”放入助研金账号表中做外键；另一种是将助研金账号表的主键“账号”放入学生表中做外键。这两种方案均是可行的，由设计者根据应用需求自主做出选择。

![](https://feishu.cn/file/VREObKwUxonmD8xNUVBcmx6enOg)

### 1:N实体联系转换表示

![](https://feishu.cn/file/B7hObkDKRowUVdxHap6cSvhRnZe)

转换方案：两个实体分别转换为关系表，然后**将1实体关系表的主键放入N实体关系表中做外键**，便可将1:N实体联系转换为关系表参照完整性约束。

### M:N实体联系转换表示

![](https://feishu.cn/file/Ug8fb9p69oAxjJxQwDgcWGsRnZd)

转换方案：M:N实体联系不能像1:1和1:N实体联系那样直接转换。需要**创建一个新的关联表**，该关联表分别参照原有实体对应的关系表。

## 实体继承联系转换参照完整性约束✋

当带有实体继承联系的E-R模型转换关系模型时，首先父实体和子实体都各自转换为表，其属性均转换为表的列。

在处理实体继承联系转换时，将父表中的主键放置到子表中，既做主键又做外键。

![](https://feishu.cn/file/SSx8byd3soAowXx216Ac0DuinQh)

### 1:N实体递归联系

![](https://feishu.cn/file/LzHob23ypokP2HxWXSpcRHh1nAg)

转换方案：首先将递归实体转换为表，其属性转换为列，标识符转换为主键，同时还将标识符转换为外键，实现自己对自己的参照。

### M:N实体递归联系

![](https://feishu.cn/file/Vu1hbCZyFotnpGxO7ktceaoPnpf)

转换方案：增加一个关联表，该表分别参照原实体对应的关系表，并对原关系表建立两个参照完整性约束。

> 系统数据库建模设计实例

# 🧨4.4 数据库规范化设计

> 规范化数据库设计的原因
>
> • 减少数据库中的冗余数据，尽量使同一数据在数据库中仅保存一份，有效降低维护数据一致性的工作量。
>
> • 设计合理的表间依赖关系和约束关系，便于实现数据完整性和一致性。
>
> • 设计合理的数据库结构，便于系统对数据高效访问处理。

**关系表数据访问操作存在的异常🖐️**

• 插入数据异常，插入的数据信息出现不一致等

• 删除数据异常，删除数据信息后某类信息缺失

• 修改数据异常，修改数据信息后出现不一致等

**关系表数据访问操作异常的原因**

• 同一关系中存在多个主题信息，如“雇员信息”、“部门信息”

• 关系表中存储冗余数据，如多个雇员数据记录中有相同部门信息

结论:不规范的关系表可能存在数据冗余，引出数据访问操作异常现象，难以使数据库保持数据的一致性。

数据库表规范化设计是指**在数据库中减少数据冗余和定义一个规范的表间结构，实现数据完整性与一致性。**

所谓**数据冗余是指一组数据重复出现在数据库的多个表中**。在数据库设计中，尽量避免表间的重复数据列。

规范化数据库设计为数据库系统带来如下益处：

- 冗余数据被消除，同一数据在数据库中仅保存一份，有效降低维护数据一致性的工作量。
- 设计合理的表间依赖关系和约束关系，便于实现数据完整性和一致性。
- 设计合理的数据库结构，便于系统对数据高效访问处理。

> 判断数据库是否冗余：
>
> - 从关系模型的角度去看数据冗余是由于在一张表里面存储了不止一个主题。
> - 判断哪些信息属于单一主题是设计处理的范畴，后面要讲的函数依赖和规范化就是提供一种处理的思路和方法

## 函数依赖理论

函数依赖（Functional Dependency)是数据依赖的一种，它反映属性或属性组之间相互依存、互相制约的关系，即反映现实世界的数据约束关系

在函数依赖理论中, 定义下列符号: $R$表示一个关系的模式，$U=\left\{A_{1}, A_{2}, \cdots, A_{n}\right\}$是  R  的所有属性的集合，$F$是$R$中函数依赖的集合，$r$是$R$所取的值，$t[X]$表示元组$t$在属性$X$上的取值。

### 定义

设有一关系模式$R(U), X$和$Y$为其属性U的子集，设$t, s$是关系$R$中的任意两个元组, 如果$t[X]=s[X]$，则$t   [Y]=s[Y]$。那么称$Y$函数依赖于$X$，或$X$函数决定$Y$。也可称在关系模式$R(U)$上成立。

一个函数依赖要能成立，不但要求关系的当前值都能满足函数依赖条件，而且还要求关系的任一可能值都能满足函数依赖条件。对于当前关系r的任意两个元组，如果X值相同，则要求Y值也相同。**即有一个X值就有一个Y值与之对应。或者说，Y值由X值决定，因而这种依赖称为函数依赖。**

![](https://feishu.cn/file/XJgpbqiKKo5Ck8x3D03cyF7Tn3f)

### 部分函数依赖

设$X 、 Y$是某关系的不同属性集, 如$X \rightarrow Y$, 且不存在$X^{\prime} \subset X$，使$X^{\prime} \rightarrow Y$，则$Y$

称完全函数依赖 (Full Function Dependency) 于  X , 记为$X \xrightarrow{f} Y$; 否则称$Y$部分依赖 (Partial Functional Dependency) 于$X$, 记为$X \xrightarrow{p} Y$。

完全函数依赖用来表明函数依赖的决定因子中的最小属性集。也就是说, 如果满足下列两个条件, 则属性集$\mathrm{Y}$完全函数依赖于属性集$\mathrm{X}$, 反之则称属性集$\mathrm{Y}$部分函数依赖于属性集 X:

- Y  函数依赖于  X ;
- Y  不函数依赖于  X  的任何真子集。

例如，对于关系$R(\underline{X}, \underline{Y}, N, O, P)\{X, Y\}$是主键, 故$\{X, Y\} \rightarrow N$, 但如果有$X \rightarrow N$，则$\{\mathrm{X}, \mathrm{Y}\} \xrightarrow{p} \mathrm{~N}$。

### 属性传递依赖

设$\mathrm{X}, \mathrm{Y}, \mathrm{Z}$是某关系的不同的属性集, 如果$X \rightarrow Y, Y !\rightarrow X, Y \rightarrow Z$, 则称$\mathrm{Z}$对$\mathrm{X}$存在函数传递依赖 (Transitive Functional Dependency)。

在上述定义中, 由于有了条件$Y !\rightarrow X$, 说明$\mathrm{X}$与$\mathrm{Y}$不是一一对应的; 否则,$X\leftrightarrow Y$, $\mathrm{Z}$就直接函数依赖于$\mathrm{X}$，而不是传递函数依赖于$\mathrm{x}$了。

例如, 对于关系$R(\underline{\mathrm{X}}, \mathrm{N}, \mathrm{O}, \mathrm{P}  )$, 如果$X \rightarrow N, N !\rightarrow X, N \rightarrow O$, 则$\mathrm{O}$对$\mathrm{X}$存在函数传递依赖。

### 多值依赖

属性间的一对多联系称为多值依赖。

定义：设$\mathrm{U}$是关系模式$\mathrm{R}$的属性集，$\mathrm{X}$和$\mathrm{Y}$是$\mathrm{U}$的子集,$Z=U-X-Y$, $\mathrm{xyz}$表示属性集 XYZ 的值。对于$R$的关系$r$, 在$r$中存在元组$(  x, y 1, z 1)$和$(x, y 2, z 2)$时, 也存在元组$(  \mathrm{x}, \mathrm{y} 2, \mathrm{z} 1)$和$(  \mathrm{x}, \mathrm{y} 1, \mathrm{z} 2  )$, 那么称多值依赖 (MVD, Multivalued Dependency) $\mathrm{X} \rightarrow \mathrm{Y}$在模式$\mathrm{R}$上成立。

> - XY一一对应意味着实际上是等价的。
> - 如果从关系模型反向来看的话，我们可以考虑X和Y都是表R的候选键的情况。
> - 例如身份证号和社会保障号，或者出生证明编号对于个人来讲都是终生唯一的。在现实逻辑中，某些信息和身份证号直接关联，某些信息和社会保障编号直接关联。从本质上讲，只是一种处理习惯而已。

## 关系规范化范式✋

关系规范化是把一个有访问异常的关系分解成结构良好的关系的过程，使得这些关系有最小的冗余或没有冗余。

规范化范式（Normal Form，NF）是指关系表符合特定规范化程度的模式。

### 第一范式 1NF

关系表中的属性不可再细分。反之，该表就不是关系表。

![](https://feishu.cn/file/J2lOb99OpoV4waxvXUfcsoRlnZd)

### 第二范式 2NF

如果关系满足第1范式，并**消除了关系中的属性部分函数依赖**。

例 有一个关系（A,B,N,O,P）,其复合主键为（A,B）,那么N,O,P这三个非键属性都不存在只依赖A或只依赖B情况，则该关系满足第2范式,反之,不满足第2范式。

![](https://feishu.cn/file/Z1TFbtsU0oO8mYxhU1ycsgmgnog)

### 第三范式 3NF

如果关系满足第2范式，并**切断了关系中的属性传递函数依赖**。

> **第三范式要求在满足第二范式的基础上，任何非主属性不依赖于其他非主属性，即在第二范式的基础上消除传递依赖。第三范式要求数据表的每一列都与主键直接相关，而不是间接相关。**

例 若有一个关系（A,N,O,P）,主键为（A）,那么非键属性N,O或P都不能由单个的N,O或P或它们的组合所确定。该关系满足第3范式。

![](https://feishu.cn/file/ZCY5bEBNZoURE8xCkv2c5i0yn8f)

### 巴斯-科德范式（BCNF）

在关系中，所有函数依赖的决定因子都是候选键。

> 超键(super key): 在关系中能 **唯一标识** 元组的属性集称为关系模式的超键
>
> 候选键(candidate key): 不含有多余属性的超键称为候选键。也就是在候选键中，若再删除属性，就不是键了！
>
> 主键(primary key): 用户选作元组标识的一个候选键程序主键
>
> 外键(foreign key)：如果关系模式R中属性K是其它模式的主键，那么k在模式R中称为外键。
>
> 巴斯-科德范式即在满足第三范式（3NF）基础上，任何非主属性不能对主键子集依赖（即在3NF基础上，消除主属性对候选码的部分函数依赖和传递函数依赖）
>
> BC范式既检查非主属性，又检查主属性。当只检查非主属性时，就成了第三范式。满足BC范式的关系都必然满足第三范式。或者还可以换一种说法：若一个关系达到了第三范式，并且它只有一个候选码，或者它的每个候选码都是单属性，则该关系自然达到BC范式。
>
> 一般来说，一个数据库设计符合3NF或BCNF就可以了。

例 关系STUDENT(StudentNum, Name, Email)中，决定因子StudentNum也是候选键，该关系满足BCNF范式。

### 第四范式 4NF

如果关系满足BCNF范式，并**消除了多值函数依赖**，该关系满足第4范式。

![](https://feishu.cn/file/VVTJbgEu1oY3iWxuLCIcAOGbnhg)

> 第四范式即在满足巴斯-科德范式（BCNF）的基础上，消除非平凡且非函数依赖的多值依赖（即把同一表内的多对多关系删除）。

### 关系规范化程度利弊

关系的规范化程度依次提升：

![](https://feishu.cn/file/Lqy8bxG2JoAOkFxBBQTcZddmnp7)

关系的规范化程度越高，关系数据库存储的冗余数据就越少，可消除的数据访问异常就越多。

不过关系的规范化程度越高，分解出来的关系表就越多，但实现数据查询访问时，需关联多表，其效率降低。

## 逆规范化处理

> 规范化减少了数据冗余，易于保证数据的完整性，但规范化过高也会导致数据库性能降低，因此，在利用规范化设计数据库时要平衡两者的关系。为此，有人又提出了逆规范化处理的思想。

逆规范化，就是适当降低规范化范式约束，不再要求一个关系表必须达到很高的规范化程度，而是允许适当的数据冗余性，以获取数据访问性能。

**逆规范化处理的基本方法：**

- 增加冗余列或派生列
- 多个关系表合并为一个关系表

实现自己看ppt

# 🎪5.1 数据库管理

# 🎡5.2 事务管理

> 在数据库应用系统中，完成一个业务处理通常需要多个操作步骤才能完成处理。在每个操作步骤中，都可能遭遇失败，若没有一个处理机制，就可能造成操作数据混乱，从而破坏数据一致性。

在数据库中，**事务（Transaction）**是指由构成单个业务处理单元的一组数据库访问操作，要求它们要么都成功执行，要么都不执行。

## 事务状态

**在数据库系统中，事务是DBMS执行的最小任务单元。同时，事务也是DBMS最小的故障恢复任务单元和并发控制任务单元。**其生命周期状态变迁如图所示。

![](https://feishu.cn/file/QWJhbQGZeoZr2FxQlCzcxyuGnR7)

## 事务特性

为了确保数据库共享访问的数据正确性，要求DBMS的事务管理机制维护事务的ACID特性。

![](https://feishu.cn/file/NyiEbIUQ0oxYpYxPuo0cfH0gndd)

## 事务并发执行

事务并发执行是指多个事务程序在数据库系统中同一时段运行。

![](https://feishu.cn/file/QfExb7Cgbo5QFjxvAkQclaNknwb)

## 事务SQL程序

在关系数据库系统中，可以利用SQL语言提供的相应语句编写事务程序。

### 事务SQL语句

```SQL
BEGIN  或 START TRANSACTION  ；事务开始语句
ROLLBACK  ；事务回滚语句
COMMIT  ；事务提交语句
SAVEPOINT  ；事务保存点语句
```

### 事务SQL程序基本框架

![](https://feishu.cn/file/NITXbftX6o3DPTxqIS9ccmHNnyd)

> 事务程序中不能使用的SQL语句
>
> ![](https://feishu.cn/file/MQQQbMShZohg0AxVoexc6a76nHg)

### DBMS默认事务方式

若用户没有显式地定义事务时，DBMS按默认事务方式处理，即每执行一个SQL语句将自动构成一个事务。若将多条SQL语句定义为一个事务时，才使用专门的事务SQL语句显式地定义事务。

# 🎞️5.3 并发控制✋

> 当多个事务程序在DBMS系统中同时运行时，可能会出现对一些共享数据同时进行访问操作，如一些事务修改数据，另一些事务读取数据。这些并发的共享数据操作，如果在DBMS中没有一定的约束控制情况下，可能会带来数据不一致性或事务程序死锁问题。因此，在多个事务并发运行时，必须进行并发控制处理。

![](https://feishu.cn/file/Ky3SbxwKlofgT4xiDI7cE0H3niD)

## 并发控制需要解决的问题

- 丢失更新数据

  ![](https://feishu.cn/file/QXoxbbaHrogMcgxsnypcFw1GnRe)
- 不可重复读取：不可重复读取是指一个事务对一个共享数据重复多次读取，但前后读取的数据不一致。

  ![](https://feishu.cn/file/UmxcbmfVEoTzHNxUNeXcUBGAnDc)

> 幻象读取是插入，不可重复读取是修改或删除

- 脏数据读取脏数据读取是指一个事务读取了被取消持久化的共享数据。

**并发事务的正确调度准则：**

一个给定的并发事务调度，当且仅当它是可串行化时，才能保证正确调度。

## 并发事务调度原理与策略

并发事务调度就是控制多个事务的数据操作语句按照恰当的顺序访问共享数据，使这些事务执行之后，避免造成数据的不一致性，即解决“丢失更新数据”、“不可重复读”、“脏数据读”等问题。

### 事务调度原理

![](https://feishu.cn/file/R3UTbjqljogvZTxROnQccCk7neb)

在DBMS中，事务管理器将并发执行事务的SQL数据操作请求提交给并发控制调度器。由并发控制调度器将各个事务的SQL数据操作请求按照一定顺序进行调度执行，并完成对数据库缓冲区的读写操作。

### 事务调度策略

在事务并发执行中，只有当事务中数据操作调度顺序的执行结果与事务串行执行结果一样时，该并发事务调度才能保证数据操作的正确性和一致性。符合这样效果的调度称为可串行化调度。

DBMS并发事务调度目标：使并发事务调度实现的处理结果与串行化调度处理结果一致。

## 数据库锁机制

为了解决多个事务并发对共享数据进行新增、更新、删除、查询带来的数据不一致性问题时，需要对共享数据进行加锁访问。

![](https://feishu.cn/file/ZLu5bD9osomz0exDNW2c6inYnqF)

### 资源锁定访问

![](https://feishu.cn/file/AwUsbdCsboqxqEx2WErcqvMVnae)

### 资源锁定粒度

![](https://feishu.cn/file/UQ6ebtm98obGMGx3XwUcvKlpnne)

### 资源锁定实施方式

![](https://feishu.cn/file/RJ2MbZqRBofAVNxT4i3cbKRgnpf)

## 基于锁机制的并发控制协议✋

为了实现并发事务对共享数据访问的串行化调度执行，还必须约束它们对共享数据的操作访问必须是以互斥方式进行。这就需要用到基于数据库锁机制的并发控制协议。

### 锁操作的相容性

## 加锁协议

- 一级加锁协议：任何事务在修改共享数据对象之前，必须对该数据执行排它锁定指令，直到该事务处理完成，才进行解锁指令执行。特点：使用一级加锁协议，可**避免出现更新丢失问题**。但不能解决“不可重复读取”、“脏读”等数据不一致问题。

  > 加上排他锁之后，其他事务不能对该数据加上任意锁，在当前事务没有释放锁时其他事务不能进行对该数据的读写操作，只有当前事务释放排他锁之后，才能对该数据进行操作

![](https://feishu.cn/file/J6labVIbQoeeKGxzTvnc8Emnnrd)

- 二级加锁协议：在一级加锁协议基础上，针对并发事务的共享数据读操作，必须对该数据执行共享锁定指令，读完数据后即刻释放共享锁定 。特点：该加锁协议不但可以防止“丢失更新”的数据不一致性问题，还可**防止出现脏读数据问题**。但有可能会出现“不可重复读取”的数据不一致问题。

  > 加入共享锁之后，不能对该数据加排他锁，即其他事务不能进行修改数据。所以此时读取的数据一定是与数据库一致的

![](https://feishu.cn/file/Qf4ebCu38ogWVExKh0GcOqHjnng)

- 三级加锁协议：在一级加锁协议基础上，针对并发事务对共享数据进行读操作，必须对该数据执行共享锁定指令，直到该事务**处理结束**才释放共享锁定。特点：该加锁协议不但可以防止“丢失更新”、“脏读”的数据不一致性问题，还**可防止出现“不可重复读取”**的数据一致性问题。

  > 加入共享锁之后，不能对该数据加排他锁，即其他事务不能进行修改数据。如果读取完成后就释放，那么其他事务此时可以修改该数据。当延迟到事务结束后释放，其他事务就无法修改该数据了

![](https://feishu.cn/file/H4HabiuoqoKtaaxdFZZcqWJgnvh)

![](https://feishu.cn/file/T3dVbK9eQoI15yxBXrGc7ZD4nqe)

## 两阶段锁定协议

二阶段锁定协议规定每个事务必须分两个阶段提出加锁和解锁申请:

• 增长阶段，事务只能获得锁，但不能释放锁。

• 缩减阶段，事务只能释放锁，但不能获得新锁。

若并发事务执行的所有事务都遵从两阶段锁定协议，则这些事务的任何并发调度都是可串行化调度，即这些并发调度执行结果可以保证数据库一致性。

## 死锁问题解决

### 事务死锁

在基于锁机制的并发事务执行中，如果这些事务同时锁定两个以及以上资源时，可能会出现彼此都不能继续执行的状态，即事务死锁状态。

### 死锁出现的必要条件

![](https://feishu.cn/file/CD6Fbc3a8oURUixzUQEcLxDzn0c)

### 防范死锁的策略

![](https://feishu.cn/file/YlRkbtsyuojQOaxx1VPcSeranqd)

### 解决死锁的办法

当发生死锁时，回滚其中的一个事务，并取消它对数据库所做的改动。

## 事务隔离级别

![](https://feishu.cn/file/EUNzbHWR2oXVKHxf0C5c5zkinph)

事务隔离级别设置是在DBMS中执行`SET TRANSACTION`命令来实现或通过管理工具设置。事务隔离级别设置越高，出现数据不一致的可能性越小，但系统吞吐量也越小。

> 隔离等级越高，并行度越低。选择何种等级，取决于我们对数据不一致的容忍程度
>
> 隔离等级和锁协议等级相关但又不完全对应
>
> 读取未提交对应无锁
>
> 读取已提交不取决于锁协议，取决于在事务提交前是否写生效
>
> 可重读读取需要三级加锁协议
>
> 可串行化需要满足两阶段锁定-必要条件

# 🎠5.4 安全管理

## 数据库系统面临的安全风险

![](https://feishu.cn/file/JItib1gdqoeYbDx12H4chktyn1b)

## 数据库系统安全模型

![](https://feishu.cn/file/Mte2beSPeoKjUKxO2wSc2ZiXnOh)

![](https://feishu.cn/file/HIRSbiU1Hoen6exjGJbcRMmSnke)

## 数据库存取权限控制安全模型

![](https://feishu.cn/file/SvWQbeQIIoxL9MxQLZ0cxSncn5b)

# 🖼️5.5 数据库备份与恢复

## 数据库系统故障原因

![](https://feishu.cn/file/BMMtbAIa8oo0ezx5HyOcuWfOnug)

## 数据库备份与恢复

**数据库备份**：是指将数据库当前数据和状态进行副本复制，以便当数据库受到破坏或丢失数据时可以进行修复。

**数据库恢复**：是指数据库中数据丢失或被破坏时，从备份副本将数据库从错误状态恢复到某一正确状态。

## 备份内容与备份角色

![](https://feishu.cn/file/CypHbF0lPouB0dxgzAGctbqRnld)

## 备份介质与备份时机

![](https://feishu.cn/file/AFlNbVjxbogzHaxzDeOc9qPUn3d)

## 数据库备份方法

![](https://feishu.cn/file/DSFhbfKy0o46WLxpHOYcERLVnmg)

冷备：读写操作均不可进行

热备：读写操作均可执行

> old温备：读操作可执行；但写操作不可执行
>
> 热备份的优点：
>
> 1. 可在表空间或数据文件级备份，备份时间短。
> 2. 备份时数据库依然可以使用。
> 3. 可达到秒级恢复，能够恢复到某一个时间点上。
> 4. 恢复的速度很快，在大多数情况下在数据库工作时就可恢复。
> 5. 几乎所有的数据库实体都可以进行恢复。
>
> 热备份的缺点:
>
> 1. 尽量不要出错，否则后果会很严重。
> 2. 如果热备份不成功，所得结果不可用于时间点的数据恢复。
> 3. 维护的工作比较困难。
>
> 冷备份的优点：
>
> 1. 是非常快速的备份方法，因为只需要拷贝文件即可
> 2. 容易归档，容易恢复到某个时间点上(只需将文件再拷贝回去即可)
> 3. 能与归档方法相结合，作数据库(最新状态)的恢复。
> 4. 容易维护，且比较安全。
>
> 冷备份的缺点：
>
> 1. 单独使用时，只能提供到"某一时间点的上"的恢复。
> 2. 再实施备份的全过程中，数据库必须是关闭状态。
> 3. 不能按表或按用户恢复。

## 数据库备份实现

![](https://feishu.cn/file/YQs3bOItLodu52xVz7ocnlHvnte)

## 数据库恢复方法

- 通过备份文件进行恢复当使用备份数据库文件将数据库恢复到一个已知节点后,然后重新处理当时的所有工作。特点：• 恢复技术简单，易于实现• 对于多用户系统，难以接受备份周期内出现的数据丢失

  ![](https://feishu.cn/file/QPn0bRbGXoYWx3xiMFuc5nBlnnh)
- 利用事务日志按前滚或回滚方式进行数据库恢复

  ![](https://feishu.cn/file/WIlsbSFnwoP3MBxq3b8cQZY9nid)

# 🛝6.1 数据库连接技术（ODBC）

![](https://feishu.cn/file/UHOcbzneGoTcNlxXQLVcjANWnWg)

> 看看得了
>
> 23：
>
> JDBC给代码 写注释 简单
>
> ODBC哪些操作系统提供，哪些数据库厂商提供，数据源包含？

# 🛒6.2 数据库连接技术（JDBC）

![](https://feishu.cn/file/SIWybzOFUogZiCxxgEgcYlaGnHd)

# 👓6.3 数据库存储过程✋

![](https://feishu.cn/file/TNdebPyI8o6LOpx37Yecz5x3nad)

## 存储过程

• 存储过程（Stored Procedure）是一种数据库的对象；

• 由一组能完成特定功能的SQL语句集构成；

• 是把经常会被重复使用的SQL语句逻辑块封装起来，经编译后，存储在数据库服务器端；

• 当被再次调用时，而不需要再次编译；

• 当客户端连接到数据库时，用户通过指定存储过程的名字并给出参数，数据库就可以找到相应的存储过程予以调用。

### 创建语法

![](https://feishu.cn/file/Z2KEbU7jkozgx5xtqbxcGHAXnzc)

```SQL
CREATE [ OR REPLACE ] FUNCTION  name
    ( [ [ argmode ] [ argname ] argtype [ { DEFAULT | = } default_expr ] [, ...] ] )
    [ RETURNS retype | RETURNS TABLE ( column_namecolumn_type [, ...] ) ]
AS $$         //$$用于声明存储过程的实际代码的开始
DECLARE
        -- 声明段
BEGIN
        --函数体语句
END;
$$ LANGUAGE lang_name;  //$$ 表明代码的结束, LANGUAGE后面指明所用的编程语言
```

![](https://feishu.cn/file/MP1LbNr6QoD8YTxASK5cPQk6nFI)

### 执行语法

- 查询

```SQL
select 存储过程名（参数）；
或者： select  * from 存储过程名（参数）；
例如： select  countRecords ( );
或者： select  * from countRecords ( );
```

- 存储过程调用其他存储过程

```SQL
select into 自定义变量 from 存储过程名（参数）；

CREATE OR REPLACE FUNCTION testExec()
returns integer AS $$
declare
   rec integer;
BEGIN
   select  into rec from countRecords();
     //如果不关心countRecords()的返回值，则可用 PERFORM countRecords() 代替;
   return rec;
END;
$$ LANGUAGE plpgsql;
```

### 删除语法

```SQL
DROP FUNCTION [ IF EXISTS ] name ( [ [ argmode ] [ argname ] argtype [, ...] ] ) [ CASCADE | RESTRICT ]
主要参数：
（1）IF EXISTS：如果指定的存储过程不存在，那么发出提示信息。
（2）name ：现存的存储过程名称。
（3）argmode：参数的模式：IN(缺省), OUT, INOUT, 。请注意，实际并不注意OUT参数，因为判断存储过程的身份只需要输入参数。
（4）argname：参数的名字。请注意，实际上并不注意参数的名字，因为判断函数的身份只需要输入参数的数据类型。
（5）argtype：如果有的话，是存储过程参数的类型。
（6）CASCADE：级联删除依赖于存储过程的对象(如触发器)。
（7）RESTRICT：如果有任何依赖对象存在，则拒绝删除该函数；这个是缺省值。
```

## PL/pgSQL基本语法

- 声明局部变量在PL/pgSQL中有以下三种形式的条件语句，与其他高级语言的条件语句意义相同。

  ```SQL
  declare
       变量名  变量类型；
  如果声明变量为记录类型，变量声明格式为： variable_name RECORD;
  注：RECORD不是真正的数据类型，只是一个占位符。
  例如：declare
                   count intger；
                   rec RECORD ；
  ```
- 条件语句在PL/pgSQL中有以下三种形式的条件语句，与其他高级语言的条件语句意义相同。

<column width-ratio="0.500000">
  ```SQL
  1). IF-THEN
  IF boolean-expression THEN
       statements
  END IF;
   2). IF-THEN-ELSE
  IF boolean-expression THEN
   statements
  ELSE
  ```

```SQL
  3). IF-THEN-ELSIF-ELSE
  IF boolean-expression THEN
   statements
  ELSIF boolean-expression THEN
   statements
  ELSIF boolean-expression THEN
   statements
  ELSE
    statements
  END IF;
  ```

- 循环语句

```SQL
  1). LOOP 语句
  LOOP
   statements
  END LOOP [ label ];

  2). EXIT
  EXIT [ label ] [ WHEN expression ];
  例如：
  LOOP
      count=count+1;
      EXIT WHEN count >100;
  END LOOP;

  3). CONTINUE
   CONTINUE [ label ] [ WHEN expression ];
  例如：
  LOOP
      count=count+1;
      EXIT WHEN count > 100;
      CONTINUE WHEN count < 50;
      count=count+1;
  END LOOP;
  ```

```SQL
  4). WHILE
  WHILE expression LOOP
      statements
  END LOOP ;
  例如：
   WHILE amount_owed > 0 AND  balance > 0 LOOP
       --do something
   END LOOP;

   5). FOR
  FOR name IN [ REVERSE ] expression ... expression LOOP
      statements
  END LOOP;
  例如：
  FOR i IN 1...10 LOOP
      RAISE NOTICE 'i IS %', i;
  END LOOP;
  FOR i IN REVERSE 10...1 LOOP
        --do something
  END LOOP;
  ```

- 遍历命令结果

  ```SQL
  FOR record_or_row IN query LOOP
       statements
  END LOOP ;
  FOR循环可以遍历命令的结果并操作相应的数据，例如：
   declare
        rec RECORD ；
   FOR rec IN SELECT sid , sname FROM student LOOP
       raise notice ‘%-,%-’,rec.sid, rec.sname;
   END LOOP;
  ```

## 存储过程的优缺点

- 优点

  ![](https://feishu.cn/file/WfftbxFknooCcRxXYX7c49uZnjF)
- 缺点

  ![](https://feishu.cn/file/Ole5bPuXCopGn0xYmKNc6Uc5n0e)

# 🥽6.4 数据库触发器✋

## 基本概念

- 触发器是特殊类型的存储过程，主要由操作事件(INSERT、UPDATE、DELETE) 触发而被自动执行。
- 触发器可以实现比约束更复杂的数据完整性，经常用于加强数据的完整性约束和业务规则。
- 触发器本身是一个特殊的事务单位。

## 特点

- 与表相关联：必须定义在表或视图上。
- 自动触发：由执行INSERT、DELETE、UPDATE操作时触发
- 不能直接调用，也不能传递或接受参数
- 是事务的一部分：触发器和触发语句作为可在触发器内回滚的单个事务。

## 分类

- 按触发语句分：**INSERT触发器、DELETE触发器、UPDATE触发器**

  ![](https://feishu.cn/file/ReLRb45HEoXyhaxRFj1cjQz7nVc)
- 按触发执行次数分

  - 语句级触发器：由关键字FOR  EACH  STATEMENT声明，在触发器作用的表上执行一条SQL语句时，该触发器只执行一次，即使是修改了零行数据的SQL，也会导致相应的触发器执行。如果都没有被指定，FOR EACH STATEMENT会是默认值。
  - 行级触发器：由关键字FOR  EACH  ROW标记的触发器，当触发器作用的表的数据发生变化时，每变化一行就会执行一次触发器。例如，假设学生成绩表有DELETE触发器，当在该表执行DELETE语句删除记录时，如果删除了20条记录，则将导致 DELETE触发器被执行20 次。
- 按触发时间分

  - BEFORE触发器：在触发事件之前执行触发器。
  - AFTER触发器：在触发事件之后执行触发器。
  - INSTEAD OF触发器：当触发事件发生后，执行触发器中指定的函数，而不是执行产生触发事件的SQL 语句，从而替代产生触发事件的SQL操作。在表或视图上，对于INSERT、UPDATE 或 DELETE 三种触发事件，每种最多可以定义一个INSTEAD OF 触发器

## 触发器相关特殊变量

- NEW数据类型是RECORD。对于行级触发器，它存有INSERT或UPDATE操作产生的新的数据行。对于语句级触发器，它的值是NULL。
- OLD数据类型是RECORD。对于行级触发器，它存有被UPDATE或DELETE操作修改或删除的旧的数据行。对于语句级触发器，它的值是NULL。
- TG_OP数据类型是text；是值为INSERT、UPDATE、DELETE 的一个字符串，它说明触发器是为哪个操作引发。

## PostgreSQL创建触发器

```SQL
CREATE  TRIGGER  触发器名
    { BEFORE | AFTER | INSTEAD OF }
     ON 表名
     [ FOR [ EACH ] { ROW | STATEMENT } ]
     EXECUTE PROCEDURE 存储过程名 ( 参数列表 )
（1） 指明所定义的触发器名
（2） BEFORE | AFTER | INSTEAD OF  指明触发器被触发的时间
（3） ON 表名 指明触发器所依附的表
（4） FOR  EACH  { ROW | STATEMENT }  指明触发器被触发的次数
（5） EXECUTE PROCxEDURE 存储过程名 ( 参数列表 )  指明触发时所执行的存储过程
```

### 基本步骤

- 检查数据库中将要创建的触发器所依附的表或视图是否存在，如果不存在，必须首先创建该表或视图。
- 创建触发器被触发时所要执行的触发器函数，该函数的类型必须是TRIGGER型，是触发器的执行函数。但要注意，有些数据库不需要独立定义触发器函数，而是在创建触发器时，定义触发器的过程体。
- 创建触发器，一般需要指明触发器依附的表，触发器被触发执行的时间，触发器是行级触发器还是语句级触发器，触发器执行需要满足的条件。

## 触发器的修改

```SQL
ALTER TRIGGER name ON table_name RENAME TO new_name
主要参数说明：
（1）name：需要修改的现有触发器的名称。
（2）table_name：该触发器作用的表的名字。
（3）new_name：现有触发器的新名字。

例如：将上述定义的触发器改名为score_audit_trig
ALTER TRIGGER score_audit_trigger ON stu_score RENAME TO score_audit_trig;
```

##  触发器的删除

```SQL
DROP TRIGGER [ IF EXISTS ] name ON table_name [ CASCADE | RESTRICT ]
主要参数说明：
（1）IF EXISTS：如果指定的触发器不存在，那么发出提示而不是抛出错误。
（2）name：要删除的触发器名。
（3）table_name：触发器定义所依附的表的名称。
（5）CASCADE：级联删除依赖此触发器的对象。
（6）RESTRICT：如果有依赖对象存在，那么拒绝删除。该参数缺省是拒绝删除。

例如：将上述触发器score_audit_trig删除，同时级联删除依赖触发器的对象。
DROP TRIGGER IF EXISTS score_audit_trig ON stu_score CASCADE;
```

# 📲6.5 数据库游标

## 基本概念

- 游标（Cursor）是一种临时的数据库对象；
- 用来存放从数据库表中查询返回的数据记录；
- 提供了从结果集中提取并分别处理每一条记录的机制；
- 游标总是与一条SQL查询语句相关联；
- 游标包括：SQL语言的查询结果，指向特定记录的指针。

## 声明游标

- 在存储过程中游标类型的变量。例如：`游标变量  refcursor;`refcursor是关键字；此时，游标变量还没有绑定查询语句，因此不能访问游标变量。
- 使用游标专有声明语法，如

  ```SQL
  游标名  CURSOR [ ( arguments ) ] FOR query;
  其中arguments为由逗号分隔的参数列表，用于打开游标时向游标传递参数，类似于存储过程或函数的形式参数；query是select数据查询语句，返回的值存储在游标变量中。
  ```

## 打开游标

```SQL
（1）OPEN FOR:
其声明形式为：
OPEN unbound_cursor FOR query;
打开未绑定的游标变量，其query查询语句是返回记录的SELECT语句。
例如： OPEN curVars1 FOR SELECT * FROM student WHERE SID = mykey;

（2）OPEN FOR EXECUTE
其声明形式为：  OPEN unbound_cursor FOR EXECUTE query-string;
打开未绑定的游标变量。EXECUTE将动态执行查询字符串。例如：
OPEN curVars1 FOR EXECUTE 'SELECT * FROM ' || quote_ident($1);
注意：$1是指由存储过程传递的第1个参数。

（3）打开一个绑定的游标，其声明形式为：
OPEN bound_cursor [ ( argument_values ) ];
仅适用于绑定的游标变量，只有当该变量在声明时包含接收参数，才能以传递参数的形式打开该游标，参数将传入到游标声明的查询语句中，例如：
OPEN curStudent;
OPEN curStudentOne (‘20160230302001’);
```

## 使用游标

```SQL
其声明形式为：
FETCH cursor INTO target;
FETCH命令从游标中读取下一行记录的数据到目标中，读取成功与否，可通过PL/SQL内置系统变量FOUND来判断。

例如：
FETCH curVars1 INTO rowvar;  --rowvar为行变量
FETCH curStudent INTO SID, Sname, sex;
请注意：游标的属性列必须与 目标列的数量一致，并且类型兼容。
```

## 关闭游标

```SQL
CLOSE cursorName;
当游标数据不再需要时，需要关闭游标，以释放其占有的系统资源，主要是释放游标数据所占用的内存资源，cursorName是游标名。

例如：
CLOSE curStudent;
需要注意：当游标被关闭后，如果需要再次读取游标的数据，需要重新使用open打开游标，这时游标重新查询返回新的结果。
```

# 🧩6.6 嵌入式SQL编程

- SQL语言具有很强的查询处理能力，而逻辑表达的能力很弱，界面编程能力也很弱。
- 如JAVA，C/C++等高级语言具有很强逻辑表达能力，能实现复杂的处理逻辑，同时具有较强的用户界面实现功能。
- 为了使程序语言同时具有它的优点，在JAVA、C/C++等高级语言中嵌入SQL语句，称高级语言为宿主语言。
- 由DBMS的预编译器扫描识别处理SQL语句，把SQL语句转换成主语言调用语句，以使主语言编译程序能识别它，最后由主语言的编译程序将整个源程序编译成目标码，然后连接（Link）处理生成装载模块。

## 嵌入式SQL处理过程

（1）嵌入式SQL是一个语句级接口，通过程序访问的数据库模式必须在编写程序时已知，以便构造SQL语句。例如，程序员必须知道数据表名称、列名称及它的域。
（2）对于嵌入式SQL，RDBMS一般采用预编译方法处理，即由RDBMS的预处理程序对源程序进行扫描，识别出嵌入的SQL语句，把它们转换成主语言调用语句，以使主语言编译程序能识别它们，然后由主语言的编译程序将纯的主语言编译成目标码。

![](https://feishu.cn/file/SKG3b4eCkoJ2r1xRAPacrdsWnsJ)

## **嵌入式SQL与主语言之间的通信**

将SQL嵌入到高级语言中混合编程，SQL语句负责操纵数据库，高级语言语句负责控制流程。这时程序中会含有两种不同的计算模型的语句，从而需要二者之间建立通信。数据库工作单元与源程序工作单元之间的通信主要包括：

- 向主语言传递SQL语句的执行状态信息，使主语言能够根据此信息控制程序流程，主要用SQL通信区实现
- 主语言向SQL语句提供参数，主要用主变量实现
- 将SQL语句查询数据库的结果传回主语言处理，主要用主变量和游标实现

## 嵌入SQL使用规定

### **在程序中要区分SQL语句和宿主语言语句**

在嵌入式SQL中，为了能够区分SQL语句与宿主语言语句，所有的SQL语句都必须加前缀标识“EXEC SQL”，并以“END_EXEC”作为语句的结束标志。嵌入式SQL语句的格式如：

```SQL
EXEC SQL  <SQL语句>  END_EXEC
```

结束标志在不同的宿主语言中可能是不同的，在C和PASCAL语言程序中规定结束标志为“；”，而不是“END_EXEC”。

### **SQL的集合处理方式与宿主语言单记录处理方式之间的协调**

由于SQL语句处理的是记录集合，而宿主语言语句一次只能处理一条记录，因此需要使用游标（Cursor）机制，把集合操作转换为单记录处理方式。与游标有关的SQL语句如下：

- 游标定义语句（DECLARE）。游标是与某一查询结果相联系的符号名，游标用SQL的DECLARE语句定义，其格式如下：

```SQL
EXEC SQL DECLARE <游标名> CURSOR FOR
  < SELECT > 语句
END EXEC
```

- 游标打开语句（OPEN）。该语句在执行游标定义中的SELECT语句，同时游标处于活动状态。游标是一个指针，此时指向查询结果的第一行之前。OPEN语句的格式如下：

```SQL
 EXEC SQL FETCH FROM <游标名>  INTO  <变量表>

 END_EXEC
```

- 游标读取数据语句（FETCH）。此时游标推进一行，并把游标指向的行（即当前行）中的值取出并送到共享变量，其格式如下：

```SQL
EXEC SQL FETCH FROM <游标名>  INTO  <变量表>

END_EXEC
```

变量表由逗号分开的共享变量组成。FETCH语句通常置于宿主语言程序的循环结构中，并借助宿主语言的处理语句逐一处理查询结果中的每一个元组。

# 🤯ex1 存储管理

## 数据库存储结构

在数据库系统中，数据库存储结构可以分为逻辑存储结构和物理存储结构。逻辑存储结构是面向数据库编程用户的，物理存储结构是面向DBA用户的。下图是关系数据库的逻辑存储结构。

![](https://feishu.cn/file/Thi8bsFTIoCgJExrbt6c4bBdngf)

一个数据库在物理上是将数据存储在若干数据文件中的，这些数据文件在操作系统的文件目录中组织与存储数据。下图是典型关系数据库的物理存储结构。

![](https://feishu.cn/file/MUyHb00Yfo2rtRxmFELcNG9hnQb)

## 数据文件组织

从数据库逻辑存储结构来看，存取访问数据库的基本单位是内存页。从数据库物理存储结构来看，存取数据文件的基本单位是操作系统文件块（OS块）。它们都由若干数据记录组成。

### 数据文件记录结构：定长记录

![](https://feishu.cn/file/RlBmbu7DNo2WVrxZGUTcu3ZIn4d)

### 数据文件记录结构：变长记录

![](https://feishu.cn/file/KeLWbp0ngoaMTkxXG5tcu5RznTL)

### 数据文件的记录组织

数据文件的记录组织方式，即如何将大量记录组织为数据文件，以便DBMS对数据文件进行数据记录访问。

![](https://feishu.cn/file/SPnkbBrtyo47G0xx5XncehGZnLo)

## 数据字典存储

在数据库系统中，存放数据库元数据的系统数据库表及其视图称为数据字典（Data Dictionary），也称为系统目录（System Catalog）。

![](https://feishu.cn/file/YtUobCdPYoLKymxRWpmcAtpdnOe)

用户可通过系统视图对元数据进行查询处理。

## 存储引擎

在数据库系统中，数据库存储管理功能是由DBMS软件的存储引擎来实现的。数据库存储引擎也称存储管理器，它负责数据库中数据存储、数据检索和数据更新等处理。

![](https://feishu.cn/file/KzCmbDk8goot1NxsoxjcQOB4nJf)

# 🤯ex2 索引结构

在关系数据库中，索引是一种数据记录定位结构，它将查询条件键值作为输入，能快速从索引结构（如索引表）获取该条件键值对应数据记录的位置指针，通过位置指针从关系表中找出结果集记录。

![](https://feishu.cn/file/OziWbaoYjouCiFxhOSrcxFMJn2c)

![](https://feishu.cn/file/MaPXb4M7foNXwuxJzRdcrkpInKf)

## B+树索引

[B+树看这一篇就够了（B+树查找、插入、删除全上）](https://zhuanlan.zhihu.com/p/149287061)

![](https://feishu.cn/file/FpkhbFUhholToFxb5M2cLUUbn8d)

一棵n阶（n为阶数，即节点可存储的搜索键最大值）的B+树具有如下特性：

- 从根结点到叶子结点的每条路径长度相同
- 每个非叶节点不保存数据记录，它只存储搜索键值及下层节点指针
- 叶子节点不仅包含搜索键字，还包括键值对应的数据记录指针和节点链表指针。

## 散列表索引

散列表（Hash Table），又称哈希表，是一种根据键值在散列表中获取数据记录指针的数据结构。

![](https://feishu.cn/file/SEpQb2kA5owQHyxfxpvcTRVlneu)

![](https://feishu.cn/file/UYofbMuPlojmEQxsiIBcWfBLn5F)

![](https://feishu.cn/file/EDvCbRDp3oAUkZx6YPcc02Unnzb)
