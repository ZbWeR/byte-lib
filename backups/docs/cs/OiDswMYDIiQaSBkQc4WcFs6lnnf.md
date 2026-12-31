---
title: 系统与数据恢复
id: OiDswMYDIiQaSBkQc4WcFs6lnnf
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/OiDswMYDIiQaSBkQc4WcFs6lnnf"
objToken: ApYedcBdVoQgVnxwKfAcDnVInQd
objType: docx
source: catalog
---

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**计算机系统结构**文档
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

> 💡 ❤ 往年重点
> 👁️‍🗨️ PPT 有，复习大纲无，对复习有用
> 🔺 期中考了

# 试卷情况

120min 闭卷 可带计算器

题型：选择、填空、简答、综合

> 会有 1、2 道多写字的简答/综合题（背术语+字够多 送分）
>
> MBR [FDT](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-GxfddvK56o79ixxTY3RcZI55njd) [MFT](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-PXQgdDET1o7uWbxlPVAcx6A1nwH) [Index](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-AcyTd7Gq2ovn00xkSVcc49M6n0d)
>
> 数据恢复步骤、FAT 建立文件、NTFS 删除文件

| 内容 | 分值 |
|-|-|
| 硬件 + 数据恢复概念、方法 | 10% |
| 文件系统 | 3% |
| 分区 + FAT | 20\~30% |
| NTFS | 40%+ |
| 文件恢复 | 3\~5% |
| 数据恢复步骤 | 5% |
| 综合（案例 取证 实践） | 10% |

# 2025 复习大纲 （A/B 卷适用）

# MAGIC NUMBER

DBR 起始标志 `EB 3C 90`

MBR EBR DBR 结束标志 `55 AA` （需偏移 512 字节）

NTFS FAT表 `F8 FF FF`

删除 首字符 `E5`

> ASCII 码 A=41

FILE `46 49 4C 45`

索引节点头标志 INDX `49 4E 44 58`

NTFS `4E 54 46 53` （需偏移 3 字节）

[JPEG 恢复](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-UTLNdRY5hooxH4xdAEicucksnbd)

# 1 硬件 + 数据恢复概念、方法 10%

## 容灾&备份

> 必考 选/填

### RTO/RPO 定义❤🔺

衡量容灾系统的指标：RPO、RTO、系统可用性

| 指标 | 定义 | 反映内容 |
|-|-|-|
| RPO
（Recovery Point Object） | 灾难时允许丢失的数据 | 数据恢复完整性 |
| RTO
（Recovery Time Object） | 系统恢复的时间 | 业务恢复及时性 |

## 数据恢复技术

### 机械硬盘恢复过程❤🔺

查看型号 → 估计故障 → 通电 → 听声音/不转 → 开盘更换 → 识别 → 坏道 → 提取

![](https://feishu.cn/file/KCgVbMSoloyNmzxUJcTcApi0nHg)

### U盘故障表现

> 首要原则是 停止写入新数据，以免产生覆盖

1. **硬件故障**

| 现象 | 原因 |
|-|-|
| 插入无反应/需要调整角度才能识别 | 接口变形/接触不良 |
| 无法识别的设备 | 主控芯片/电路损坏 |
| 读取卡死/参数错误 | 存储芯片损坏 |

1. **固件故障**

| 现象 | 原因 |
|-|-|
| 未初始化/RAW格式 | 固件程序崩溃 |

1. **文件系统故障**

| 现象 | 原因 |
|-|-|
| 需要格式化/目录损坏/无法访问分区 | 不当插拔/病毒感染 |
| 文件乱码/文件名异常 | 写入中断/分区表损坏 |

1. **病毒/恶意软件**

| 现象 |
|-|
| 隐藏的文件/大量异常文件 |
| 拒绝访问/使用中 |

1. **其他异常**

| 现象 | 原因 |
|-|-|
| 读写速度慢 | 主控芯片/闪存颗粒/接口供电 |
| 频繁断开连接 | 供电/接口接触/主控过热 |
| 容量异常 |  |

## S.M.A.R.T 的概念、查看工具🔺

### 概念

S.M.A.R.T(Self-Monitoring Analysis and Reporting Technology)

用于硬盘（HDD）和固态硬盘（SSD）的自我监测、分析和报告技术。

主要目标：通过**监测**设备的各项**健康指标**（如温度、坏扇区数量、读写错误率等），检测并预测存储设备的潜在故障，帮助用户提前发现硬件问题，避免数据丢失。

| 信息 | 作用 |
|-|-|
| 设备属性 | 读写错误率、启动周期、通电时间等 |
| 阈值 | 预设的阈值，用于判断设备是否健康 |
| 实时状态 | 温度、剩余寿命预测等 |

### 查看

| 平台 | 方法 |
|-|-|
| Linux | smartctl（smartmontools 套件）
`smartctl -A /dev/sg1`（# 查看所有 S.M.A.R.T 属性） |
| Python | pySMART 库 |

# 2 分区

## 识别和分析分区表❤🔺

> 分区数、分区大小、起始位置、分区格式
>
> 简答 / 综合题

![](https://feishu.cn/file/IxBvb401zoqdZ4xD7xBcJeefnTg)

![](https://feishu.cn/file/JB6tb3wduoDcA0xGpCAcVP1cnqb)

![](https://feishu.cn/file/K0lmbLWeyoZRmlxA2wKcjGygnze)

![](https://feishu.cn/file/KTrqbna4yoQ9uVxROM7cgrqbnyf)

在引入拓展分区后：

![](https://feishu.cn/file/MlbobArVKoUqxAxEipAcfZgAnja)

**主分区表**=主分区+（拓展分区）

**拓展分区表**=逻辑分区+（下一拓展分区）

> 因此，仅给出主分区表或第二项不为空的分区表，无法确认具体分区数（期中简答题）

## 分区被破坏的现象

> 应对方法：立即停止写入 → 专业工具扫描 → 提取镜像备份

| 类型 | 现象 | 原因 |
|-|-|-|
| **系统无法启动** | *"分区表无效"*、*"无可引导设备"* | 主引导记录（MBR）或 GUID 分区表（GPT）损坏 |
| **分区丢失/不可见** | *“未分配空间” 、完全消失* | 分区表信息被删除、覆盖或损坏 |
| **提示格式化** | *"分区未格式化，你想格式化吗"* | 文件系统的 DBR 损坏 |
| **读写异常** | *"文件读取失败"* | 物理坏道、文件系统逻辑错误或分区表部分损坏导致数据寻址失败 |
| **分区属性异常** | *RAW 格式（文件系统类型未知）、分区容量显示为 0*  | 文件系统头部信息丢失或损坏，无法识别分区结构 |

# 3 文件系统 3%

## 分配策略❤🔺

> 必考

文件碎片：⽂件⽆法分配到连续的存储单元时，变得片段化

### 第一可用

从文件系统**起始处**搜索

缺点：易出现文件碎片；被删除的数据很快被覆盖（难以恢复）

### 下一可用

**继续向后**搜索

优点：有助于文件恢复（向后搜索）

### 最佳分配

**寻找足够**的连续空间

缺点：必须事先知道文件大小；文件增大可能导致碎片；无合适空间时会退化为第一/下一可用

# 4 FAT 20\~30%

## FDT

### 概念

File Directory Table 文件目录表

是文件和目录的索引

**32 字节**分 8 个区域，提供文件目录信息

### 识别和分析❤🔺

![](https://feishu.cn/file/NvUtbpuOeoMfkhxxiancpC3lnde)

**文件名第一字节**

![](https://feishu.cn/file/GaS1bUG99odI3yxNksjcWYD1nCd)

**子目录**

![](https://feishu.cn/file/RjhjbWvzqo9Nj5x4YlqcKooEnJc)

![](https://feishu.cn/file/V6VDbPC83oJz60xqvQsc663wn9c)

**FAT16**

![](https://feishu.cn/file/IJ16bcGNyoyUiPxYjeKcRaeVn9g)

**FAT32**

![](https://feishu.cn/file/KFQWbxhKBo2Ur8xSvMecuxQ0nwh)

## 短文件名取名的规范❤

1. **基本格式**：8.3 文件名.拓展名
2. **允许字符**：大写A-Z、数字0-9、部分特殊符号；不允许空格、小写、保留字
3. **命名规则**：自动大写存储、仅最后一个点号后视为拓展名、唯一性（自动加\~1并递增）
4. **长文件名转化**：保留前6有效字符+\~1（并递增）

示例：

- `HelloWorld.txt` → `HELLOW~1.TXT` （长文件名截断）
- `Budget2023.xlsx` → `BUDGET~1.XLS` （拓展名截断）
- `Report Final.doc` → `REPORTF~1.DOC` （删除空格）

## 文件建立过程❤🔺

![](https://feishu.cn/file/BIO5bosF6oHkqCxqxOVca5panmg)

![](https://feishu.cn/file/Ywd2bE4ExoI1eYxicrYcK7Odnvc)

元数据 → 目录 → 目录项 → FAT 表 → 写入

## 根据FDT首簇号，计算逻辑扇区

> 综合题

![](https://feishu.cn/file/KpqebtBuIo8GbMxNdsMc4K7Wnqd)

示例

FAT 16 FDT一般为 512 项

![](https://feishu.cn/file/WjbabsIguoIuZix5b3Gcc2Qanoe)

![](https://feishu.cn/file/UCRIbtCG1o2pocxjcGycF5KQn9f)

![](https://feishu.cn/file/FNPibWAWWoxQIGx9aVIcFY6xnTc)

## 根据BPB数据，分析FAT32的布局

> 综合题 给图、框、说明 计算FAT表/DATA区/根目录区位置

![](https://feishu.cn/file/UoaubiDy9oTHdFxBf13cHkoantg)

![](https://feishu.cn/file/MtkOb8Siyo6aVwxlOFrczbPJnrd)

![](https://feishu.cn/file/QuUVb9XjOoYFJxxg7sycLXdBn2c)

# 5 NTFS 40%+

## 👁️‍🗨️布局

![](https://feishu.cn/file/RNypbxMqmoOyyrxbKjTcdMmjn3d)

都是文件

Boot：

\$Boot 位于磁盘起始位置，指向 MFT

MFT：

所有文件由MFT（主文件表）索引

MFT也索引自己

Free Space：预留给MFT的空间

Metadata：

\$MFTMirr：MFT前4项记录的备份，恢复MFT

\$LogFile：影响卷结构的操作记录，恢复磁盘

分区末尾存放Boot Sector的备份，由 \$Bitmap记录

## 👁️‍🗨️文件记录

![](https://feishu.cn/file/CX1WbFhxQo5qYwxykI0cjwgtnGc)

### 记录头

![](https://feishu.cn/file/CwQRbx8a0o2HeOxefFrcRCEPnIg)

![](https://feishu.cn/file/GGV4bOzkuoZ7nJxArw4cI3HDnXg)

![](https://feishu.cn/file/LimGb3Pc1ol6zJx7GigcWsv0nAd)

![](https://feishu.cn/file/L9rAb8S4Eow2NjxHFYgcGuvXnFh)

![](https://feishu.cn/file/J28RbzzxfoSnZ2xDn1fcI1WKngd)

### 属性

![](https://feishu.cn/file/RjNpbV3WFoziCDxGcJlcoMTAnbb)

文件作为属性/属性值的集合，属性由单个流组成

**常驻属性**：所有文件属性和值可放在记录中

**非常驻属性**：属性太大，在MFT之外分配DATA RUN区域

**命名属性**：在 \$AttrDef 未定义的，需要给出名字

**未命名属性**：在 \$AttrDef 定义的，给定 ID 号

![](https://feishu.cn/file/PcD4boARpoaSyvxva40cjGWLnYe)

![](https://feishu.cn/file/XizSbfKipoYK2cxFTtuczUWgnkc)

![](https://feishu.cn/file/RHfKbKhkYoILzaxe2HKcaLXGn4Q)

![](https://feishu.cn/file/TLMPbZA1KoWoiRxegE0cWDm9ncc)

> `10` 之前格式都是一样的

## 👁️‍🗨️元文件

卷上支持文件系统格式管理的数据，只为系统提供服务

MFT前16个记录

![](https://feishu.cn/file/EKQMb13ESonDskx5s9ucYRUHnod)

![](https://feishu.cn/file/RfiDbwDmPouseSxy3ZhcTdInnXe)

### \$BOOT

### \$MFTMirr

## 👁️‍🗨️目录结构（90、A0、B0）

![](https://feishu.cn/file/XWUhb5vdQo5SBTxeWjccnEK7nzg)

![](https://feishu.cn/file/BS6WbaqVSopeQOxOa6VcwtsBnPc)

- 90H(\$INDEX_ROOT​)：目录索引的入口，存储核心元数据。
- A0H(\$INDEX_ALLOCATION)​：扩展索引的存储池，支持大规模目录。
- B0H(\$BITMAP)​：高效管理索引块空间。

- 根节点​：`$INDEX_ROOT`存储初始条目，直接引用文件或子目录。
- 扩展节点​：当条目超过容量，B+树扩展为多级，子节点存储在`$INDEX_ALLOCATION`的索引块中。
- 空间管理​：`$BITMAP`动态跟踪`$INDEX_ALLOCATION`的块使用状态。

```Plain Text
[ $INDEX_ROOT（根节点） ]
   ├─ 条目1 → 文件A
   ├─ 条目2 → 子节点1（存储在$INDEX_ALLOCATION）
   └─ 条目3 → 文件B

[ 子节点1（$INDEX_ALLOCATION块） ]
   ├─ 条目4 → 文件C
   └─ 条目5 → 文件D
```

## ADS❤

### 定义

交换数据流 Alternate Data Streams

⼀个⼦⽂件系统，允许额外的数据链接到⼀个特别的⽂件中

### 功能

主要存放⽂件的摘要信息

### 存储

⽂件属性：⽂件的信息单元

每个属性就是单个数据流

## NTFS用户私钥丢失，恢复数据的方法

![](https://feishu.cn/file/QqFCbpho7oad1Hx0JSjciTrMnVc)

![](https://feishu.cn/file/Z6lFbdrTOohaicxlQ3hcJQ5Un6r)

**文件加密**：EFS生成的对称密钥FEK，通过DESX加密

**密钥加密**：

- 用户的EFS公钥，对FEK加密，生成DDF（数据加密域）
- 管理员的FR公钥，对FEK加密，生成DRF（数据恢复域）

**恢复数据**：用户私钥丢失时，还有管理员加密的 **DRF** 可以使用，恢复数据

## Fixup技术的作用

![](https://feishu.cn/file/X6vIbiMffo7qV6xfUXtcvsmJnl5)

![](https://feishu.cn/file/J2RfbaQ1Zob3QOxgJAgcuLnhnof)

NTFS用Fixups技术**确认元文件的扇区是否正常状态**。**保证原子性写入、数据一致性**。

很多元文件使用Fixup技术确保数据的完整性，例如：

SMFT中的文件记录；

INDEX记录；

\$LogFile 的RCRD和RSTR记录

记录头将保留一个更新序列号和一个更新序列组；记录的每个扇区的最后两位，复制到更新序列组中，而更新序列号记录在扇区最后两位；

当读取这个这个记录时，从记录头读取更新序列号，并用来与扇区的最后两个字节进行比较，如果成功，系统将从更新序列数组中将这两个比特值中拷贝回原来的位置。

对记录进行写操作时，需要将更新序列号+1，每个扇区的最后两个字节存入更新序列组；将新的更新序列号写入扇区最后两个字节；

对记录进行读操作时，从记录中读记录，检查魔术字是否正确；读更新序列号；将更新序列号与扇区最后两个字节进行比较，将更新序列组的内容复制到正确的位置；若任意步骤错误，即返回”bad sector”；

## \$MFT 文件记录项大小、计算运行❤

**大小**

![](https://feishu.cn/file/FzkhbdBpbovXt0xZfrZcB4IdnAh)

**数据运行**

![](https://feishu.cn/file/QuJ5bHcDOoZRC9xo2bqcfvwmnYc)

例子

第二个运行开始的起始簇号，都是相对于第一个运行起始簇号的偏移

> 补码=全1-原码+1

![](https://feishu.cn/file/CiljbxAxto1auZxJCsBczOn5nkb)

格式：起始簇号+运行大小，小端序

## NTFS 时间的表达方式❤

CMEA

![](https://feishu.cn/file/B9CtbkIbdozr9BxjXhbcOaINnmh)

100 ns = $10^{-7}$s

![](https://feishu.cn/file/S2l4bzpvXoz2icxjSgScPxDznsf)

## 识别和分析文件记录项的30H、80H❤

### 30H

![](https://feishu.cn/file/QNIWbrLYEoIvy1xvfLkcr9lInvB)

内容：文件名、父目录MFT引用号（定位目录结构）、命名空间

意义：恢复文件名、目录结构的关键；帮助恢复损坏的长文件名

属性头

![](https://feishu.cn/file/CRWibRnE8o58CNxL5QjcZiBjnxh)

属性体

![](https://feishu.cn/file/AlQAbEIA0oCTlbxEPXAczRgBnmd)

时间

![](https://feishu.cn/file/LoOPbKvi8oT1bvx4qGkcQlP5nsh)

![](https://feishu.cn/file/N0wub9N3yo84qLx8e9ncDKxtnlb)

命名

![](https://feishu.cn/file/WiIrb65CeoGJzyxsTmJc4Vevnjd)

### 80H

![](https://feishu.cn/file/VZY8bMXrcodTBIxVBekcD2D5nfd)

![](https://feishu.cn/file/Jl6ubyAQFougIRxbwG7czpSwniZ)

内容：文件的实际内容（驻留）、DATA RUN

意义：恢复文件内容的核心目标、ADS的存储

![](https://feishu.cn/file/YEK8bQeHAoeIoCxqtQac4SH3nqg)

常驻 < 512B

![](https://feishu.cn/file/BzWGbJOdrofzLsxptdVcS86qnpS)

**非常驻**

![](https://feishu.cn/file/PlTUb8Lt4oGv4wxoky0ci6L6nqc)

![](https://feishu.cn/file/YyNBbbAETou6QdxFKXMcHBJWnvV)

![](https://feishu.cn/file/F1frbu91mom9cVxbqE0cAejpnqh)

![](https://feishu.cn/file/SmcqbenESok8GvxXYBCcFqDLnCd)

## 了解10H、30H、80H、90H、A0H和B0H属性的作用❤

### 10H

![](https://feishu.cn/file/Prq9bVsylohb7Ox7mjRcO34qnOc)

内容：CMEA 时间、文件属性（隐藏只读）、安全标识符、所有者/权限信息（旧版）

意义：时间戳（取证分析）、属性（恢复策略）

**属性头**

![](https://feishu.cn/file/UTB1biQssoxvApxVK7bczhCqn5g)

![](https://feishu.cn/file/LDvtbjCOdoAHa9xZ27McXexhnxs)

**属性体**

![](https://feishu.cn/file/NPLxbpT1WoCje0xyRN2cFKWAnWb)

![](https://feishu.cn/file/DP8zbJh9hoBxLixfZH9c5jscnQb)

### 90H

内容：目录索引的**根节点**

结构：索引头（类型、索引项大小、属性大小）+索引项（文件名、MFT索引号、时间戳、大小）

意义：目录结构的恢复、文件条目的恢复

### A0H

内容：大型目录的**非根索引节点**（B+树子节点），非驻留；

结构：索引块（对应一个节点，包含索引条目）：索引头（块类型、条目数）+索引项

意义：大目录的实际条目存储位置

### B0H

内容：索引块的使用状态（分为卷级别、目录级别），每位对应一个

意义：判断簇占用情况（辅助恢复）

![](https://feishu.cn/file/KrgGbDCbboVC2Dxn0sycPeNenGg)

![](https://feishu.cn/file/O9d5bzjDPoOiFaxhg44cEZalnCc)

## 识别索引节点标志

![](https://feishu.cn/file/Qdc9bZ9J1oxaT7xpy3tcZahNn7j)

# 6 文件恢复 3\~5%

## 文件删除过程的概念❤🔺

目录标记、FAT标记、DATA 保留

回收站

![](https://feishu.cn/file/LBSsbc11yoTvh0x26uwcaM3ynBg)

MFT 标记、父文件夹 90 A0 标记、位图标记

![](https://feishu.cn/file/TOImb7PIzo0pydxxKuucyZupnGe)

## 回收箱机制、恢复回收箱清空数据的方法❤

**机制：删除文件 → 生成两个文件（随机字母相同）**

> 随机字母即为唯一标识符 GUID

1. Index：**\$I+6个随机字母**，保存**元信息**（路径、原名、删除时间、大小）
2. Resource：**\$R+6个随机字母**，保存**原始内容**

> 注意 R 文件是新创建的文件，不是修改得来（文件使用/删除次数为1）

![](https://feishu.cn/file/Dka2bSe3EoeGxpxu3rKcBcDqnvf)

![](https://feishu.cn/file/OW0sbaHnOo5AhoxDe6DcS7LgnFe)

**清空后的恢复**

清空后：标记为 ×

清空后重启：标记为 ?

**恢复：**

1. 寻找 \$I 文件，核对文件元信息
2. 寻找对应 \$R 文件
3. **对文件右键，使用 Recovery/Copy**

![](https://feishu.cn/file/Jh9qb8VmeovjvvxWhyRcieJtnd7)

# 7 数据恢复步骤 5%

## FAT32恢复案例🔺

![](https://feishu.cn/file/JeRSbN2HFo8lnfx6msecFVFYn6e)

![](https://feishu.cn/file/GILKbwcwQoRmNIxMw7xcqqcAnfc)

**读取 DBR**

![](https://feishu.cn/file/U4z3bZb1NoO0RCxT4kjcjwcnnsf)

保留扇区数、FAT表簇数、扇区字节数、每簇扇区数、总扇区数

**分析 BPB**

1. FAT 表位置 `DBR Offset + Reserved Sector`
2. 数据区位置 `DBR Offset + Reserved Sector + 2 * Sectors per FAT`
3. 根目录区位置 `DATA Offset + (Root dir 1st cluster-2)`

![](https://feishu.cn/file/M3oIbeuuToqVOExkaoIcvxtFnvc)

**恢复文件**

1. 分析 FDT 项
2. 确定首簇号、起始扇区 `起始扇区 = DATA Offset / 512 + (首簇号 - 2)`
3. 查看内容

![](https://feishu.cn/file/XwJ0b1t4DoQENnxID7Pcx1Gqn2b)

## FAT 文件系统被另一个文件系统覆盖后，数据恢复的方法

**定位元数据 → 解析目录 → 提取数据**

1. 搜索 `55 AA` 寻找原始分区 DBR，获取可用参数（保留扇区数、FAT 表扇区数、FAT32系统的根目录簇号）
2. 搜索 `F8` 寻找原始 FAT1 FAT2 表
3. 计算 DATA 区起始位置（保留扇区+FAT扇区数\*2）
4. 寻找根目录位置，根据 FDT 寻找簇号、名称等文件内容
5. 根据簇 FAT 表链，复制文件数据，完成恢复

## NTFS DBR ❤

#### 关键参数

- 每簇扇区数
- 隐藏扇区
- 扇区总数=分区表扇区总数-1
- \$MFT起始逻辑簇号
- \$MFTMirr起始逻辑簇号：MFT本身
- 每MFT记录簇数：正数为簇数，负数值为位数

=   2  →  4096\*2   = 8192 字节

= -10 →  2^10      = 1024 字节

- 每索引记录簇数

#### 每簇扇区数的计算方法

![](https://feishu.cn/file/C8LCbfxd4ojwF5xQuLwckFZ1n9e)

![](https://feishu.cn/file/Lroqbx41QoRKMVxec9XcGcF0ngc)

#### 恢复过程

> 注意说明是在哪个文件系统

1. **DBR 被破坏**

![](https://feishu.cn/file/XPsBbTgnXoGTBAxJ3RJcq6BFnS6)

分区有盘符，但提示未格式化

步骤：

1. 寻找分区表 55AA
2. 寻找 DBR（偏移 3 字节处的4E 54 46 53（NTFS））
3. 备份当前 DBR
4. 寻找并拷入备份 DBR （分区表相对扇区+分区总扇区-1处）
5. 若备份被破坏，手动计算参数

   1. 拷贝正常 DBR
   2. **每簇扇区数：**80H 分配大小 / RunList 簇数 / 512 字节
   3. **\$MFT 起始簇号：**搜索 \$MFT（46 49 4C 45),80H RunList 获取首簇号
   4. **文件记录大小：**固定 **1024** 字节，根据每簇扇区数[换算格式](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-Vessdx22IoDO29xPtHxcqlEZnOf)
   5. **索引节点大小：**固定 **4096** 字节，根据每簇扇区数换算格式
   6. **扇区总数：**分区表总扇区数**-1**
   7. **隐藏扇区数：**分区表寻找 EBR
   8. **\$MFTMirr 起始簇号：**\$MFT 后一文件记录的 80H RunList 获取首簇号

1. **分区表被破坏**

步骤：

1. 寻找 DBR （偏移 3 字节处的4E 54 46 53（NTFS））
2. 获取所在扇区、总扇区数、隐藏扇区数
3. 计算相对扇区、总扇区数
4. 计算分区表

# 8 综合（案例 取证 实践） 10%

## 文件夹的时间取证分析、10H和30H能够分析操作的类型❤

![](https://feishu.cn/file/VLOFbOdxAoLbCpxw80PcKTR9n4r)

![](https://feishu.cn/file/Bb7QblNisom3ccx4fGOcuxjln2b)

![](https://feishu.cn/file/EaHibnH7NoildVxpKT7cF2Mrndu)

![](https://feishu.cn/file/SICNbYPoXo5y2HxyQSxcatszn3b)

![](https://feishu.cn/file/SeuMbxewYosP4lxdwSPcOHJVnye)

## 如何用WinHex通过搜索❤🔺

> 找到EBR、\$MFT、\$MFTMirr、JPEG起始标记

[查找文本/十六进制数值 + Offset](https://gx3asyj3fmp.feishu.cn/wiki/WFypwi0Rwi0FUykrbERcPCHVn6g#share-V0IndYtZaoJGoExu3Asc5Faynlb)

![](https://feishu.cn/file/UFXYbbW4zocLe0xEahhcQbX2nBc)

![](https://feishu.cn/file/Mh5RbwVlZoDGa2xSVWFcFVw5nIK)

![](https://feishu.cn/file/RGg4baZjyoTneVxAPLlcHTIbnig)

## 文件雕刻技术的定义

基于内容的恢复文件，只使用数据块的信息，不依赖文件系统元数据

类型：

非碎片化文件 → 头/尾雕刻

![](https://feishu.cn/file/XMNObeK01oplW0x9CnEcJqspnPh)

碎片化文件 → 大多为两个碎片

![](https://feishu.cn/file/GPjDbvvgHoHipSxhQ7YcoTd9nxB)

暴力算法：间隙从1到max，移除中间的块，验证修复情况

## 文件碎片产生的原因

分配策略：⽂件⽆法分配到连续的存储单元时，变得片段化

## JPEG 常见恢复点、恢复角度❤

> JPEG 是算法名称，文件格式称为 JFIF

![](https://feishu.cn/file/JUURbYaymovBM0xdZcPcmWNMnnd)

**常见恢复点**

文件头尾SOI EOI、元数据段APPn、量化表DQT、图像基本信息SOF、扫描行SOS、组件 ID

| 段 | 类型 | 十六进制标识 |
|-|-|-|
| Start of Image | **文件头** | `FF D8` |
| APPn | **元数据段** | `FF E`x |
| Segment Length | **数据段长度** |  |
| DQT Identifier | **量化表 ID** | `FF DB` |
| Start of Frame 中
Height Width | **图像基本信息** | `FF C`x |
| Start of Scan | **扫描行标识** | `FF DA` |
|  | **组件 ID 号** |  |
| End of Image | **文件尾** | `FF D9` |

**案例**

1. 检查**起始、结束**标志 `FF D8` `FF D9`
2. 检查**元数据段** APPn `FF E0` `FF E1`

数据段长度（以FF为界）

![](https://feishu.cn/file/VzUVbLKjnobiZax0JgicP67cnXe)

1. 检查**量化表** DQT ID `FF DB`

![](https://feishu.cn/file/Vi4ebKEPIo9rxBxiF88cpgsJn8b)

1. 检查**图像基本信息** SOF `FF C0`

![](https://feishu.cn/file/ZMPOb5dcRoCPYOxABVtcCh5hn6c)

1. 修复 `FF C0` 导致画面歪斜：**左宽右窄**

![](https://feishu.cn/file/Z0CCbmNgIoiCVbxD91ZczCmfnVd)

1. 检查扫描行开始 SOS `FF DA`

![](https://feishu.cn/file/TzQIbCGpsoWATqx0ltxcnd51nTc)

# 可能有用的文件
