---
title: 计算机病毒
id: AntrwPcXuiFYkekK9WUcjVV1nPd
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/AntrwPcXuiFYkekK9WUcjVV1nPd"
objToken: FoUad1fdSoEzMpxYm3ocEdEpnac
objType: docx
source: catalog
---

![](https://feishu.cn/file/Fs3Gbw4QjoD1UfxVHP2cFSYJnfd)

**✨  重要公告**
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
👋亲爱的读者你好！
欢迎来到由 **CS help CS** 编写的**计算机病毒**文档
👀本团队不对文档内容做可靠性保证
❓如有任何知识点方面的疑问
👇请在该文档下方评论指出
🚫版权所有，禁止搬运
\- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
有**编辑权限**的同学请**不要折叠**标题，或切换为**阅读模式**再折叠，否则会影响其他同学编辑和阅读

> 💡 题目以及部分注意点（非全部）以评论方式添加在相应的知识点旁边
> **重点复习内容将使用蓝色标题，并在目录中使用 ⭐ 标注。**

# 基本信息

大班分数构成：平时表现（20%）+期末考试（80%）

小班分数构成：平时表现（80%）+期末考试（20%）

# 开篇

## 计算机病毒的定义

- 狭义定义：计算机病毒是指**编制**或者在计算机程序中**插入**的**破坏**计算机功能或者破坏数据，影响计算机使用并且能够**自我复制**的一组计算机指令或者**程序**代码。
- 广义定义：计算机病毒是一种人为制造的、能够进行自我复制的、具有对计算机资源进行破坏作用的一组程序或指令集合。

## 计算机病毒的基本特征

- 可执行性（程序性）
- 传染性（判别一个程序是否为计算机病毒的首要条件）
- 非授权性
- 隐蔽性（传染的隐蔽性、病毒程序存在的隐蔽性）
- 潜伏性
- 可触发性
- 破坏性
- 攻击的主动性
- 针对性
- 衍生性
- 寄生性（依附性）
- 不可预见性
- 诱惑欺骗性
- 持久性

计算机病毒的本质是**人为制造**的程序，其本质特点是程序的无限重复执行或**复制**。

## 计算机病毒的分类

- 分类的意义（？？）：描述、理解、预测。
- 根据病毒的破坏能力分为：

  - 无害型：占用内存
  - 无危险型：恶作剧
  - 危险型：蓝屏死机
  - 非常危险型：删除关键数据
- 根据病毒的破坏情况分为：

  - 良性病毒（无害型、无危险型）
  - 恶性病毒（危险型、非常危险型）
- 按照病毒攻击的操作系统分类：

  - 攻击DOS系统
  - 攻击Windows系统
  - 攻击UNIX系统
  - 攻击OS/2系统
  - 攻击Macintosh系统
  - 其它操作系统（手机、PDA等）
- 按照病毒攻击的机型分类：

  - 攻击微型计算机（主流）（如巴基斯坦病毒）
  - 攻击工作站的病毒
  - 攻击小型计算机的病毒
  - 攻击中、大型计算机的病毒
- 按照病毒特有的算法分类：

  - 伴随型病毒：并不改变文件本身，根据算法产生文件的伴随体。
  - 蠕虫型病毒：通过计算机网络传播，不改变文件和资料信息（但当前的计算机蠕虫功能较为复杂，同样可能影响文件系统和其他资源），除了内存，一般不占用其它资源。
  - 寄生型病毒：除了伴随型和蠕虫型其它均可称为寄生型病毒，依附在系统的引导扇区或文件中。
  - 练习型病毒：病毒自身包含错误，不能很好地传播。
  - 变形病毒：一般由一段混有无关指令的解码算法和被变化过的病毒体组成。
- 按照病毒的链接方式分类：

  - 源码型病毒：将病毒代码插入到高级语言源程序中，经编译成为合法程序的一部分。
  - 嵌入型病毒（入侵型病毒）：将病毒自身嵌入到现有程序中，把计算机病毒的主体程序与其攻击对象以插入方式链接，并代替其中部分不常用到的功能模块或堆栈区，如CIH。
  - 外壳型病毒：常附在主程序的首部或尾部，相当于给宿主程序加了个外壳。
  - 译码型病毒：隐藏在微软Office、AmiPro等文档中，如宏病毒、脚本病毒（VBS/WHS/JS）等，一般是解释执行此类病毒。
  - 操作系统型病毒：病毒用自己的程序试图加入或取代部分操作系统功能，覆盖原来操作系统文件。
- 按照计算机病毒的传播媒介分类：

  - 单机病毒（移动存储设备）
  - 网络病毒（网络）
- 按照病毒的寄生对象：

  - 引导型（硬盘或软盘的引导区内）
  - 文件型（磁盘文件）
  - 混合型
- 是否驻留内存：

  - 驻留内存型（永远修改系统状态，如修改中断向量，从而系统中正常程序执行时也会执行病毒）
  - 不驻留内存型

## 恶意程序

- 未经授权便干扰或破坏计算系统/网络的程序或代码称之为恶意程序/恶意代码
- 恶意程序大致分为两类：

  - 依赖于主机程序的恶意程序：不能独立于应用程序或系统程序、即存在宿主。
  - 独立于主机程序的恶意程序：能在操作系统上运行的、独立的程序。

  ![](https://feishu.cn/file/AYjsbHM2xokCHWxNK2McKpODnSC)

## 蠕虫

- 蠕虫是一种**独立的**可执行程序，主要由**主程序**和**引导程序**两部分组成。

> 主程序一旦在计算机中得到建立，就可以去收集与当前计算机联网的其他计算机的信息，通过读取公共配置文件并检测当前计算机的联网状态信息，尝试利用系统的缺陷在远程计算机上建立引导程序
>
> 引导程序把蠕虫带入它所感染的每一台计算机中
>
> 与普通病毒不同，**蠕虫并不需要将自身链入宿主程序来达到自我复制的目的**

- 蠕虫程序的工作流程可以分为：漏洞扫描、攻击、传染、现场处理四个阶段。

> **扫描**：发现目标。**攻击**：发出攻击数据包，数据包中含有攻击向量，攻击完成后，蠕虫能够获得在受害计算机上的执行权限。**传染：**将蠕虫本体发送到受害计算机上。**现场处理**是蠕虫的负载部分：隐藏、信息搜集等

- 蠕虫病毒具有如下特性：

  - 传染方式多
  - 传播速度快
  - 清除难度大
  - 破坏性强

## 木马

- 特洛伊木马(Trojan house，简称木马)是指表面上是有用的软件、实际目的却是危害计算机安全并导致严重破坏的计算机程序，是一种在远程计算机之间建立连接，使远程计算机能通过网络控制本地计算机的非法程序。木马本身不能传播自身。
- 一般的木马都有客户端和服务器端两个程序。

> 客户端是用于攻击者远程控制已植入木马的计算机的程序
>
> 服务器端程序就是在用户计算机中的木马程序
>
> 攻击者要通过木马攻击用户的系统，他所做的第一步是要把木马的服务器端程序植入到用户的计算机中，方式：病毒，蠕虫，社会工程…

## 计算机病毒的命名规则

- 按病毒发作的时间命名：如“黑色星期五”
- 按病毒发作症状命名：如“小球”病毒
- 按病毒的传染方式命名：如”黑色星期五“又叫疯狂拷贝病毒
- 按病毒自身宣布的名称或包含的标志命名：CIH病毒的命名源于其含有CIH字符
- 按病毒发现地命名：如”黑色星期五“又称耶路撒冷病毒
- 按病毒的的字节长度命名：如”黑色星期五“又叫1813病毒

容易重名、相同病毒有不同名字。

- 国际上对病毒命名的惯例：前缀+病毒名+后缀，即三元组命名规则。

  - 前缀表示病毒发作的操作平台或者病毒的类型，DOS下的病毒一般没有前缀。
  - 病毒名为病毒名称及其家族。命名优先级为：病毒的发现者->病毒的发作症状->病毒的发源地->病毒代码中的特征字符串。
  - 后缀一般可以不要，用于区别病毒家族中各病毒的不同。
  - 例如：WM.Cap.A为Cap病毒家族中的一个变种，该病毒是一个Word宏（Macro）病毒。
  - 病毒名若含有PSW或者PWD一般表示该病毒有盗取口令的功能。
- 更细致的规定，如：[病毒前缀]+[主要变量]+[次要变量]+[病毒名]+[病毒后缀]。DosVirus.com.BOOT.kot.B解释为这是一个DOS病毒，仅感染.COM，感染引导区，病毒名为kot，版本号为B。

## 计算机病毒的危害

- 计算机病毒的蓄意破坏（目的）
- 计算机病毒的偶然性破坏（病毒质量差）

  - 计算机病毒错误与不可预见的危害
  - 计算机病毒的兼容性对系统运行的影响
- 计算机病毒的附带性破坏（抢占系统资源、影响计算机运行速度）
- 计算机病毒造成的心理及社会危害。

  - 导致声誉损失和商业风险。
  - 对病毒症状做出不恰当反应而造成的破坏。

## 计算机病毒的症状

- 屏幕显示异常
- 系统声音异常
- 系统工作异常
- 键盘工作异常
- 打印机异常
- 文件系统异常
- 其他异常形式

## 计算机故障（与计算机病毒症状区分）

- 硬件故障

  - 系统硬件配置问题
  - 电源电压不稳定
  - 插件接触不良
  - 软驱故障
  - CMOS问题
- 软件故障

  - 驱动器主引导扇区分区表参数被破坏，磁盘标志55aa被修改
  - 光盘刻录速度与光驱的倍速不匹配
- 软件程序或文档被破坏（磁盘质量等问题）
- 操作系统配置不当
- 软件与操作系统版本兼容性
- 引导过程故障
- 软件工作模式或故障

## 计算机病毒的传播途径

- 通过不可移动的计算机硬件设备进行传播：光盘
- 通过移动存储设备来传播：U盘
- 通过有线网络系统进行传播：邮件、论坛
- 通过无线通讯系统传播：短信、蓝牙

## 计算机病毒的生命周期

- 产生过程：程序设计->传播->潜伏->触发、运行->实施攻击
- 作为程序的生命周期

  - 开发期
  - 传染期
  - 潜伏期（静态/动态：是否在内存中）
  - 发作期
  - 发现期
  - 消化期：被研究
  - 消亡期：杀毒

## 计算机病毒的发展简史

- 元祖：核心大战（一个程序吃掉另一个程序）
- 发展阶段

  - 萌芽、滋生阶段（1986\~1989）

    - 攻击目标单一（磁盘引导扇区或可执行文件）
    - 采取截获系统中断向量的方式监视系统的运行状态，并在一定条件下对特定目标进行传染
    - 特征比较明显
    - 不具有自我保护的措施
  - 综合发展阶段（1989\~1992）

    - 攻击目标趋于混合型
    - 采取更为隐蔽的方法驻留内存和传染目标
    - 没有明显特征
    - 采取自我保护措施（加密技术、反跟踪技术）
    - 出现许多病毒的变种
  - 成熟发展阶段（1992\~1995）

    - 具有多态性或自我变形能力
  - Internet阶段

    - 随着网络普及，大量病毒利用网络传播（最大特点）。传播快、隐蔽性强、破坏性大。
- 新特点

  - 多元化（不同平台、不同类型文件、多种传播方式）
  - 新种类不断涌现、数量急剧增加（移动设备，变形）
  - 传播方式多样化，传播速度更快（P2P病毒）
  - 造成的破坏日益严重
  - 病毒技术与黑客技术日益融合（远程控制）
- 社会渊源（？？）

  - 出于好奇或兴趣，表现欲或恶作剧
  - 报复、破坏心理
  - 游戏软件
  - 破解加密软件
  - 用于研究或实验
  - **出于政治、经济和军事等特殊目的，一些组织或个人也会编写一些程序用于进攻对方的计算机**
- 必然性（计算机技术发展、计算机信息的存在）、长期性（病毒与反病毒长期博弈、信息战）

## 计算机病毒的基本防治

**主动预防为主、被动处理为辅。**防毒、查毒、杀毒相结合。

## 研究计算机病毒的基本原则（疑似重点：？）

**自尊自爱、自强自律**

## 思考题

![](https://feishu.cn/file/EK6PbFTFIo4KpNxigZicDtUhnUh)

# 内存中的病毒

## 内存模拟病毒

### 基本流程

1. 病毒修改Normalfunc指令使其跳转到病毒代码virusfunc
2. 病毒代码执行了自己功能后返回正常程序Normalfunc

### 实现细节

- jmp指令格式：e9 xx xx xx xx，后四个字节为：**偏移量=目标地址-该指令的下一条指令的地址**。并且为**小端模式**
- 在第一步中，覆盖Normalfunc的前三条指令为跳转指令，目标地址为411440。（所以为什么不选择入口处呢？）

![](https://feishu.cn/file/ZlaAbtEXAo84K6xghKZcwhXFnqd)

- 在第二步中，覆盖virusfunc打印指令后的指令。先填充Normalfunc中被覆盖的前3条指令，再加上跳转回Normalfunc的指令。（所以为什么从41144e开始覆盖呢？）

![](https://feishu.cn/file/QIjtbp8gAo2G1LxwLj4cTIzNnpe)

![](https://feishu.cn/file/JAVwbW5TGo5xqqxPsS7cdS9in5f)

# 文件系统

## 磁盘基本原理

todo

物理结构应该不是很重要

## Fat12

### Fat12的格式

![](https://feishu.cn/file/DShJbc7rSo8nDkxi3wAcBF8Gnvg)

- 缺省有两个fat，一个fat有9个扇区，引导扇区1个扇区，根目录区有224条记录，一条记录32个字节。
- 根目录区是记录根目录文件项的表。
- fat12记录已分配的扇区和可用扇区，fat2作为fat1的备份。
- 引导扇区记录磁盘和文件系统相关的各种参数。

### 文件存储方式

![](https://feishu.cn/file/Ra4dbldVWoR8XRxqhFYcn1XKnuf)

根目录区的记录中记录了文件的首簇号，剩余的簇号通过链表的形式保存在FAT12中，文件数据存放在数据区。

### 引导记录

![](https://feishu.cn/file/E1EsbSrmdo5PGYxn3WqcLrt9nEe)

![](https://feishu.cn/file/OZjkbDQTJoNh9kx4pmtcxnzqntf)

- 修改结束标志55aa，仍然能正常工作。
- 修改卷标段（首部偏移43字节处），卷标名字未被修改。
- 修改介质描述（偏移21字节处），盘无效了。
- 修改fat大小（偏移22字节处），将大小改为0a，这样根目录区错位2扇区（fat1和fat2），结果查不到文件了。
- 开始的jmp指令。三字节为 EB 3C 90，对应两条指令 jmp 和 nop。EB表示jmp，3C为偏移量。例如，当jmp指令地址为4011f0时，目标地址为 4011f0+2+3c=40122e（jmp指令长度为2，所以下一条指令地址为4011f0+2）。同时，观察引导记录，jmp会跳转到偏移62的地方，正好为引导代码。

### 定位文件

- 文件分配的最小单位是簇。每簇的扇区数在root记录偏移13字节处定义。
- Fat表以3个半字节（1.5字节）为元素组成一个整数数组。fat数组内存放的元素为下一簇的簇号，fff表示结束。例如：首簇号为00c，fat[00c]=00f，说明下一簇为00f，fat[00f]=00e，fat[00e]=fff，结束。文件由00c，00f，00e簇组成。

![](https://feishu.cn/file/Fn9CbOBoRoLiOrxOKaTcGK0snGb)

- fat表从头开始3字节分成一组，一组中第2字节的低半字节作为最高半字节和一组中第1字节组成整数表示一个簇号，第2字节的高半字节作为最低半字节和第3字节组成整数表示一个簇号(可以看成小端字节序)。开始的3个字节未用于文件分配，占用了0，1两个簇号。**用户的数据从簇2开始分配（对应数据区的第一个扇区）**。例如：下面的文件首簇为2，fat[2]=4, fat[4]=5, fat[5]=3, fat[3]=fff，所以簇为2, 4, 5, 3。

![](https://feishu.cn/file/WpFMbfWf1omhVGxrSgjcY3sfnwe)

- 根目录表中目录记录格式如下。文件名字段以空格表示结束，如下图中文件名只用了6字节，剩余2字节用空格0x20填充。首簇号为首部偏移0x1a处，此记录首簇为03。

![](https://feishu.cn/file/JiGYbcOq5ofcjvx8bsscPjSHnkg)

![](https://feishu.cn/file/QnqGbGJwYoCcYzxXRiFciTDJnXd)

- 查找根目录表的算法：根目录区的起始位置为（1+2\*9）\*512=0x2600。然后逐条读取记录（缺省224条，长度32字节），比较文件名，若匹配则从记录偏移1a处获得首簇号。
- 空盘的根目录区有一条记录，实际上卷标项（HANHONGTEST）。记录偏移0xb处有一个字节用于表示文件属性，卷标项为0x28，**文件项为0x20，目录项为0x10**。（fat16）
- 定位多层目录（如a:\tem\tem.txt）：目录tem本身存储为一个文件，格式和根目录区一样，由32字节的目录项组成。这样找到tem后，遍历其32字节目录项，继续查找是否存在某个文件或目录即可。（某老师：面试说出目录即文件他们就会满意的让你过！）

![](https://feishu.cn/file/TPUZboPVQoYLUKxZ2IWcApf5nNc)

- 文件查找算法小结：

  - 先查看根目录区，是否有匹配的项，如果有，通过对应项的首簇段获取其文件的首簇号。
  - 通过fat表获得该文件的全部簇，在数据区对应位置查找内容。如果为目录，则重复上述步骤，直到找到需要查找的文件。
- "."是当前目录的别名，首簇指向自己。".."是上级目录的别名，首簇指向上级目录文件的首簇。用0代表根目录。

### 获取大于1扇区文件的内容

例如：文件由簇2和簇3组成。簇2的起始位置为0x2600+224\*32(根目录区大小)=0x4200，簇3为0x4400。查看对应两个簇的内容即可。

### 删除文件

1. 将目录项第一个字节修改成**e5代表删除**。
2. 将簇链上每个fat项复原成000。
3. 数据区中的内容不用修改。

### 恢复文件

- 多个簇的文件需要恢复簇链，比较困难。
- 单个簇的文件只需要找到e5开始的相关文件名，从首簇段获得首簇，然后在fat表中对应的簇项改成fff，再把e5修改为其它数字即可。

### 创建文件

1. 首先定位文件所在的目录文件，查找目录项，第一个字节为0（0表示字符串结束）或e5表示可用。
2. 根据文件大小计算出需要的簇的数目。然后从fat首部开始，查看值为0的项。将第一个为0的项的索引值写入首簇段，接着搜寻为0的项，将索引值写入前一项，形成簇链。最后一项的值为fff。
3. 填写文件目录项的创建时间，属性，大小等字段。

## Fat16

fat16与fat12的主要区别在于fat表项为2字节表示一个簇号。

![](https://feishu.cn/file/T1KVbI54yoIy02xrJHRcJMXEnfh)

## Fat32

![](https://feishu.cn/file/Uxl5bVxOUohxfJx4khNcRfAKnge)

- fat32取消了根目录区。因为fat12根目录区大小有限，这限制了根目录下的文件数。在fat32中，**根目录和文件一样**，其首簇号存放在引导记录偏移2c\~2f处，一般为簇2。作为文件，根目录可以不断分配新簇，也就没有了大小限制。
- fat32的引导记录

![](https://feishu.cn/file/MhuzbLZWAoSPPix7buUcxRcAnzb)

![](https://feishu.cn/file/GVeWbTliZooLoDxWXsac8kxPnJg)

- fat32支持长文件名。对于长文件名，倒数第一个依然为短文件名，其名字将长名**截断最后两字节为\~1**。之后**从后往前倒序用unicode存放**从第一个字符开始的文件名。**一个长名目录项存13个字符**，不够则继续往前分配目录项存储。

![](https://feishu.cn/file/IXVAbq7dNoyP0JxByEecqTQynJh)

下图框起来表示长名项中存储文件名的部分

![](https://feishu.cn/file/Rug6b1KjAoLYmLxQiVJctZ63nBe)

短名目录项格式

![](https://feishu.cn/file/URtdbzQWuoytWyxa6gXctbFWnuh)

长名目录项格式

![](https://feishu.cn/file/GVLPbHbEyoScTyxzMWfclv1BnU9)

- 目录项中的首簇号**有两个字段表示**，高两字节存储在0x14\~15处，低2字节存储在0x1a\~1b中。

  - 分成两个字段的原因是fat12,16不使用高两字节，设定为0

  ![](https://feishu.cn/file/T8hhbawxwoYpQcxyvfRcHU9vn4d)
- fat32中fat表项为0x0fffffff表示无后续簇。（注意最高位不是f而是0）
- fat32和fat12差异小结：

  - Fat：fat表项一个**长4字节**
  - 根目录：引导记录有一个指向**根目录的首簇字段**，**没有专门的根目录区**。一般为簇2
  - 长名：支持**长名文件**。
  - 首簇号：目录项中的**首簇号由两个字段**构成。
  - 保留区：引导区有**保留区**。

## 硬盘数据结构

### 分区

文件系统管理了自认为的整个盘。如果想把物理盘划分成多个逻辑盘呢？

- 通过硬盘数据结构将硬盘划分成多个逻辑上的分区，再将文件系统整个放入某个分区。
- 分区划分以柱面为单位，**一个柱面不能属于两个分区**。

![](https://feishu.cn/file/U81sb05MPoKdTexlGfJcdbHdnXe)

### 主引导扇区

- 主引导扇区包含整个硬盘的分区信息，共512字节。其中446字节为主引导记录，存放启动时的引导代码。后面存放了一个分区表，共4条记录，最多分4个区。最后2字节为55aa。

![](https://feishu.cn/file/Tireb6j3soBmnhx5YtJcYiOBnCd)

- 如何从分区表项定位分区入口？分区表项中有四个字节为相对扇区数，就是指分区入口相对MBR头部的扇区数。

![](https://feishu.cn/file/MZvLb7wpKonfyLxHKh4cjeHKnOd)

### 扩展分区

主分区表只有4条，因此只有4个分区。如果要增加更多的分区，需要使用虚拟扩展分区（EBR）技术。

其核心想法是：MBR用一条描述自己分区的信息，用第二条指向下一个分区。依此类推，形成一个分区链。

为了兼容MBR，EBR复用了引导扇区的格式。起始446字节给引导记录，但为全0。446偏移开始为16字节的4条分区记录表，后两条无效。最后两字节为55 aa。

主分区表中最后一个有效主分区记录指向的磁盘空间将用EBR进行划分，分成N个逻辑盘，形成EBR链。（这似乎与上面矛盾了，MBR到底是只有两条有效记录还是可以更多？后面的图里是有三条记录的）

### 主分区与扩展分区的区别

- 主分区表项的偏移量，就是相对物理盘首的偏移，且内容不包含EBR，直接就是盘区，即引导扇区和文件系统，除了最后一项偏移指向的是扩展分区的EBR。
- 扩展分区，分区表项偏移是相对当前包含该分区表的EBR（或MBR）（为啥还有MBR，MBR不是主分区表项吗？）而言。第一项的偏移指向的是当前逻辑分区在盘区的位置，第二项的偏移指向的是下一个EBR区。

### 硬盘的引导过程

1. 开机，cpu跳到ffff:0000处，由该处的一条jmp指令跳到Bios的自检程序，通过后加载引导程序。
2. 读主引导扇区MBR，将其加载到0000:7c00并跳到该处执行。执行扫描主分区表找到激活分区。激活分区由分区表项第一个字节为0x80激活分区。
3. 如果有多个激活分区或没有，报错结束。否则读取激活分区引导扇区到0000:7c00。
4. 操作系统引导代码引导系统并读取操作系统初始化文件。

### 硬盘引导多系统

使用引导程序替换MBR，即可引导其它系统。例如：分区两个盘一个是主引导C盘，另一个是扩展分区的逻辑盘D。将分区表第一条记录改成00，第2条记录改成0x80。用引导打印字串的机器码替换D盘EBR开始的一个扇区。这样就会在启动时执行打印字串的代码。

### x86实模式寻址

- x86实模式下分两级寻址，段地址和段内偏移。一个段64k，正好2字节（16位→ $2^{16}=64K$）。
- 用段和偏移来寻址。jmp 0001:1234 跳到0001段偏移1234处执行。
- 省略段地址。Mov ax, [bp] 是相对DS数据段寄存器而言。CS, DS, ES, SS设定为相同段。
- 指令获取用CS做段，IP只给出段内偏移。

### 分区引导代码

![](https://feishu.cn/file/SXFlbZ7iOocLzgxl3jichaK0nAf)

- 为什么要自己拷贝自己？这段代码本身在7c00处，但它的任务是将真正C盘的引导扇区加载到7c00处，这必然覆盖它自己。当自己正在拷贝另外的指令覆盖自己时，必然破坏了自己的指令执行逻辑。所以，要错开范围。让分区的boot在600h执行，而它拷贝的操作系统boot将在7c00h执行。
- 跳转到61Dh，而起始位置为600h，所以跳到的是偏移1dh处，执行该位置的指令。而当前代码起始位置为7C00，说明7C1D处是一条指令。
- ~~（这里的分析结果说只有第一个盘才能设定成激活分区，和前面的硬盘引导多系统是否冲突呢？感觉有点晕了。。。）~~

### 硬盘逻辑锁

- 修改相对扇区号。修改MBR第2条指向EBR的记录为指向MBR，无效。修改EBR第1条指向自己扇区的记录，有效。
- 找EBR是通过起始磁头号、起始扇区号、起始柱面号完成的。

![](https://feishu.cn/file/VLWWbSI0uoRPeAxtcA1cp6canid)

# Dos下的病毒

## X86实模式寻址

- X86实模式下是分两级寻址，即段地址和段内偏移。一个段64k，正好是2字节表示。0001:1234这个地址，前面0001就是段地址，后面是段内偏移1234
- 用段和偏移两个来寻址

  - mov byte [es:1234];es中存储了段地址
  - jmp 0001:1234长跳到段0001段内偏移为1234处执行
  - 省略段地址，比如数据操作指令"mov byte [01], 0"、"Mov ax, [bp]" 这些寻址内存时都是相对DS数据段寄存器而言，所以我们程序一开始要设定DS，就方便了。为了方便，会将段寄存器CS（代码段寄存器），DS（数据段寄存器），ES（附加段寄存器），SS（堆栈段寄存器）设定为相同段。
- 所有指令的获取会用CS做段，IP只给出了段内偏移，**CPU会执行当前CS:IP指向的指令**。而push pop指令会对栈操作，栈的段地址就需要用SS给出，段内偏移由SP寄存器给出。所有涉及内存的操作在指令中没有包含段信息时，就会用DS的内容做段地址
- 在实模式下，**640k以内的内存都是可以访问和修改的**。当然，一些低端内存被分配给了bios，当dos启动后，又有一些内存被dos占用
- 总之，不会像保护模式下，经常会出现内存不可访问的错误。内存一直在那里，关键问题是你是否应该动那个奶酪。

## debug使用

- 用debug 打开被调试程序

  ![](https://feishu.cn/file/AZlIbyWycowEBExjNpMcmZVen0e)
- 查看反汇编指令

  - -u 不带地址：一屏一屏自动反汇编
  - -u 100h：查看当前CS下，偏移100h的反汇编代码
  - -u 20:300 ：从段20h，偏移300h处开始反汇编
- 运行到某条指令暂停执行

  - -g 段地址:偏移量
- 单步执行一条指令

  - -t即从当前ip指向位置执行一条指令
- 直接执行直到退出

  - -g
- 查看寄存器内容

  - -r 即查看整个寄存器的内容
- 修改寄存器内容

  - 输入-r 寄存器名字 回车
  - 接着输入寄存器的新值 回车
- 查看内存值

  - 用 -d 段内偏移 查看当前DS:段内偏移处内存的值
  - -d 段地址:偏移可查看指定段，指定偏移的内存内容，
- 修改内存值

  - -e 地址 xx yy zz…，这地址是被修改内存的地址，xx yy zz…是要修改的字节的16进制表示
- 直接用debug分析内存

  - 当我们没有被调试程序时，可以直接不跟加载的程序，**在命令行下只输入debug回车，启动debug**。这时，可以查看，修改内存，反汇编等。
- 汇编生成机器码

  - -a 地址 这样后续汇编的汇编指令所生成的机器码将放到“地址”处，如果没有写地址，则缺省放到100h处
  - 当撰写完毕，不输入新语句，直接回车就退出，且输入的语句被汇编到指定地址。
- 退出

  - q命令将退出debug

## .com文件格式

- 没有格式，就是机器码和数据的集合。
- 0\~100h处为程序头，包含命令行参数等内容。
- 文件整个加载到某个段的100h处，且100h处被认为必须是一条指令。
- 系统加载后，将ip指向100h处执行。

## 病毒寄生头部

### 实验1

**设计**

将virus.com粘贴到正常normal.com之前，那么执行时就先打印病毒的信息，再打印正常的串。

**结果**

只能打印I am virus，并没有正常指令。

**分析**

执行到virus.com的ret指令就返回了，normal.com加载到了内存但没有机会执行。

### 实验2

**设计**

为了避免ret返回，去掉virus.asm中的ret。

**结果**

virus.com也没有打印，整个cmd崩溃了。

**分析**

没有ret指令，执行完int 10，ip执行112，将I am virus串当成指令执行。说明数据和指令可以放在一起，且cpu没有能力区分数据和指令的区别。

![](https://feishu.cn/file/Kz6wbYUuso7UCRx4aCacJ0aMnGb)

**解决方案**

在int 10后增加一条jmp指令，跳过数据区I am virus，指向normal.com开始。

![](https://feishu.cn/file/KjQbbqbQHoX64PxGkZdcReR3ntc)

**结果**

没有打印hello，似乎将I am virus又打印了一次，而且没有打印全。

![](https://feishu.cn/file/IPnMb45x3o3FRVxgWLEc3KNXnsd)

**分析**

virus.com

![用-u 100查看virus.com的反汇编](https://feishu.cn/file/PVLAbnOblooUh4xghKFcs0Ggn0f)

执行完virus的int 10后跳转到11fh处，开始执行normal.com。

normal.com

![用-u 100查看normal.com的反汇编](https://feishu.cn/file/N8Dbb21VYoYJm8x9np0cLkYjntV)

normal中第一条赋值字串地址赋值的是113h，执行virus的jmp指令的第二个机器码0a处。0a 00 'I' ' ' 'a' 一共是5个字节，其中0a是换行，00非ascii码，“i a”正好与输出对应。

**错误的原因是**：程序中的地址信息都是直接编码到指令中，比如传递message字串的指令mov ax, message。编译时，因为org 100h说明程序将加载到100h，而汇编器根据程序布局的相对位置就能算出来“hello”字串在离头部相对偏移13h的地方，加上首部约定地址100h就是113h。所以mov ax, message就编码成mov ax, 113h。

但因为病毒感染占据了程序头部，所以normal.com的实际加载位置后移了，后移的就是virus.com的长度。此时依然用113访问内存，就出错了。

![](https://feishu.cn/file/VXVrbUiTyoOw0JxDw78coFvYnxh)

### 实验3

**设计**

为了纠正地址信息，一般要依靠重定位。这里采用一个取巧的做法，将normal.com拷贝到100h处。简单起见，将normal的大小存入virus的最后两字节。

![](https://feishu.cn/file/AKiGbIS24oTaP1x3olqcqCCqnDd)

**结果**

![](https://feishu.cn/file/TjfcbhsQroC4KnxOKtBcwMe1nQc)

再尝试感染系统的edit.com。结果在打印了I am virus后程序崩溃了，而且整个dos系统都崩溃了。

**分析**

拷贝edit.com的过程中，拷贝指令自身被覆盖了，导致拷贝失效，程序崩溃。

### 实验4

**设计**

为了拷贝代码本身不被覆盖，需要在拷贝前**先将这段拷贝代码本身拷贝到被感染程序后**。

![](https://feishu.cn/file/GayRbbdGOoHWkkxT3yscEwz7n5j)

**结果**

成功！

### 头部感染过程总结

![](https://feishu.cn/file/D3vHbuadyokoJpx2TR1cY0ntnUb)

```Shell
virus:
  virus code
  copy virus code to end of program
  copy normal code to head of program
  jmp normal
normal:
  normal code
```

## 病毒寄生尾部

### **设计**

如果将病毒插入到尾部，如何能先执行病毒代码呢？

答案是在正常代码中插入一条**jmp指令跳转到病毒代码，执行完病毒代码后再跳转回来**。但jmp指令覆盖了正常代码的头几字节，所以在覆盖前必须保存原来的字节。可以放到病毒代码的尾部，在跳转之前用尾部保存的内容恢复正常代码被覆盖的字节。

![](https://feishu.cn/file/Vsn8bYIoKoqhdTx9Ui6crcabnKc)

### **问题**

#### 加载偏差

病毒代码由于附着在尾部，希望加载地址和实际加载地址有偏差。所以需要得到加载的偏差。根据 **实际地址=加载偏差+希望地址** 计算。

![](https://feishu.cn/file/K84ObOweMoOaoMxIXIScGitBnue)

如何获得加载偏差？由于没有指令可以直接访问ip寄存器，只能借助重定位代码：

```Assembly language
call here           //调用call时，下一条指令的地址会被压栈
here:               //here的地址是编译时生成的，即预期地址
    pop ax          //取出栈顶的值，放到ax中，得到真实加载地址
    sub ax, here    //用here的地址减去ax的值，得到加载偏差
```

由于call指令会将**下一条指令的实际地址压栈**，pop指令将实际地址弹栈存入ax中，sub指令将实际地址ax与希望地址here的差存入ax，这就是加载偏差。

~~（为什么here中存的是希望地址？如果here中的地址与实际地址不同的话，call指令能成功跳到here吗？下面是网上找到一个例子，这里来看here似乎被替换成了实际地址啊？）~~

![](https://feishu.cn/file/LZBpbFjOMohBuxxc0sFc2Fj0nAc)

得到加载偏差后，就可以修正原来的地址了。

![](https://feishu.cn/file/Uf2zb5NVSoVbTNxwNg1cAW7wn3n)

#### jmp指令长度

jmp指令共3字节：E9 xx yy，其中xx和yy表示偏移量，以小端存储。

### 思路小结

1. 构造一个打印的正常代码normal.com。
2. 构造一个粘贴到尾部的病毒代码virus.com。
3. 用dos的拷贝命令将两个编译好的程序粘起来，将程序开始的3字节保存到2中构造的代码的某部分，然后将程序开始的3字节修改为jmp xxx（e9 xx xx），偏移量就是normal的大小-3。virus.com结束后，将还原程序开始的3字节，并jmp到程序开始，将执行权限还给normal.com。

## 逆插入感染

一部分病毒代码在原程序的头部，一部分在尾部，将整个原来的程序给包裹起来。

![](https://feishu.cn/file/BbCybzhIvo7STvxBzODckI6vnde)

![](https://feishu.cn/file/ZuvKbt5NsofL6SxEmbEcx8M1n2e)

![](https://feishu.cn/file/OhwybXr0Wo0w9JxGW9WcY9YQnId)

![](https://feishu.cn/file/IL7HbmBU3oGqccx3WKpcD5menUe)

- 头部打印字串的代码需要自定位。因为它本身在程序的中段，但感染时被拷贝到程序的头部，也就是说加载的位置和编译时约定的位置不同。

![](https://feishu.cn/file/IYxbbL6iToQLCexHpTOcq7L7n6g)

## 引导区病毒

### 概述

感染引导区，替换引导区原始的引导代码，从而获得执行。之后还原被修改的引导区，并将执行权限交给原来的引导代码，从而保持正常的工作

### 设计

![](https://feishu.cn/file/WmH6bGRR6oLOsPxwY54c0hjunT6)

![](https://feishu.cn/file/EBvybpflQoMeKpxZlAAcuvWUnBf)

### 磁盘接口

- 1 复位文件系统

  - xor ah, ah ; ah=0为磁盘复位
  - int 13h     ; 13h为磁盘中断

![](https://feishu.cn/file/J4QXbDNVmoHLsmxQnXOcDrJ7n8b)

### 绝对扇区号和磁头，道，道内扇区号的关系

![](https://feishu.cn/file/KSL3b4EvZo5zzQxGGQpcAbawnEd)

给定绝对扇区号，除以18（软盘一道有18个扇区），则余数+1是**道内扇区号**（道内扇区从1开始），商为总共的道数N（我称其为绝对道号）
不同头的相同道是连续存放的，假定磁头数目为m，则有N/m组磁道，也即对应的磁道号。软盘m=2，即N >>1是**磁道号**
对于软盘，有两个头，当N是奇数，N+1则是偶数，是该扇区所处绝对道，即对应头1。N是偶数则N+1是奇数，是扇区对应号，对应0头。N & 1则计算出软盘的**磁头号**（奇数 and 1为1，偶数 and 1为0）

### 问题

因为覆盖了整个扇区，包括引导记录，导致dos无法识别盘。引导记录中有磁盘相关的各种信息，比如fat有多少扇区，磁盘的介质类型。

### 修改

只要保留引导记录即可。我们的病毒代码可以只覆盖引导记录后面的部分，从红色箭头开始。

![](https://feishu.cn/file/XMX4bFZLfowJzfxQJ0vch1AJnmg)

![](https://feishu.cn/file/UpAjbYQAmo9r20xH34gcuk22nbf)

![](https://feishu.cn/file/UR4UbM9chobNrZxfAEzcQUsXnpc)

## 链式病毒

之前的病毒在每份被感染文件中都复制了一份病毒拷贝。有没有更精简的方式呢？

链式病毒只保留一份病毒拷贝，利用文件目录项，将受感染文件的头簇指向病毒。

![](https://feishu.cn/file/HV7FbbWiuomI7rxwHC4cZo3UnId)

![](https://feishu.cn/file/I6CgbQgRsoxxAWxEsNtcRteWn5d)

![](https://feishu.cn/file/JKxlb06njoGX4oxD6IMc5SqgnVf)

![](https://feishu.cn/file/OExObWLUroz4BNxjxnjc9JTonCg)

![](https://feishu.cn/file/EagTbgPgPo19iaxXh2icv6vtndc)

![](https://feishu.cn/file/WgyxbElYtoyWbFxJzUkcJKXEnvb)

![](https://feishu.cn/file/ELX6byKkToL0HQxlnWvc8J8tnre)

![](https://feishu.cn/file/Iok0bp5geo065vxslZbc1PBVnHh)

## 中断替换和驻留

### 中断向量表

![](https://feishu.cn/file/TQeybQLLaopg9qxDBvtcN31Cnse)

### 非驻留式中断向量修改

**驻留程序：**一直在内存中不退出（例如系统的中断处理程序要为所有程序服务，所以它的特点就是不退

出一直驻留在内存中）

我们的病毒为了获得执行，会修改中断处理程序的入口地址（即修改中断向量表）指向病毒提供的一段

程序，这样，只要调用相应的中断，就会去执行这段程序。但是，这段病毒程序必须也是驻留程序，否

则病毒结束后，内存回收，这段程序也不在了，导致中断向量表指向无效。**因此，在非驻留式的中断替**

**换中，我们还需要在病毒程序调用后恢复中断向量表**

![](https://feishu.cn/file/GNYBbIPsDoeDdQxSuj4cpdcbnrf)

![](https://feishu.cn/file/BjzCb2vMsoJ9fUxnojtcn8CAnqd)

![](https://feishu.cn/file/H0DnbP0JjozscMxurACcHfnrnSZ)

### 驻留式中断向量修改

![](https://feishu.cn/file/S7M4bJEZEoFSSlxkQE3cnNXknOf)

# Windows下的病毒

## 头插入

用copy命令将病毒代码和exe粘接起来，执行，但出现了错误提示：程序太大。

![](https://feishu.cn/file/M8AObhlMlorMZrx64GZcEr21nKh)

（等复习完后面感觉可以回过头来分析一下为啥会出现这样的提示）

## 尾插入

试验一下病毒代码是否被加载到内存。粘贴后使用od打开程序，查看是否有字串存在。发现test.exe中本来的hello world存在，但virus不存在，说明粘到尾部的代码没有被加载到内存。

## 保护模式内存管理

Dos的内存管理是实模式，可以随意改动系统的内存。

而Windows是工作在x86的保护模式。

- 每个进程都有自己独立的0\~4GB线性地址空间（高2GB内存分配给操作系统，无法直接修改）。
- 同时，内存又分为用户空间和内核空间，用户空间的代码无法直接访问内核空间内存。

这两层限制，让我们再无法随意修改内存了。

### 实验 每个进程有独立的空间

让一个程序运行两份进程，设定一个全局变量。观察当一个进程设定其全局变量gi时，另一个进程读gi，是否共享了一份拷贝。

结果发现另一个进程打印的还是0，说明两个进程的全局变量gi不是共享的。但是打印gi地址，发现两个gi的地址是相同的。为什么相同的地址会对应两份不同内存呢？

因为现在是**保护模式**，**机器码中的地址是逻辑地址，而非真正的物理地址**。（实模式下，机器码中的地址就是真实的物理地址）

## PE格式

- 在com中，约定了加载到100h处，汇编器借此确定出全局变量首址但在windows中，一个程序还可以加载不同的dll。它们的加载的地址不可能相同，否则会发生覆盖。所以执行程序有地方存储**约定的加载地址**。
- com约定加载的地方就是执行开始的地方，是指令。但是windows下需要在执行程序中**存储真正代码开始的地方**。
- 如果未加载到约定地址，而代码本身不是自定位代码，就需要重定位机制。比如**重定位表**。

这些导致了执行程序需要一种格式来描述信息。Windows下执行程序的格式叫PE格式。

![](https://feishu.cn/file/YgtIbms7loK3gGxCtzFcQxoxnug)

![这是PEView看到的一个PE格式exe文件](https://feishu.cn/file/TD4hbyRj6oKzC1x03DccCpSenpd)

### RVA与文件偏移

RVA是加载到内存后，**相对于整个PE文件首部的偏移量**。

文件偏移是在文件上离头部的偏移。

在**内存中的对齐策略和在文件中不同**，导致某段的RVA与文件偏移可能不同。

下图是RVA布局和文件布局的示意图，注意布局图中各个字段的含义（箭头指向）

![](https://feishu.cn/file/PewrbSqBTokoKxxqD1wc1QbVnQb)

### PE头部介绍

#### IMAGE_DOS_HEADER

![](https://feishu.cn/file/BaiLbLgokoY26ex5uhmcIZXRnZb)

该头部的第一个字段e_magic是'MZ'，用于标识PE文件格式。

最后一个字段e_lfanew就是从文件头部到NT头部的偏移量。

> NT头部处于dos头部后面，虽然dos头部长度确定，但是doshdr后有一小段代码，在环境不满足时执行，由编译器生成，长度不一。所以需要e_lfanew指示NT头部的偏移。

![](https://feishu.cn/file/PPTkbGoTTotYr7x2wsCczysMntd)

#### IMAGE_NT_HEADERS

![](https://feishu.cn/file/GQQObWZSRo9lNCxIvQtclIOknKg)

**Signature**

Signature字段头两个字节是'PE'，表明是PE格式的文件。

判断一个文件是否为PE格式：先判断文件头2字节是否为'MZ'，然后判断nt头部的signature是否为'PE'。

**IMAGE_FILE_HEADER**

![](https://feishu.cn/file/TtB8byk1ro36L2xo25vcSc57n9d)

**IMAGE_OPTIONAL_HEADER**

![](https://feishu.cn/file/GiHGb2tHNokxLKx1cLtccSbsn3f)

![](https://feishu.cn/file/DT2Gbnr0Oo3RSjxxrpmcF3VKnMg)

## 如何执行病毒

需要知道执行程序的入口代码地址是如何确定的。OptionHeader中AddressOfEntryPoint字段表示**入口离程序头部的偏移**。

### 修改入口地址

**思路**

用下面的机器码指令（eb 02 90 90)替代原来的指令。用OD启动修改后的执行程序，这时将执行的指令应该就是我们修改的指令。

**过程**

1. 查看AddressOfEntry为1690。
2. 由于1690是RVA，需要获取对应的文件偏移以便在文件中修改机器码。具体地，查看1690所属的段的起始RVA和文件偏移，若不同加上偏差即可。
3. 修改开始4字节，通过od启动，发现确实停在修改过的指令处。

![](https://feishu.cn/file/LfF3bPzaQoYZCLxLziVcIzbpnkg)

**疑问**

为何1690h最后对应到的指令地址是301690h？

option_header中另一个字段ImageBase，即程序约定加载地址。该地址加上入口点偏移，就是入口点的地址。这里 300000+1690=301690.

![](https://feishu.cn/file/OgjlbU8qrosC40x4Luic5dXGnyf)

### 修改入口点

**设计**

将AddressOfEntry修改成下一条指令。我们希望指向第一个nop，所以AddressOfEntry需要改为1692h。

**过程**

1. 查看AddressOfEntry的偏移为100h（此时还没有对齐的影响，100h就是文件偏移）。需要注意，这里的100h是AddressOfEntry字段的RVA，而1690h是入口点的RVA。

![](https://feishu.cn/file/UoeFb6xj1o1QrExjC2vcMyp3nBf)

1. 将100h处90 16修改为92 16。

这样，我们可以通过修改入口点，使它指向病毒。

## 如何将病毒加载到内存

之前的实验将代码粘到exe的后面，用od加载后并没有看到粘贴上的部分。猜测是有什么字段描述了有效部分有多长，而我们只是粘贴了代码，没有修改相关字段。

### PE描述文件大小的字段

1. 段头Section_Header中有两个字段描述了对应段的文件大小和加载到内存的大小。（两者可能不同，文件大小可以大于内存也可以小于内存，小于内存时，将在内存补0）

   - Virtual Size是段加载到内存后的大小，未对齐。
   - Size of Raw Data是段在**文件中的大小**，必须是FileAlign的整数倍。
   - 通常Size of Raw Data大于Virtual Size。
2. ImageSize整个程序包括所有头部**加载到内存后的大小**。整个字段在OptionHeader中，其大小是SectionAlign（内存对齐单位）的整数倍。

简而言之，总大小和每个段的大小都有相应的参数。

### 实验：手动增加代码到exe

1. 如果该段内存大小小于硬盘大小，我们就将指令加到多余的部分，然后修改Virtual Size字段为新大小，Size Of Raw Data不变。
2. 如果该段内存大小大于或等于硬盘大小，我们就将指令粘贴到段后，然后修改段内存大小Virtual Size，Size Of Raw Data字段为新大小。

#### 文件长度不变

磁盘大小为1000h，内存大小为e2ah，则可用空间为1d6h。而病毒代码4字节，所以可以插入到多余部分。

1. 查看段磁盘偏移为2a000，有效长度为e2ah，所以寄生文件的起始偏移为2ae2ah。修改此处代码为eb 02 90 90。
2. 修改virtualsize为e2eh，raw size不用修改。
3. reloc段起始RVA是2C000，实际长度为e2eh。按SecitonAlign对齐，为2D000h，而Imagesize原值就为2D000h，不需要修改。
4. 修改入口点为2ce2ah。

#### 文件长度变大

如何让寄生代码大于末段的空闲部分？可以让jmp指令跳到原文件大小后，再将两个nop移动到这个位置。

![](https://feishu.cn/file/GjLsbZYDqogoXCxDWDucddQRnJe)

1. 在reloc段原virtualsize后添加jmp指令e9 xx xx xx xx。（注意为4字节）
2. 在reloc段raw size后添加两个nop。
3. 修改reloc段头的raw size，加一个filealign。
4. 修改reloc段头的virtual size为原rawsize+2。
5. 修改OptionHeader的imagesize=（reloc起始RVA+新virtualsize）/sectionAlign上取整。
6. 在nop后增加1000-2个字节为新对齐部分。
7. 修改入口点。

### 返回原始程序

在寄生代码最后加入一条5字节的jmp指令，让他跳回原来入口点所指指令。

![](https://feishu.cn/file/IqPObcX6BoQ8grxOUE5cQV3rncb)

jmp指令偏移量=原入口点地址-jmp指令下条指令的RVA

jmp指令下条指令的RVA=reloc的RVA+reloc的virtualsize+4+5

经过上面的步骤，已经可以执行完病毒后跳回原入口点。并且程序按原逻辑打印字串。但是OD会检查出入口点在代码区外。

![](https://feishu.cn/file/UOUqb9iUroxqVvxJXk4c0tPnnce)

## 入口点模糊

为了解决入口点不在代码段的问题，有以下简单的解决办法。

1. 感染代码段，附着在其尾部，让入口点处于代码段。
2. 不修改入口点，但将入口点所在的指令替换成一条jmp指令，跳往寄生代码。

### 感染代码段

**缺陷：**真正的入口一般都在代码段的前部，但我们感染的是尾部，这样**入口点太靠代码段的后部**，会被一些软件检查出来。

代码区往往不是最后段，如果增加段长，后续段都要修改RVA，文件偏移等字段。为了简化，只探讨感染代码小于对齐字节的情况。

### 替换入口指令

感染时，先将原入口5字节保存，替换成jmp跳到寄生代码。病毒执行后，将入口5字节还原，然后跳回到原入口。

![](https://feishu.cn/file/N1OGbbxFkoFvcEx8TE1cUActnBb)

#### 病毒代码的关键数据结构

因为要恢复入口原代码的5字节。所以病毒数据区必须保留原入口绝对地址 和 入口5字节的原值，共9字节。

考虑到在win7和vs上，系统和编译器使得exe本身也可以随机加载（即不会加载到约定地址，基址imagebase）。因此，要修改入口5字节，必须知道入口的实际地址，所以这里需要重定位。我们借鉴dos病毒的做法，在数据区保留了按约定地址加载时，病毒数据区的约定首址，这样执行时用自定位代码获取病毒数据区实际首址并和保留的约定首址相减即可获得偏移，偏移再加上保留在数据区的入口绝对地址就是入口的实际地址了。共4字节。

如此数据区占13字节。

#### 测试

![](https://feishu.cn/file/ACetb16ERoUJ9XxK2lCchwrZnAd)

为什么这段内存不能设定？3种可能：

1. 内核区地址，用户区搞不定。
2. 该线性地址其实没有物理内存对应，是无效地址。
3. 该内存只读不可写。

首先，这个地址301690h并非内核区地址（小于2GB）。

其次，启用内存观察窗体来看看这段内存是否有物理内存对应。发现是有内容的，并非无效地址。

所以，只可能是这段内存只读不可写。查看内存窗体也证实了这一点。

![](https://feishu.cn/file/P6Pybu0uGodY8GxXMZWctruwnve)

#### 改正办法

1. 调用virtualprotect可以修改内存属性，修改成可写即可，但我们不知道函数怎么在病毒里调用啊。
2. 不修改它，感染时将覆盖的整条指令（不是仅仅jmp所占的5字节）拷贝到病毒中执行后，再跳到被覆盖指令的后一条。可我们不知道如何用代码获取一个机器指令的长度，这更狠，我们需要反汇编器。
3. 系统怎么知道要将该内存弄成只读？是因为它是代码还是什么？观察段头是最好的选择，那里是段的相关说明。

**修改段头属性**

characteristics为60000020

![](https://feishu.cn/file/FY7Xb8potoM6YuxMc8ocPqjfnAf)

.data段可能有写属性，查看后发现80000000h代表写。

![](https://feishu.cn/file/PipDbVXscohbl1xwWTVcll0znhc)

所以只需要将characteristics = characteristics | 80000000h即可。

可惜即使没有修改入口点，而是修改入口代码本身，还是被卡巴斯基检测到了。

## 让病毒弹出对话框

### 弹出对话框的代码

先使用c语言写一个，然后查看其汇编代码。

![](https://feishu.cn/file/GyOVb5mDNoqPpVxxmVNcDI4RnJg)

![](https://feishu.cn/file/MnJRblpRVonBLGxQX5Xcpxntnyd)

- 如何拿到"test"的地址？使用自定位代码：call后再pop，eax就存储了"test"的地址。

![](https://feishu.cn/file/Poo6brObjo2ypZxY3zMcgJoRnnd)

- call指令跳转到内存0032a3ac中存入的地址，查看后为775fea71h，是MessageBox函数的入口地址。但它是被谁放入内存0032a2ac中的？

![](https://feishu.cn/file/Y3yCbh4PMoLyGZxY5l5cTUdVn4f)

### 系统如何提供API

操作系统通过动态链接库来对外提供API。

![](https://feishu.cn/file/USYwbTKmjok0k6xcaIJczo5Mnrg)

### 如何获取API的入口地址

病毒无法借助操作系统获取函数入口地址，可以采取以下几种办法：

1. 找到提供这个函数的dll的加载基址。
2. 理解dll的导出表机制（函数名->函数入口地址），并完成这个逻辑。
3. 取巧的办法：一个系统中，进程加载的所有系统dll基址相同。

#### 利用基址相同

在C写的感染程序中获取MessageBox的首址，然后将它写入病毒的数据区。

做3处修改，但都位于GetCode函数中。

1. 在病毒汇编的数据区中加3个字段，存储MessageBox的地址，“test”和“hello”串
2. 在汇编中添加调用MessageBox的代码
3. 在GetCode中添加C代码初始化1步分配的数据区

感染Notepad.exe一切正常，但感染test.exe失败。原因是test.exe是控制台程序，没有加载user32.exe。在OptionHeader的subsystem字段也揭示了这一点。

![](https://feishu.cn/file/Cc83buXWOoR8TfxPyO9cyq0Wnzg)

#### 获取kernel32基址

利用PEB结构查找

PEB指的是进程环境块（Process Environment Block），用于存储进程状态信息和进程所需的各种数据。

![](https://feishu.cn/file/Wjh3bjbMco2j6Rxfg6jcCq9WnRd)

![](https://feishu.cn/file/E2O9bWPcWoX7WoxGy8TcGfnwnmg)

![](https://feishu.cn/file/KETub9wXloelE8xHBopczdj4nze)

![](https://feishu.cn/file/VviIbktssofy3yx4qL3c86RMnPb)

#### 导出表

找到user32.dll的基址后，我们必须解析dll的导出表，获取MessageBox的入口。

导出表是dll对外暴露函数地址的机制，有用函数名暴露，也有用序号暴露的，二者并非一一对应。

**序号查找**

序号查找速度快。假设序号从n开始，那么第m号函数的地址就是funcEntryTb+(m-n)\*4。

**函数名查找**

一个一个函数名字串比较，找到相同的串。

**二者的结合**

![](https://feishu.cn/file/Pvzwbwel5oTyT9xTa3tcu1ltngh)

- 为什么要有函数名指针表？函数名长度不一，而函数名指针一条4字节对齐，遍历的时候更方便。
- 为什么要有序号表？因为有些函数可能没有通过函数名暴露，所以函数名表的下标与函数地址表的下表不是一一对应的。
- 按序号查找的步骤： m

  1. i=函数序号-序号的最小值
  2. 在函数地址表中找到索引i的项
- 按函数名查找的步骤：以上算法所有用RVA换算实际地址的地方，就用实际加载基址+rva即可。

  1. 从dll加载的实际基址获取OptionHeader，从其的data directoies第一项找到导出表入口RVA
  2. 从表头获取Number of names获取循环次数，在循环中查找函数名称指针表比对每项RVA指向的字串是否为要寻找的。注意名字指针表1项4字节
  3. 如果找到，记下此时函数名称指针表项的索引I
  4. 用I做索引在序号表中找到对应项，其内容为n（注意：序号表一项2字节）
  5. 以n为索引在函数地址表中找到函数的RVA，加上加载基址即为函数入口。（注意：地址表每项长4字节）

用上面的算法查找MessageBox，找不到。发现函数名为MessageBoxA。

## Patch指令，模糊入口点

 问题：

1. 如何确定这是一条指令？
2. 如何确定指令从哪里开始？

核心：

1. 找到一条指令，并知道其起始边界。
2. 最好这条指令必然执行。
3. 这条指令较复杂，避免有太多匹配。

思路：

![](https://feishu.cn/file/YSYFbtqPVoYgejxEOQmc0zG2nUh)

### dll导出函数的调用

函数调用一般采用call相对偏移e8 xx xx xx xx。

**为什么采用相对偏移**？

避免加载地址和约定地址不吻合带来的影响。

**相对偏移的局限？**

Call 相对偏移只能运用到同一个模块中（dll，exe），如果跨越了dll，exe调用dll的函数时，并不知道dll会加载到哪里，不可能事先算出转跳偏移。因此编译器和系统协助，利用导入表机制完成了这个工作。

![](https://feishu.cn/file/RBvjb9Po7owsKBxsTKPc8sUJnOb)

#### 导入表

![](https://feishu.cn/file/GeA5bQ3oJof7V4xCr49caHEGnNd)

**IAT初始化算法：**

1. 从导入表目录获取IMAGE_IMPORT_DESCRIPTOR表入口，假定有3项，每项代表一个被引用的dll，从其中dll名RVA段可获取dll名，下面就引入此dll。
2. 系统遍历每个IAT（如果有INT则判断INT，当预先绑定时，只能遍历INT），比如第2项，其中的整数是IMAGE_IMPORT_BY_NAME项的RVA。
3. 找到该项，后跳2字节，其后为函数名串，以\0结尾。获取到该函数名后，通过对应dll导出表找到相关函数地址。然后将其放入IAT第2项。
4. 如此遍历IAT，将所有项都填入对应函数入口地址
5. 遍历IMAGE_IMPORT_DESCRIPTOR表，将所有dll都做2\~4步处理。

![](https://feishu.cn/file/BU4ebVdNFo0vHFx0OTSco8qsntb)

![](https://feishu.cn/file/ZEjEb8F4MoAoS3xPWUXcJTqxnFg)

![](https://feishu.cn/file/Wmymbc3F5oXeG3xQP0QcZPkMnVg)

![](https://feishu.cn/file/Lgc2beZb2oUVbHx38dOc7pwRnwd)

导入表使用指令

- ff 15 xx xx xx xx call指令
- ff 25 xx xx xx xx jmp指令

### 导入表调用指令patch感染

思路：找到调用API A的call和jmp指令，然后

1. 假定我们对调用某个函数A的call和jmp感兴趣，查找A的导入表项的地址xx xx xx xx
2. 查找代码段ff 15 xx xx xx xx(call [])和ff 25 xx xx xx xx(jmp [])。修改为e8 yy yy yy yy 90（call 偏移，nop）或e9 yy yy yy yy（jmp 偏移），**虽然找到的指令不能百分百保证是调用A的指令，但基本没问题，病毒嘛，又不是正常程序**

**问题：**

1. 为什么call []patch成call偏移，jmp[]改成jmp 偏移，不都改成jmp或call？
2. 为什么e8 yy yy yy yy后要加90？不加有问题么？
3. e9 yy yy yy yy后可以不管？

![](https://feishu.cn/file/QF8Lbju6Soc2clxsvuKc7nGKnue)

![](https://feishu.cn/file/JkFgbob7CoFlXgx4uquczBy2n0e)

### BSS

当感染目录实验\win病毒\程序寄生\14导入表调用指令patch病毒-改进 下的button_edit_nonrelc_dep.exe时，程序连对话框都没有弹出就死了。

![](https://feishu.cn/file/I9tMbHt7ZoMFKvxN61Jc1sURn6g)

![](https://feishu.cn/file/EWfRb0mgEocCKIxyyMicJ3N3nic)

![](https://feishu.cn/file/LnVDboQNWoS6MnxwmP6cXNfFnrb)

### 数据执行保护

这次的错误是执行了我们修改的call指令到病毒首部，就出内存违规错误。此时，在要转跳到第地方确实是正确的指令。

1. 让数据段内存变可执行。
2. 关闭DEP。

### 程序重定位

当感染实验\win病毒\程序寄生\16导入表调用指令patch病毒-bss_depfix\button_edit_reloc_dep.exe时，程序又飞了，这次也是没有弹出MessageBox

这意味着程序可能又没有被转跳到病毒（毕竟前一个修改已经解决了转跳的问题）。

对比od和ultraedit发现，e8 36 13 02 00 90指令在加载时被修改了。

为什么指令会被修改？

![](https://feishu.cn/file/S9xEbSqKVolHPgxkNGUcOlDAnSh)

![](https://feishu.cn/file/QncSbsOpmoAghZx0VdBcJRzDnjg)

![](https://feishu.cn/file/GsQcblgYwoJ1v7x7kxYcnNxxnqd)

![](https://feishu.cn/file/CC5zbbfCwoiSolx6fkncKmcnnWb)

所以只需要让exe重定位项失效，或删除这些被patch指令的重定位项即可。

#### 修改DLLCharacteristic

![](https://feishu.cn/file/FSPObdY92oRNVnxGbs7clcYqnjg)

#### 去掉指向被patch指令的重定位项

![](https://feishu.cn/file/EoSXbyajzon7TSxaGyaceK6wnad)

## 导入表替换感染

![](https://feishu.cn/file/BMmmbtEk3oRAfixhDdncYdBMn2g)

## 入口点模糊之RTL感染

![](https://feishu.cn/file/UTd5b89qPojLbjxR0VCc3BpPnMd)

可以尝试寻找CRT初始化代码的特征码。地址部分会变，不应该作为特征值。

### 判断一个数是否为地址

![](https://feishu.cn/file/TMiHbq9pSomHqex3RE4cMxnzncg)

![](https://feishu.cn/file/Re0nb6xexoRuY2xDJqJcbyRanlh)

![](https://feishu.cn/file/U3ejb6QdMoR6aixrvQacIl6rnCd)

![](https://feishu.cn/file/UZxjbXFtdopEsjxP4encLMcpnwd)

![](https://feishu.cn/file/PwBPbGf7Io8vMGxeLRzc1AL2nGg)

## 入口点模糊之随机插入

![](https://feishu.cn/file/IY8cbzbi0oCaPdxGK7nc1kxSnih)

## 文件长度不变的寄生

![](https://feishu.cn/file/GoA6bU9LBoA6JhxX43AcCbH5nve)

# 病毒检测

![](https://feishu.cn/file/JfVkbHNaToucJuxR6tWc87yPn6S)

## 病毒防治技术的四个方面

- 病毒预防
- 病毒检测
- 病毒消除
- 病毒免疫

还有提到主动内核技术和自动解压缩技术

![](https://feishu.cn/file/CiJZbIk01oBDhuxsXOZcEpRTnJb)

![](https://feishu.cn/file/EfAzb7Jpvo32d1xEgZLc9udUn9d)

## 计算机病毒防范的概念

![](https://feishu.cn/file/BbQdbd4wVoTf6JxZjSBcnSPbn0g)

![](https://feishu.cn/file/UUoTb4dRyoV0XQxoXfXcfaRmnyd)

### 防范的一般措施

- 勤备份
- 严防守

### 检测的方法

- 手工检测
- 自动检测

![](https://feishu.cn/file/PzxVbpg2FoKiLPxdf4nc6E1zn0b)

## 计算机病毒的诊断方法及其原理

## 比较法

![](https://feishu.cn/file/ORMNbVgbeoLgVExFOXpcr9B8nC6)

## **校验和法**

![](https://feishu.cn/file/QaqZb2R8Foioo8x1W3IcF96rnAc)

省流：计算完校验和了之后比较变没变

## **扫描法**

![](https://feishu.cn/file/DLfFbvwbVoLHdaxZz9mctRybnac)

## **行为监测法**

![](https://feishu.cn/file/M7UYbMmJPo4VsBxkBgrcPp9InVd)

晶哥：你们病毒的行为都很《罕见》，抓走！（玩梗

### 感染实验法

![](https://feishu.cn/file/BjJubi3BHoHDzMxbGBGckiO3nEh)

晶格：收网！

> **感染实验**，运行可疑程序，再运行一些确切不带毒的正常程序，观察这些正常程序的长度和校验和，如果发现正常程序起了变化，就可断言系统中存在病毒。**检测未知引导型**病毒，首先有未被感染的引导区，然后运行可疑文件，重复多次后，将实验盘里的引导区与干净的引导区比较，如果不同，则认为引导区被感染。同理，**检测未知文件型病毒**，首先有一批干净的文件，然后运行可疑文件，重复多次后，将实验盘里的文件与干净的文件比较，如果不同，则认为文件被感染。**这种方法与比较法很相似**。不同在于做比较法时，分析人员手上有了被感染的文件/引导区/内存和干净的文件/引导区/内存。而做实验感染法时，分析人员手上是可疑病毒样本和干净的文件/引导区。

### 软件模拟法

![](https://feishu.cn/file/L6JPb87h7oTLaMxQOxtchxbdnBI)

晶格：互联网（虚拟机）上你继续说，我在套你话

### 分析法

![](https://feishu.cn/file/AqzzbKbELodaCJxtpImcqYimnuh)

病毒领域大神！！！

## 启发式代码扫描技术

![](https://feishu.cn/file/BoH3byLRgoSsVcxKRZQcldr9nPc)

![](https://feishu.cn/file/TrPmbLWYSo2erhxrEMFcM4SVnPV)

![](https://feishu.cn/file/A4STbtlg7o39cXxZ4DPcUKzln8b)

![](https://feishu.cn/file/QiSSb8HQFo359cxM0lTcAbdAnTc)

你也两个结合是吧（

![](https://feishu.cn/file/Ac1xbcMfoo8F4sx8n4DcoXyfn9a)

## 虚拟机查毒法（就是前面的软件模拟法）

![](https://feishu.cn/file/IBxYbi8QWodGqdxYFwScgv28nPz)

![](https://feishu.cn/file/ITz6b4PHFo2PvTxKOVDcHRVvnuc)

#### 单步执行法的优缺点

![](https://feishu.cn/file/FNo6bX44kodNhKxoC0acUsWangf)

#### 虚拟执行法的优缺点

优：

![](https://feishu.cn/file/TNRdbWUbFosfv9xSS47cfUvmnwg)

缺：

![](https://feishu.cn/file/C4REbKYa6o28SCxg2WxcOaP2nVf)

![](https://feishu.cn/file/Sp0XboMFNoNmjBxuUM7c4gfmn4e)

反虚拟机技术：

![](https://feishu.cn/file/Z0f2b0BZzo7gMdx5vsUcJCgOnvb)

## 监控病毒

![](https://feishu.cn/file/QPtObTx5LoXln1xS3IfcuYYtnQl)

![](https://feishu.cn/file/GAYkbzF5jo5y3LxEgGxcQdJQnag)

## 清除病毒的方法

呕，这要真的考得死人吧

![](https://feishu.cn/file/EevObEjHao64JVxwWf7c4oTQnob)

![](https://feishu.cn/file/PeRob9ANEoFrmZx9kLHcSM8anye)

![](https://feishu.cn/file/TEQ5bWjqdoBo91xAdOucMH8Rnmd)

![](https://feishu.cn/file/Y6ykbYsv2oFzz1x84ZPcK1I9nJe)

![](https://feishu.cn/file/CG8BbQDOXoWAcBxrezockC6ZnQe)

![](https://feishu.cn/file/MHiHb6uOGoIgv3xcOMBc7jSPnqg)

![](https://feishu.cn/file/K9THbbtO8oXzSnxn9kQcOcfQnAf)

## 病毒免疫技术

![](https://feishu.cn/file/UZWRbZgdaotwI1x9hPocZ3eznyg)

![](https://feishu.cn/file/DsbJbz8fCoLMonxZQjQcnuySnsg)

![](https://feishu.cn/file/CW4nbse8Fo2FM2xBrmCcmkhznvh)

![](https://feishu.cn/file/HMrcbrS0KocQrPxmDCkcJyuEn1f)

## 思考题

感觉第六章也有可能直接考作业题里的内容？（晕，mark一下

![](https://feishu.cn/file/TOq8bvNbSoKxtIxxnMscOzkmnzc)

上面都有，但有点长

---

# 奇怪细节（随便看看）

（零碎玩意，鬼知道考不考，是不是直接考，看着办）

卷标：0x28,目录0x10,文件0x20

e5和00代表删除

FAT32有两个字段表示首簇号，高两字节存储在记录项的0x14\~15处，低2字节存储在0x1A \~1B处，

mbr/ebr 结束标识55 AA

FAT32最高半字节是0，而不是F，即：0x0FFFFFFF

MBR的这段代码会被加载到7C00，复制引导区到的地方是区引导扇区到 0000:7c00 ，会覆盖，所有要拷贝自己

DOS JMP是3字节,WIN 5

坏簇为 FF7

驻留中断Int 27h

链式病毒真实起始扇区号写到目录项第13个字节

最喜欢的汇编环节： 间接跳转 FF 15 xx xx xx xx或 FF 25 xx xx xx xx   call/jump

而e9 xx xx是偏移跳转

# 神必内容（课堂测验）

![](https://feishu.cn/file/RUa8bJybLoDhkCx5ngUcauIAnng)

# 引流

看到这你已经全部看完了。如果你看完还觉得好的话，如果对后续分布式等科目（还在咕咕）的内容感兴趣/有建议/想添砖加瓦，可以联系等人参与制作，或

# 可能有用的文件
