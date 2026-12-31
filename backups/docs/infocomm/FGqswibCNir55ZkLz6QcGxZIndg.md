---
title: 人工智能基础
id: FGqswibCNir55ZkLz6QcGxZIndg
college: infocomm
collegeName: 信通学院
wikiUrl: "https://my.feishu.cn/wiki/FGqswibCNir55ZkLz6QcGxZIndg"
objToken: LIO3dftPGoI1JDxLUrEcm2nDnue
objType: docx
source: catalog
---

> 🏆 [**更多复习文档在这里～**](https://uestc.feishu.cn/docx/D4s9d3FudokrdCxR9hcciRG4nZy?from=from_copylink)

> 💡 **考试时间：**2026 年 6 月 23 日 9：30-11：30
> **PC 端右上角···点击演示模式观看更佳**
> **倒计时：**                                         👇 👇 👇 👇 👇 👇 👇

# 一、考试试卷结构

## 1、试卷结构

*考试可使用无存储功能的简易计算器（闭卷、120min）*

**一、填空题**：18 空，每空 2 分，**共 36 分**。

**二、简述题**：2 题，10+12、11+11，**共 22 分**。

**三、计算题**：4 题，12+10+10+10，考察①聚类分析（**分级聚类法，K 均值聚类法，密度峰值聚类法**）、②线性判别（**线性判别函数，Fisher 线性判别，支持向量机，自适应增强 Adaboost**）、③统计判别（**最小错误率判别准则，最小风险判别准则；最大似然估计，Parzen 窗函数估计法，*K* 近邻估计法**）、④深度学习（**卷积神经网络**），**共 42 分**。

**复习建议：根据大纲、本文档结合课本进行全方面复习。**

## 2、成绩构成

![](https://feishu.cn/file/Rc3hbxpC8o9IenxwpuIczsP5nke)

# 二、课程内容知识

## 第一章：人工智能概述

### 1、什么是人工智能？

24真题：...延伸和扩展...2

人工智能（Artificial Intelligence，AI）是研究、开发用于模拟、延伸和扩展人类智能的理论、方法、技术及应用系统的一门新的技术！科学，其内涵外延涉及多个交叉学科。

### 2、**人类学习大概包括的现象？**

◼ 对语言、文字的认知与识别 。

◼ 对图像、场景、自然物体的认知与识别 。

◼ 对规则的学习与掌握。

◼ 对复杂事物的推理与判断能力。

### 3、机器学习的最终目的？定义？最基本的做法？与传统的为解决特定任务、硬编码的软件程序不同之处？

①使得计算机拥有和人类一样的学习能力。

②使计算机在没有明确人工编程指导的情况下进行自我学习。

③使用算法来解析数据，然后对真实世界中的事件做出决策和预测。

④用大量的数据来“训练”，通过各种算法从数据中学习如何完成任务。

### 4、基本的定义和术语

为了方便理解，我们以银杏叶和枫叶的分类为例进行举例说明：

• **样本（Sample）：**用于学习或评估的数据实例，如图像数据、文本数据和音频数据。在我们的例子中，一个样本可以指的是一幅银杏叶图像；

• **训练样本（Training Sample）**：用于训练学习模型的样本。训练样本组成的集合称为训练集（Training Set）；

• **验证样本（Validation Sample）**：用于验证学习性能的样本， 与训练集无交集。验证样本被用于训练过程，但不参与训练，在训练过程中承担着检验模型当前训练性能的作用。验证样本组成的集合称为验证集。

• **测试样本（Test Sample）**：用于评价训练模型性能的样本。测试样本与训练和验证数据是分开的，仅在测试时使用。对比预测标签与真实标签的差异，进而衡量模型的优劣。测试样本的集合称为测试集；

• **特征（Feature）**：从样本中提取的与样本相关联的一组属性，用于表示该样本。通常特征表示为矢量。对于树叶的图像来说，相关特征可以表示为一个包括树叶的颜色、形状等不同属性的矢量；

• **标签（Label）**：分配给样本的值或类别，可以理解为“样本的名字”。 在分类问题中，每一个样本将分配对应的类别标签。例如，在我们的树叶分类问题中“银杏叶”、“枫叶”即为不同的类别标签。

• **参数（Parameter）**：从样本到标签可以理解为映射过程，对应于映射函数。映射函数中的参数决定了将样本点从样本空间映射至特征空间的方式，也被称为权值。映射模型学习过程即是获取映射函数参数的过程；

• **模型（Model）**：映射函数及其对应参数的集合被称为模型，在机器学习中也被称为学习器（Learner）或网络（Networks）。

• **分类（Classification）、回归（Regression）**：若预测器输出值是离散值，则将其称为分类。若预测的值是连续值，则将其称为回归。

### 5、三种典型的机器学习方式

![](https://feishu.cn/file/LtAgbGUAio33lbxjQMKcYAegndb)

#### （1）有监督学习（Supervised Learning）

#### （2）半监督学习（Semi-Supervised Learning）

#### （3）无监督学习（Unsupervised Learning）

![](https://feishu.cn/file/Ura3bTnvgolQDOxa3b3c0btwnef)

![](https://feishu.cn/file/Jz4abPS4koO9D1xmqWrccNYmnvc)

### 6、本章真题

24真题：标签数据、聚类->无监督学习 4分

![](https://feishu.cn/file/Gk6Fb3Gynoew8zxWNWvcZaL0nMd)

![](https://feishu.cn/file/KDH8bFS3Wof49cxvpw2cCx8Onlh)

## 第二章：无监督聚类

### *1、聚类分析相关概念⭐*

#### （1）聚类分析的基本概念

• **前提**：给定无标记样本，不含类别信息（unlabelled samples） 。

• **目的**：希望寻找数据中是否存在自然的聚类。

• 什么是聚类： “*A set of entities which are alike； entities from different clusters are not alike.***”**

• 应用： 图像分割， 感知聚类， 文档/图像检索， 数据降维。

#### （2）聚类与分类的区别

![](https://feishu.cn/file/W3idbU7Tfoyb2MxeIEJc8rdMnCg)

#### （3）聚类的概念

##### （一）相似性和距离聚类

###### ①聚类任务

对一批没有标出类别的模式样本集，按照样本之间的相似程度分类，相似的归为一类，不相似的归为另一类，这种分类称为聚类，也称为无监督分类。

###### ②特征空间

整个模式样本集合的特征向量可以看成特征空间的一些点，点之间的距离函数可以作为模式相似性的度量，并作为模式的分类依据。

###### ③相似性

模式之间具有一定的相似性，这既表现在实物的显著特征上，也表现在经过抽象以后特征空间内的特征向量的分布状态上。

###### ④相似性的测量依据

把整个模式样本集的特征向量看成是分布在特征空间中的一些点，点与点之间的距离即可作为模式相似性的测量依据。

**注意：**聚类分析是按不同对象之间的差异，根据距离函数的规律（大小）进行模式分类的。

###### ⑤聚类分析的有效性

聚类分析方法是否有效，与模式特征向量的分布形式有很大关系。

• 可分性好： 若向量点的分布是一群一群的，同一群样本密集（距离很近），不同群样本距离很远，则很容易聚类；

• 可分性差： 若样本集的向量分布聚成一团，不同群的样本混在一起，则很难分类；

• 如何选择特征？对具体对象做聚类分析的关键是选取合适的特征。特征选取得好，向量分布容易区分，选取得不好，向量分布很难分开。

![](https://feishu.cn/file/L7nUbOCjhoIkolxssqWcuhaun7f)

##### **（二） 特征分量个数（特征选择的维数）**

***是否特征越多越好？***

• 如果特征空间的维数较多，也就是表征模式的特征向量的维数较多，也*就是特征选取较多，这都会增加以距离作为聚类分类的工作量。*

• 因此我们在特征提取的过程中应该根据模式的具体特点，尽量合理的抽取较好反映模式典型的特征。

• [降维方法] **……**

##### **（三） 特征的表示**

###### 1、数值表示

![](https://feishu.cn/file/DpqzbfpmMoulyUxXi1fceqTEnog)

###### 2、量纲选择

![](https://feishu.cn/file/AH4sb3xVNoZF1bx4ttRciDMwngg)

### *2、特征相似性的测度和聚类准则⭐*

#### （1）**相似性的测度**

#####   （一） 欧氏距离

![](https://feishu.cn/file/M452boSQWoDi7wxcNRWcaHLCnyg)

![](https://feishu.cn/file/ZgE6bXR1CoYZVixnNnKcEco0nwn)

**注意物理量纲一致。**

#####   （二） 马氏距离

![](https://feishu.cn/file/SJ2GbWFd6ocMGnxgaXncD0xunVf)

协方差矩阵求法:  https://m. elecfans.com/article/594693.html

##### （三）  闵可夫斯基距离（Minkowski Distance）c

![](https://feishu.cn/file/SjPMbc2TRonNXYxmbKLcMMWonMd)

#####   （四）  角度相似性函数

![](https://feishu.cn/file/KeN3bHQn8o1E0Bx31GUczrdUnic)

#####   （五）  Tanimoto 测度（二值）

24真题：填空题、计算两向量之间的Tanimoto测度，2分

![](https://feishu.cn/file/GD52b9xJ7oYjIWx8VMZcNi7onHb)

#####   （六）  汉明距离（Hamming Distance）

24真题：填空题、计算两向量间的汉明距离，2分

![](https://feishu.cn/file/JJiTbtC4dofvg5xkaHRcejhEnYb)

#### （2）聚类准则的确定方法

##### （一）依据

      **·** 由于聚类是将样本进行分类以使类别间可分离性为最大，因此聚类准则应是反映类别间相似性或分离性的函数；,

– 由于类别是由一个个样本组成的，因此一般来说类别的可分离性和样本的可分离性是直接相关的；

– 可以定义聚类准则函数为模式样本集{x}和模式类别{Sj， j=1，2，…，c}的函数，从而使聚类分析转化为寻找准则函数极值的最优化问题。

##### （二）**试探方法**

      **·** 依据经验选择测度和阈值来判别分类，并可以选择一定的训练样本来检验测度和阈值的可靠程度。

      **·** 凭直观感觉，针对实际问题定义一种相似性测度的阈值，然后按最近邻规则指定某些模式样本属于某一个聚类类别。

      **·** 例如对欧氏距离，它反映了样本间的近邻性，但将一个样本分到不同类别中的哪一个时，还必须规定一个距离测度的阈值作为聚类的判别准则

##### （三）优化准则法

![](https://feishu.cn/file/JIBabp1jPoOFzjxTbGics32Fn0e)

### *3、系统（分级）聚类法⭐*

#### （1）可分级方法

##### **1.算法步骤**

 **· 根据类内或者类间相似度测量，依次合并（或分离）**

![](https://feishu.cn/file/NpK3bBIx5oRHCnxAGyRcyG6sn8b)

##### 2.可分级聚类系统树图表示

![](https://feishu.cn/file/XMijb9yMDorlWkx3XOXcr7gOnjm)

#### （2）类间距离

##### **最近邻域**

![](https://feishu.cn/file/Q4KtbnXfCotUHxxH8Vsc5twLnxb)

##### **最远邻域**

![](https://feishu.cn/file/O4UObCa6ao9CO7xqypSc1eZlnxf)

##### **平均邻域**

![](https://feishu.cn/file/Jodrb9oopoyIwGxYiG3cfqC3nZf)

##### 选择哪种距离？

 **·**依赖于我们对数据的了解；

 **·**对于紧凑聚类， dmean 通常是比较好的选择；

 **·**如果聚类是紧凑并且可分性好， 所有距离类型都可取得较好效果。

#### （3）停止条件

##### 知道理想聚类数 k

比如 k=2

##### 选取最大允许的类内距离门限

比如 if min（𝑑（𝐶𝑖， 𝐶𝑗）） ≥ 𝑇， then stop

##### 相对门限

比如 𝑑（𝑘） = min（𝑑（𝐶𝑖， 𝐶𝑗）） at level k， stop if

        𝑑(𝑘) > 𝑎 𝑑(𝑘 − 1)

（类内距离突然增加）

#### （4）例题

![](https://feishu.cn/file/LwANbnWkJondCSxIqh8cJ85Tnhb)

![](https://feishu.cn/file/PAvebCXS2o5cQuxI4pjcyTijn7S)

![](https://feishu.cn/file/W1T0bJmz4otuimxerAZchUllnwc)

![](https://feishu.cn/file/MAcub6SDbo4s9uxPX9wcOjkVnyf)

![](https://feishu.cn/file/OkO9bqEz3oF7LmxNzKjcKlFtnsg)

### *4、K 均值聚类法 ⭐*

24真题：说明K均值聚类算法的基本思想，并说明其存在什么样的缺陷或问题，又应该采取什么措施或方法来解决。11分

#### （1）算法思想

![](https://feishu.cn/file/E0kwbCoTRog5eVxWbXNc8E2znqf)

![](https://feishu.cn/file/CJmMbz7Xaokhhkxt5VtcRe7Wnjh)

#### （2）算法流程

![](https://feishu.cn/file/KZjgbZUPBo0vuuxYS3TcdTfJnmb)

#### （3）例题

![](https://feishu.cn/file/JuSkbr1RXoDwTPxmxNpc93Hqn8b)

![](https://feishu.cn/file/CxSMbLovAoxvvZxOEPrczwEKnih)

![](https://feishu.cn/file/POO2b0COCoHbDYx26yhcEHmanZe)

#### （4）优缺点

![](https://feishu.cn/file/ZOPib4hjjof0CvxYOmVcoCh9n5g)

### ***5、 基于密度峰值聚类法⭐***

24真题：计算第一题，与例题完全相似，仅改动数据，12分

#### （1）算法思想

**该算法基于两点假设：**

![](https://feishu.cn/file/Om4bbu0fDoCqWtxgeEhc4yn4nBg)

#### （2）具体方法

![](https://feishu.cn/file/QTrcbFtijoXb4Kx218gc1657n6b)

![](https://feishu.cn/file/TTZ7bKvcWo99D5xj3A4cVVucntd)

![](https://feishu.cn/file/NKCdbjzynocjPaxbUVIc0805n6c)

![](https://feishu.cn/file/I0QwbenpcoN9Ahx8gyVcKoRun6e)

#### （3）算法流程

![](https://feishu.cn/file/CQdqbRJxpo3YMYxkCFectEbbnIq)

#### （4）例题

![](https://feishu.cn/file/AxNzbaQ6woYs5oxIK1UcgIB5nsc)

![](https://feishu.cn/file/MCyObhPCfofr3Txyd6qcDVHJnGb)

![](https://feishu.cn/file/GKW8bmBtEoTGqPxGitictejjnYe)

![](https://feishu.cn/file/XBTBb9xpRogHoSxtmcPc0GB5nve)

![](https://feishu.cn/file/ZfBFbHsPiopO4mxFB2rcdVbnnzg)

![](https://feishu.cn/file/W8aEbTfN4o4WyLx6lMbckzPsnob)

### **6、本章课程作业及真题**

#### **（1）K 均值聚类法**

![](https://feishu.cn/file/Mr17bqExjoDp2sxGSTKcCz55nPg)

![](https://feishu.cn/file/FyfCbvEx8oGTTuxeCDic71xhnsf)

![](https://feishu.cn/file/GVE9b3YCzoBhcVxivlkcluWEnne)

![](https://feishu.cn/file/A8kWbQOgQoGZVnxeuKmcfQjznMc)

![](https://feishu.cn/file/B751bR6oeou0f1x3H7ccPpngnUe)

---

![](https://feishu.cn/file/GUwAbpqYloR6bbxKTQYcu9xynOd)

#### （2）分级聚类法

![](https://feishu.cn/file/U1XQbzezvoVBhnxRbv2cCOPGnee)

![](https://feishu.cn/file/VZu4bjKjHoFOcpxlem5c72d4nTc)

![](https://feishu.cn/file/AYSVbTfOhowGGQxZqK9czWq2nRh)

---

![](https://feishu.cn/file/ETZXbPgRmoBhbcxM2iNc7S51nUd)

![](https://feishu.cn/file/D2pJbbeVeoOsI2xV96gcwWPonDe)

![](https://feishu.cn/file/OIF2b3tW8oAVB0xKm1Pci63tnod)

---

![](https://feishu.cn/file/VgL0b16XyoaTyexa7Txcj3Lmnve)

![](https://feishu.cn/file/EHLKbQ1TkoXMdMx3ZrCcAjsPnff)

![](https://feishu.cn/file/S45Cbc1a9owUcixwGJncu05ZnSg)

![](https://feishu.cn/file/AcI7bgUdsoU2X0xv6tscF3dbnpc)

#### （3）密度峰值聚类法

![最后一行＜应改为＞](https://feishu.cn/file/U782bkUofoxf8px0P1XcLuYWn5g)

![](https://feishu.cn/file/Q9LXbHzDAo3jG0xm5EDcqx0Qnad)

![](https://feishu.cn/file/YIiCb48XKoQVZDx0ZQJcsBuJnMc)

![](https://feishu.cn/file/ME3tbDJBnoxN9ix8YjicJKVnnMh)

![](https://feishu.cn/file/JK8LbnwI8oKz6Txr4Jucd6hqnXg)

---

![](https://feishu.cn/file/Vj0dbE9CxorfaZxxoiDcsDEcn5y)

---

#### （4）填空题

![](https://feishu.cn/file/R9CXbOx9Io1YYdxACrKcM5eLnwD)

![](https://feishu.cn/file/CamcbV2UPoA6BpxmgaDcfKD4nMf)

![](https://feishu.cn/file/CM9cb4ExUoQPRDxjAfTcOrvsncd)

![](https://feishu.cn/file/KfMQbcaJUo0Au6xOcF9ciK7Tncb)

---

## 第三章：统计判别

### 1、统计判别

**◼ 统计决策理论——根据每一类总体的概率分布决定决策边界。**

#### （1）贝叶斯判别原则

##### （一）**采用贝叶斯决策理论分类的前提**

◼ 目标（事物）的观察值是随机的，服从一定的概率分布。 即：模式不是一个确定向量，而是一个随机向量。

##### （二）相关统计量

![](https://feishu.cn/file/FFdvbHM91oY00BxD2KGcNAcAn3g)

##### （三）**用贝叶斯决策理论分类的要求**

![](https://feishu.cn/file/TZ6KbqXUJoF70qx6W7ZceejFn0d)

##### （四）**统计量之间的相互关系**

![](https://feishu.cn/file/Emdib3A1UoXQnnxzgtUc8Vu1nsf)

##### （五）要解决的问题

![](https://feishu.cn/file/HKMAbggbUoZoilxnDLMcqg7tnpc)

##### （六）采用的方法

![](https://feishu.cn/file/WoApbgLRDovMuRx7vvsclvYFnJh)

#### *（2）贝叶斯分类器的错误概率 ⭐*

24真题：最小错误率判别准则和最小风险判别准则本质差异，2分

##### （一）**分类准则：错误率最小**

##### （二）**合理决策依据：根据后验概率决策**

![](https://feishu.cn/file/MZnFbmZSVo2oMcxGTgoc4sNunlf)

##### （三）**P（**𝒞i**|**𝒙**）的计算问题**

![](https://feishu.cn/file/X858bEXjUoQuDzx9ymycSt66nRe)

##### （四）**最小误判概率（错误率）准则的判决规则**

![](https://feishu.cn/file/X5g9bEQavo5JiPxQvyfcBUhjnZD)

##### （五）错误率的计算

如何知道出现的错误率是最小的呢？定义平均错误率：

![](https://feishu.cn/file/BJO6bOJIdol6xgxdnSxcSt8BnVe)

条件错误概率：

![](https://feishu.cn/file/HgccbOEy0oi1lRxDQRrceWWNncf)

![](https://feishu.cn/file/OTbVbT1tZoUuKwxGrnscYnIDnlm)

![](https://feishu.cn/file/FG7Fbhg97olUMAxwpdncmvlhn5d)

总错误率为：

![](https://feishu.cn/file/IMo8bpbjToiT2dxDPTdczr7KniJ)

##### （六）例题

![](https://feishu.cn/file/Jx5EbZpcqod7uoxEVV0cgAEVnRb)

![](https://feishu.cn/file/DgahbPHonoI7SSxd28Hc0hY0nUb)

![](https://feishu.cn/file/Y6OLbdvQFo0hKZxsTPtcPlWZn7b)

#### *（3）贝叶斯最小风险判别准则⭐*

##### （一）**损失概念、损失函数与平均损失**

![](https://feishu.cn/file/Salpblgd1o9jtuxYjcFcack3n0g)

![](https://feishu.cn/file/SsmcbYx6CoGDL8xDRCschzlfnQe)

##### （二）**条件平均风险**

 **定理：使条件平均损失最小的判决也必然使总的平均损失最小。**

◼ **所以最小条件平均损失准则也称为最小平均损失准则或最小平均风险准则，简称为最小损失准则。**

![](https://feishu.cn/file/JvHCbCHyooiTmMx90e8cDKYUnjo)

最小损失准则判决：

![](https://feishu.cn/file/L7oSbj4rFoaj7pxXvxKcLVK3nqd)

##### （三）二分类问题

![](https://feishu.cn/file/TaxgbqCQKo8kKoxtCULcsPBNnze)

![](https://feishu.cn/file/FuWcbQkMBoro8dxbVS1cuHNunLh)

![](https://feishu.cn/file/RnzrbaoN0ov8U4xpCP3cQ1Nrnug)

![](https://feishu.cn/file/QCmobSQmBo2H20xmuIIcQ2qXnvb)

◼ **取 0-1 损失函数时，最小损失准则等价于最小误判概率准则，此时，最小误判概率准则是最小损失准则的特例。**

##### （四）例题

![](https://feishu.cn/file/BAdubTzz3oUueJx96vMciQe1n2e)

![](https://feishu.cn/file/J5KTbSlUioLlCpxFDWTcjVuhnwd)

![](https://feishu.cn/file/BiiYblDMXoj5NkxzGhJcddf3nEh)

**总结：**

![](https://feishu.cn/file/QMSWbdOVDonNJFxk13accMFEnyh)

### 2、概率密度估计

#### （1）统计推断概述

**为什么要有统计推断：**实际中条件概率密度函数未知，我们需要用已知的样本，从样本集数据中估计这些参数。

##### （一）参数估计概念

![](https://feishu.cn/file/RZkibG9D0oOqNCxIrvZcYOn2ntI)

##### （二）参数估计方法

两类：

![](https://feishu.cn/file/KKwkbO3G6oNCzGxDlEMcGb5Lnth)

##### （三）非参数估计概念

**当不知道类的概型时，就要采用非参数估计的方法，这种方法也称为总体推断，这类方法有：**

###### 1.**Parzen-窗法**

###### **2.K 近邻估计法**

###### **3.有限项正交函数级数逼近法**

###### **4.随机逼近法**

##### （四）基本概念

![](https://feishu.cn/file/ZCBib7GJQoqRSWxQqcOc4qEMn4d)

![](https://feishu.cn/file/RzDzbf0ehoCcKixR8LycpLWHnU5)

![](https://feishu.cn/file/SNj9bY0GToPVuzx8ltecsjAMnDb)

![](https://feishu.cn/file/BHNpbPUOwoyOO2x6957cZDRnn3e)

![](https://feishu.cn/file/L0YcbhzPooM585xcPczcAwAynfW)

#### *（2）参数估计 ⭐*

##### （一）似然函数

![](https://feishu.cn/file/TXG4b0JEdoiE2px2PFTc3YKcnMb)

##### （二）最大似然估计（MLE）

24.真题：填空题，2分，计算两点分布的极大似然估计。

![](https://feishu.cn/file/ToZlbt8Ifon6FIxc1zHcAUp1nid)

![](https://feishu.cn/file/Z4lBb1GWuoS0ANxKnE4cAETFnMf)

##### （三）例题

![](https://feishu.cn/file/QofYbXawpoHfZyxP8YhcKqmSneg)

![](https://feishu.cn/file/Dpnmb9fdEoystJxHId7caYWAnDd)

上题说明，样本总体的未知均值的最大似然估计就是训练样本的平均值。它的几何解

释就是：若把N个样本看成是一群质点，则样本均值便是它们的质心。

![](https://feishu.cn/file/MV1WbZbV5oQZQcx8UGicwH0ln3c)

![](https://feishu.cn/file/ZYFib2l9UouhhzxQFtYcVU35nWh)

#### （3）非参数估计法

![](https://feishu.cn/file/NXZAbSyAzoserqx9glccqCeNn3c)

##### （一）**常用的非参数估计技术**

①直方图估计；

②窗函数估计；

③K 近邻估计（KNN）。

##### （二）**非参数概率密度估计**

![](https://feishu.cn/file/D1VzbRUyxoCj5NxlX4McTYUin6f)

![](https://feishu.cn/file/MwiSbreKnovfP7xaSlKch1ORn1d)

![](https://feishu.cn/file/Q1fvbIXmEoPX08x2g6dcDIqOnOc)

##### *（三）****Parzen 窗法 ⭐***

24真题：计算题第二题，10分。与3.本章作业及真题（1）Parzen 窗法的第一题相似，第一问根据样本w1和w2数据，用Parzen窗来计算类条件概率密度表达式，第二问给出样本x=6,用最小错误率准则对其进行分类。

###### 1.定义

![](https://feishu.cn/file/OJxcb9S4Uo9eVUxWKuTcK1kvnKb)

![](https://feishu.cn/file/GV2vbyOJIoPDe4xDkBec51JInVc)

![](https://feishu.cn/file/HzJdbOV7MoYyYNxi0RYcGkDOnnd)

![](https://feishu.cn/file/KnrVbqApMosST9xmlZIckF1snmh)

###### 2.窗函数

![](https://feishu.cn/file/KjM8byDqJoQbnsxwLfncn9ZgnYk)

###### 3.例题

![](https://feishu.cn/file/NqFLb3YkYoVNufxmMWocEZUUntb)

![](https://feishu.cn/file/RBhIbumGSoqbXyxTD6wcQhmOnSc)

![](https://feishu.cn/file/MUIqbQoRwoYSQqxOGllcj8dLnqg)

![](https://feishu.cn/file/OxWSb77IlonZv9xhEmBcxFm0nve)

![](https://feishu.cn/file/UjJ0bikbfo21zUxrvAQcv6dknid)

##### ***（四）KNN近邻估计法⭐***

###### 1.定义

![](https://feishu.cn/file/L2L4bIBN9or8PcxkV2xcgqKBnIe)

![](https://feishu.cn/file/HpPNbjYvSozV12xMFLkcy0xHnMb)

![](https://feishu.cn/file/IrlGbeAN8ojIgAxSpTVcpSr4nrb)

###### 2.例题

![](https://feishu.cn/file/VLdibxMXrousbcxy4lecq7KxnYf)

### 3、本章作业及真题

#### （1）Parzen 窗法

![](https://feishu.cn/file/TOxAb9DZdoBPlAx3v10c5zltndd)

#### （2）最小误判概率准则和最小风险准则判别

![](https://feishu.cn/file/Znm0bb45uoIaWfxHnWbcmtDdnAb)

![](https://feishu.cn/file/Cq4zbIebeoAgWuxsoD3cOi07nXf)

---

![](https://feishu.cn/file/F2DBb2Cs2oxujwxRmGAcYCehnIf)

---

![](https://feishu.cn/file/Ogh2bDJAeo7611x4xAucVqLhnXe)

![](https://feishu.cn/file/MYi5bPZe3oqLHpxFSQIcOkLAnkg)

---

![](https://feishu.cn/file/P6A1b1oH8oLpgqx9Ed0cuA2enQc)

---

1. （10 分）已知疟疾致死和康复两类人群样本各 5 和 10 个，其同期生理评分指标如下：

疟疾患者：0.9，1.1，1.7，1.2，1.5

康复疟疾患者：0.3，0.3，0.5，0.4，0.5，0.6，0.7，0.7，0.8，0.9

请利用最小错误概率贝叶斯决策，判断目前生理评分指标为 0.9 和 1.6 的两个样本是否会出现致死危险，需要提前介入治疗。此处，计算类条件概率密度采用宽度为 1 的方窗函数进行估计，

概率密度估计公式为：

![](https://feishu.cn/file/FlSVbaaWwo4UC7xw0yLc7U4mnVh)

#### （3）填空题

![](https://feishu.cn/file/GZUxbeKVqoBAAwxgF5ZcBSmon3g)

![](https://feishu.cn/file/U2dVbT3uCoZu3kxWnOLcMeYXnVg)

#### （4）概率密度的参数与非参数估计方法的差异是什么？列举两类方法中的典型方法

**参数估计：**对我们已经知道观测数据符合某些模型的情况下，我们可以利用参数估计的方法来确定这些参数值，然后得出概率密度模型。这个过程中用到了一个条件，就是概率分布符合某些模型这个事实（3 分）。在这个事实上进行加工。如极大似然估计、贝叶斯估计。（2 分）

**非参数估计：**我们对概率密度的参数、类型不已知，直接通过样本对概率密度进行估计（3 分）。如直方图法（2 分）。

## 第四章：线性判别

### 1、线性判别分类（Linear Discriminants for Classification）

#### （一）线性判别（监督模式）是一种在传统统计学和机器学习领域中相对早期的，成熟的监督分类技术

#### （二）线性判别分类的方法

• 人工神经网络 （Artificial Neural Networks）

• Fisher 判别（Fisher Discriminant）

• 支持向量机（Support Vector Machine）

• 级联分类器（Boosting Scheme）

### 2、分类举例

![](https://feishu.cn/file/EC7zbHn4Xo4J3ex9LKyc5N1Vnxe)

### *3、线性判别函数 ⭐*

![](https://feishu.cn/file/WRGAbTJCCorpqVx4VOKclNHKnLb)

#### （1）  两类问题

![](https://feishu.cn/file/Ic3bbjBTWonHhuxSvm4cQWaFn4e)

#### （2）  多类问题

![](https://feishu.cn/file/SIxLbhDxDoZaiuxBKbCcN5zlneh)

第一种情况：

![](https://feishu.cn/file/SSfLb49w3oHz9jxWgj2cgjpTnHf)

![](https://feishu.cn/file/FwHYbEAxNoh26txpzxjc8omGn0d)

第二种：

![](https://feishu.cn/file/D09JbtO8Noz6KGxcxlJcT6xknOd)

![](https://feishu.cn/file/GXkWb2FKyoReLOxjKzcc6NqWnVd)

第三种：判别函数最大的类别就是所属的类别

![](https://feishu.cn/file/DqymboaiPoVsNAxmx25c9pTEn0g)

![](https://feishu.cn/file/X0WIbWHbIoE6kvxyfydccS2Ln2e)

### 4、支持向量机（Support Vector Machine）

24.真题：填空题2分，与支持向量相关参数有关，建议回顾课本p127-132。

![](https://feishu.cn/file/Vb03b7soPoODCfxRMyxcbOeXnod)

![](https://feishu.cn/file/IVk1boJrhoTf3IxqexUcEWh4n4b)

![](https://feishu.cn/file/JAUBblJgnoYnl3xqKbTcR5xcnsc)

![](https://feishu.cn/file/B65cbywl4oq0O2xa1gxcJ6dpnrh)

![](https://feishu.cn/file/KoKXbF3S9oiq3FxkH1fcfij9nIe)

![](https://feishu.cn/file/EBFgbLYT9ojIQ0x4gMRc8GIKnmc)

![](https://feishu.cn/file/LbIsb1RQ8o7B6tx22UCcFPERnVc)

![](https://feishu.cn/file/OcFpb9IBjoBFc5xUMV1cWcTcn0e)

![](https://feishu.cn/file/ADAUbx44soM2yrx2pvFcGblOnqf)

![](https://feishu.cn/file/Ee3Jbm0zeoWNSkxPOk3ccMjAnMZ)

![](https://feishu.cn/file/OAOTbSaMgo1yzjxTaAdcRgCZnjh)

![](https://feishu.cn/file/Sd3abiL5doWMygxrZ2qc7FpknFk)

![](https://feishu.cn/file/MHcWbOHR1oORT6xUSCScpnIWnMb)

### *5、Fisher 线性判别 ⭐*

24.真题：填空题，2分，给出投影向量和两样本均值和、判别数据分类。

![](https://feishu.cn/file/U5sxbWPZjowuGdx7LVfc4jSJnZd)

![](https://feishu.cn/file/G7TZbD06xoJe81x3PKNcgxHRn6f)

![](https://feishu.cn/file/HL0Hbm2FJoAbZgx2uX7cht6ln55)

![](https://feishu.cn/file/OKZBbMmXsoNlTMxXKzJcOGHwnih)

![](https://feishu.cn/file/QaySbmDzkoQ3Tix5RrRcaVZhnTh)

![](https://feishu.cn/file/UVJebYXbuos16Vx2YMdcjREMnYb)

**下面是重点：**

![](https://feishu.cn/file/KRodbCjGtoaMXbxWu4hcoyMknSh)

（8）c1和c2颠倒（？）

---

例题：

![](https://feishu.cn/file/Gj9BbyhwooysMHxmHsUcguOtnLg)

![](https://feishu.cn/file/EwFgbQTyCobrGmxaHnIc2iCXnah)

---

![](https://feishu.cn/file/H1KabBK0moO0sax4jwlc2OdJnDg)

### *6、自适应增强 AdaBoost（Adaptive Boosting）⭐*

24真题：计算题第三题，10分。与例题完全类似。

![](https://feishu.cn/file/UuIpbiDrWoDW7AxocXYcGtLdnUf)

![](https://feishu.cn/file/P4E4bxPbNocptexyOQccD4Tinfc)

![](https://feishu.cn/file/Y54TbqVQ0oc179xK8hzcNvV9nQ6)

---

![](https://feishu.cn/file/CftEbxBdaoy7FFxylrPcRMUNndc)

![](https://feishu.cn/file/CArxb410loeZBtxloIYcB6tun7b)

![](https://feishu.cn/file/BPGzbMKNnoDFizxeuQucnYfynhc)

![](https://feishu.cn/file/CcoGbcu3RoPN5jxZb5qcmS3xnXb)

![](https://feishu.cn/file/E8uhbDbnoo3tTBxgmTmcnTzFngg)

![](https://feishu.cn/file/A3rGbFygxovcruxdmc5cCCVJnSh)

![](https://feishu.cn/file/EuBzbhbULoxRQtxwWEkc9qFpnQd)

![](https://feishu.cn/file/ANHqbu82soLLonxJAkcc9WDInHd)

### 7、本章作业及真题

![](https://feishu.cn/file/JJgkbjPuvou8LixLQ1scKFrYnQd)

![](https://feishu.cn/file/MButbG57BoVqPPxhBAqct1Vengd)

![](https://feishu.cn/file/PnpSbqbx0oaqHTxt6FfcFf0tnve)

![](https://feishu.cn/file/F2FBbrIYiohaQzxgVO0cK4l9nRh)

---

![](https://feishu.cn/file/H0gdbl3BZoNKU7xE6sockCWsnWd)

![](https://feishu.cn/file/OA0abaAh2oxvbcxa2SxcZsbSnFg)

---

![](https://feishu.cn/file/Hjzpb7rD4olGpuxbOEUc83upnrc)

---

![](https://feishu.cn/file/EUBpbP1L1oD6NyxDWNycyQMAnBh)

---

![](https://feishu.cn/file/O2UDbXENnoGWwdxxIrlcHRRcnqf)

---

![](https://feishu.cn/file/Q021bfUF2oSy2ux0NhGcvHc2nCd)

![](https://feishu.cn/file/Q3z2bU0TcoHeWVxb8A8c3LU9nPe)

![](https://feishu.cn/file/Sz2mbi3vPof9GgxDnKRchq99nmc)

![](https://feishu.cn/file/Kb3RbupnTosCZ8xFggkcVFj4noh)

![](https://feishu.cn/file/UCpCbDIg9oUAuIx4FwtcgGV2nfh)

---

![](https://feishu.cn/file/Cbkfb8gH3oC41lxgAyrce3Kjn8g)

![](https://feishu.cn/file/Gmw1bIhcCody7DxXYKocrjH6nwf)

---

![](https://feishu.cn/file/FtfGbAggSo5aMZxhzfZc6gGZned)

![](https://feishu.cn/file/VdaIbthlnoUNhjxOTYtcgLosnAf)

## 第五章：深度学习-part1

### 1、深度学习基础

#### （一）**传统方法的瓶颈：**

人工设计特征是浅层特征，无法有效刻画对象的变化，所采用的识别网络是浅层网络。

#### （二）**浅层学习：**

2006 年前，多种浅层机器学习模型被提出，如感知机、BP 神经网络、支持向量机等。这些模型的结构基本上可以看成带有一层隐层节点，或没有隐层节点的神经网络结构。

#### （三）**深度学习的思想：**

更复杂的分布往往需要更深层的网络结构。更深层次的网络具有更强的非线性拟合能力

#### （四）**深度学习的特点：**

**1）与人脑相似的信息处理：从低层到高层的深层次特征抽象**

**2）深层结构实现更复杂的非线性拟合**

本质：解决思路为维度空间映射，深层结构能够实现更复杂的非线性拟合

深度学习中的网络层数越深，对应的非线性拟合能力也越强

**3）深度特征的自动提取**

#### （五）**深度学习的优势：**

**1.更优的大数据学习能力；**

**2.更高层的特征提取机制；**

**3.更优异的泛化性能。**

### *2、神经网络基本模块 ⭐*

![](https://feishu.cn/file/H1Qkb43eQo8dSwxcqLoc31L2nz4)

---

#### （一）卷积层

24真题：填空题2分，考察感受野的大小与什么相关的问题，与本章真题填空题类似。

![](https://feishu.cn/file/QJEwb9M23oTBJyxxoPxcLbBVnib)

![](https://feishu.cn/file/KHDrbXcFwoTLZaxxzFXcOEL9nVh)

![](https://feishu.cn/file/VCX2bMISvoe1v5xuYjEctaThnbf)

![](https://feishu.cn/file/ZHZDbCZmrorTJJxDDfxckkrTnHg)

输出数据的深度由滤波器的数量决定；生成数据每一层的宽和高由滤波器的大小和步长决定

---

![](https://feishu.cn/file/YKjkbX3Jgox4Pcx8wwmcvJLin9f)

![](https://feishu.cn/file/Ps7YbN8Kmo1CGhx63qLck5iZnsg)

![](https://feishu.cn/file/Kr4lbbadUo9nzbxXkBPcFQfdnsb)

![](https://feishu.cn/file/I71tb7gbSoWxbmxVWuucYfe8n1i)

---

![](https://feishu.cn/file/M1FLbLCYmod4Wrx4ErucRT4Anc1)

---

#### （二）池化层

![](https://feishu.cn/file/KDIibnQDeoWPACxHCjocrQF0nXv)

![](https://feishu.cn/file/KfT7bSNR8o4ZT7x56BIcLQOGnxh)

![](https://feishu.cn/file/JqnmbIsmmoNzUIxPQ52css8Pnaf)

![](https://feishu.cn/file/Stjabc3MKoE5paxPY2PcIr7Lnkb)

![](https://feishu.cn/file/QeVFbFm6AoQnlYxrb0pcC6r0nGQ)

---

#### （三）非线性激活函数

![](https://feishu.cn/file/Q7CXb5JQjo5n66xUaR4cwvR7nwr)

![](https://feishu.cn/file/IOesbwEDJo5PvSxVQoKcD9NInCe)

![](https://feishu.cn/file/UOMpbTWAyouIytxic0JcSbW2nWg)

---

#### （四）全连接层

![](https://feishu.cn/file/Ot1gbIonAoqf5LxQ3Vcc35Tqnmf)

![](https://feishu.cn/file/DeJ5bDjnWo4JrWxxIXbcTg0Dn2g)

![](https://feishu.cn/file/QT7zblPy2ofbQLxn1eScL9ZWnVb)

![](https://feishu.cn/file/FFjsbeQ03oWUjAxG9OIcai8VnDf)

---

#### （五）损失函数

![](https://feishu.cn/file/CknFbXk5hoEQkNxE8UlcMC3RnGb)

---

24真题：计算题第四题10分，第一小问，与例题相似。第二小问，利用交叉熵损失公式计算损失函数。注意全连接层公式，题目给出w和b的参数进行计算。

![](https://feishu.cn/file/Q95Cbtfp6oEkKJxEV29cuLQ1n0c)

![](https://feishu.cn/file/ZNmObfq3poDECxxo2DIcFT4znsb)

![](https://feishu.cn/file/ZCxRbmMVzoHzR0xJiZQcEgHynyh)

![](https://feishu.cn/file/K4SWbYSC2oJh3Zxp6YmcYpVMnbd)

---

![](https://feishu.cn/file/S3H8bHt2QonBWgxAUsGcMLdPnjg)

![](https://feishu.cn/file/GOysbSB45o3t1XxnQoVclFsnnSg)
![](https://feishu.cn/file/J7ohbR06PofXM5x6xEMcYBz7nBe)

![](https://feishu.cn/file/H7ZFbo1yRofPMhx1UeIcZGC6npb)

---

#### （六）优化

24真题：...*链式求导法则*和梯度下降法...2分

![](https://feishu.cn/file/AZeZb07dvofRmIxFCkccaXtPnld)

![](https://feishu.cn/file/QZ9XbH5JQoYvsdxZjqfchknJnSd)

![](https://feishu.cn/file/SKtbbgDFUoYS6hx7xMMcdPjanzg)

![](https://feishu.cn/file/Hzd7bbx6DobFicxyoktctHQFnhZ)

![](https://feishu.cn/file/CL5EboXBAoITigxgLVAc8e0OnOb)

![](https://feishu.cn/file/NvD9b4gSKoeRX8xU3UVcsnnYnoB)

![](https://feishu.cn/file/ACAmbNZR1owA4uxEueOcULFDnGe)

![](https://feishu.cn/file/TYijbthR5om08mxGn7ucKn4cn9b)

![](https://feishu.cn/file/VYhPbiR2foMdJVxHF0scMb9injf)

课堂演示

![](https://feishu.cn/file/O6gKbF6tTo4zICxeudXcXkMvnwg)

---

![](https://feishu.cn/file/ULmAbZbqnoXl62x2fWhcpHpNnNd)

![](https://feishu.cn/file/FhnDbNCv5ocTyUx1mkdcAUVnnKb)
![](https://feishu.cn/file/RD8mbzL51oPiYlxHM0YcumI9nIc)

![](https://feishu.cn/file/QN0ybkZwnooLTwxEYJkcluMFnQ9)

![](https://feishu.cn/file/WEm5bKpkCouvfmxYhdfccw0gnOW)

![](https://feishu.cn/file/Q14ab1TNWouN2LxBA5wch5n7nYg)

### 3、经典卷积神经网络

24真题：列举三个经典卷积神经网络，并说明他们各自的特点和缺点。11分

#### （一）AlexNet-深度卷积网络

AlexNet 包含了 **8 个学习层**——**5 个卷积层（卷积+非线性激活+MaxPooling**）和 **3 个全连接层**，最后一层是 **1000 维**的 **softmax 层**。

受限于计算能力，AlexNet 采用了**两个 GPU** 设计网络。

##### **◼ 1.AlexNet 的开创性贡献：**

1）与传统方法不同点：使用 ReLU 作为 CNN 的激活函数；

2）提出 LRN，加速收敛；

LRN 类似于 BN，通过归一化加速收敛，并不改变数据的大小

3）避免过拟合采用数据增广。

如从 256\*256 图像中生成 5 个 224\*224 大小的块，并水平翻转，共 10 块。

4）与传统方法不同点：重叠池化

**传统方法：**无重叠池化，及步长 s=2，池化核大小 z=2。

**本方法：**通过设置 s<z，则获得重合池化结果。

5）采用 Dropout 避免过拟合

**避免过拟合：**随机丢弃一半的全连接层的点。

**Dropout:** 训练时间仅仅为原始训练的一半。

##### ◼ 2.结论：

① 如果任何一层将被移除，将会导致性能较差，因此深度很重要。

② 网络较固定，可以进一步优化。

③ 图像信息静态，如何考虑视频来增强性能？

④ 如何抗过拟合：数据增广、dropout、BN 等

#### （二）VGG16

在 **Alex 网络的基础**上提出 VGG 网络，探究大规模图像识别任务中，**卷积网络深度**对模型精确度影响明显。

**◼ VGG16 的网络结构：**

![](https://feishu.cn/file/QvxwbCnUJo7qbExZc9LcTOPvnPc)

**◼** 16 层，训练图像大小为 224×224，所有的图像都减去了所有训练图像的均值；

结构用的都是 **3x3** 的卷积模版，多次重复使用同一大小的卷积核来提取更复杂和更具有表达性的特征。这种块结构在 VGG 之后被广泛采用。

**◼**VGG 在 ImageNet 上**分类精准**，但**参数量庞大，内存及计算消耗高**， 同时存在 **overfit、梯度消失、梯度爆炸**等问题。急需更加高效的网络结构。

#### （三）GoogLeNet/Inception

##### **◼ 1.动机**

① 网络将更深；

② 每一层网络更宽；

③ 参数更少->采用更稀疏的结构

借助稀疏结构，GoogLeNet 可以**更少的参数构建更深的网络**，其在 ImageNet 上的分类精度比 VGG 更高，且训练速度更快。

##### **◼ 2.GoogLeNet 的贡献**

**一是使用 1x1 的卷积来进行升降维，从而极大地降低了卷积参数的数量；**

**二是在多个尺寸上同时进行卷积再聚合。**

（1） GoogLeNet 设计了 Inception 模块，可构造更稀疏的 CNN 结构；

（2） GoogLeNet 使用了不同大小的卷积核来抓取不同大小的感受野；

（3） GoogLeNet 最后一层用全局均值池化层替换了全连接层，大大减少了模型的参数。

##### **◼ 3.**Inception 结构、最终的 GoogLeNet 结构

![](https://feishu.cn/file/FWXjbKaJHoZxexxbxhKcPyRdnPy)

![](https://feishu.cn/file/FR3Cb2oT7obmLwx7xsvcEvfznUe)

##### **，◼ 4.**GoogLeNet 的问题

过于复杂，特别是当网络继续变深的时候。

#### （四）ResNet

##### **◼ 1.动机和原因**

**动机：**直观上，面对复杂问题，越深的网络往往有更好的性能。然而，实际发现，随着网络的加深，出现了训练集准确率下降的现象。

**原因：**梯度消失，当网络达到一定深度后，网络训练的性能将恶化。

##### **◼ 2.残差模块**

为了解决“退化”问题，残差模块在输入和输出之间建立了一个直接连接，这样新增的层仅仅需要在原来的输入层基础上学习新的特征，即学习残差，会比较容易。

![](https://feishu.cn/file/Kh54bep7coRIGHxuvbrcBnOWn9d)

反传时，增加了一个额外的通道，从而避免梯度消失。

##### **◼** 3.残差与非残差网络的对比

![](https://feishu.cn/file/BFc7bvbA5oQkGTxxEx9clGg6nVh)

这个简单的块结构并不会给网络增加额外的参数和计算量，同时却可以大大增加模型的训练速度、提高训练效果，并且当模型的层数加深时，这个简单的结构能够很好的解决退化问题。

#### （五）GAN-生成对抗网络

##### **◼ 1.基本思想-同时训练两个模型：**

1）生成目标数据的生成模型𝐺。

2）计算样本来自训练数据而不是来自生成模型𝐺的判别模型𝐷。

**训练生成模型𝐺**的目标是**最大化判别模型 D 的错误**，相当于两个玩家对抗的游戏。

G 和 D 由深度网络构成，整个系统可以用**反向传播**进行训练。

##### **◼ 2.**理解：

![](https://feishu.cn/file/CAbMbsVLJofEV2xaqbEcZvISnw2)

##### **◼ 3.**建模：

![](https://feishu.cn/file/WrxObvARgoclwgxWLtTcOV3RnMd)

##### **◼ 4.**能量函数理解：

![](https://feishu.cn/file/OyOHbSFdXotBz1xDa18c1U3HnGd)

##### **◼ 5.**优缺点分析：

**优点：**

1）只有反向传播用于获得梯度，学习期间不需要推理，并且可以将多种功能合并到模型中。

更简单的结构

2）对抗模型也可以从生成器网络获得一些统计优势，即不是直接用数据更新，而是仅通过判别器的梯度更新，从而采用新样本学习，而非简单的已有数据的重复。

新样本学习

3）对抗网络的另一个优点是它们可以表示非常尖锐，甚至退化分布，适用领域更广。

适用领域更广

**缺点：**没有明确表示 p𝑔（𝑥），𝐷必须在训练期间与 G 很好地同步：在没有更新 D 的情况下，生成模型 G 不能过大的调整，以免出现训练偏差。

难于训练

#### （六）CycleGAN-环形生成对抗网络

##### **◼ 1.**图像到图像的对应生成：

其目标是**使用对齐图像对的训练集来学习输入图像和输出图像之间的映射。**

如下面左图中将素描鞋生成为真实鞋。但是，对于许多任务，无法使用配对的训练数据，如右图中从图像到油画的生成问题。

![](https://feishu.cn/file/BEfebzkS3oGk35xRdUtcSCEFnLb)

##### **◼ 2.基本思路：**

相对于传统生成对抗网络，其是一个**环状结构**。用于在**没有配对示例**的情况下学习将图像**从源域 X 转换为目标域 Y**。

![](https://feishu.cn/file/LiZFb3zR6oQ5AlxEuiIc5oNOnyd)

![](https://feishu.cn/file/XD9HbljC6oK5GRxMsYxcSkROnlf)

##### **◼** 3.缺点：

**• 针对几何变化的任务，收效甚微。**例如，在狗→猫的转换任务中，学习到的转换为对输入进行最小的改变（如下图所示）。

![](https://feishu.cn/file/QDAib2V0LofTgBx39EKczly5ncb)

### 4、本章作业及真题

![](https://feishu.cn/file/Rbz7bPoxMo3oXgxNrH0c2OoKnWe)

---

![](https://feishu.cn/file/CVTdbqXw4o3ap4xuTt8csyg5n3f)

---

![](https://feishu.cn/file/SA0bbwVCco1zC0x63zgckBqtnzf)

![](https://feishu.cn/file/ApsgbPa4JovWsBxCyhicivCFnhb)

![](https://feishu.cn/file/E0RAbrgEKo2aepxUIofcXh1SnJg)

---

![](https://feishu.cn/file/A3Hub4aODooYhFxbymIcKHBOnfg)

---

![](https://feishu.cn/file/Ct2mbLd3qoCxBbx9XcMcgFbNnhb)

---

![](https://feishu.cn/file/HgPHbPoKLoL0e9xW5HqcvO9Snue)

![](https://feishu.cn/file/BUyObioxioic8vxlMiQckkvnnDd)

---

![](https://feishu.cn/file/WUIMbeF1job0APxE7H9cn1v0nq3)

![](https://feishu.cn/file/OKXVbQmRZoc1bfxZFjCc47pNnlg)

![](https://feishu.cn/file/ApD6bB2SroUMduxxArJcrKQJnxc)

![](https://feishu.cn/file/QUfybMSzvoAS0yxc8nmcDLOEnmf)

![](https://feishu.cn/file/C467bUiYmo9y6nxenogczFCAnic)

![](https://feishu.cn/file/Qn9qbGT6Io3KW0xE0XpcmOBFnL0)

---

![](https://feishu.cn/file/PrO9bARpuofzF2xrWROcFmR3nKf)

![](https://feishu.cn/file/AoSHbeJLnoJxWjxgZWccEFLcnIb)

---

![](https://feishu.cn/file/PkvwbecR0oXT1oxYAHFc8i8vnGe)

---

![](https://feishu.cn/file/MT4vbfgJUoq3Hkx5LPDckOb9nMh)

![](https://feishu.cn/file/W0W4bLrT7op9pCxUb5Jc8v2SnEd)

---

![](https://feishu.cn/file/D7s1bDix6ofar9xmNtRcqZ7Unbg)

![](https://feishu.cn/file/Tg39byZ0xoP6edxBnNxcSzCmnub)

![](https://feishu.cn/file/B64Yb3iy5oNgFDx52hTcF0oWnge)

## 第六章：深度学习-part2

24真题：考察一个填空题，2分。建议自行观看学习第六章ppt。

# 三、课程 ppt 与往年真题

## 1、往年 2 套真题

## 2、李宏亮 2024ppt

## 3、2023 作业及评讲

## 4、课程总结

# **四、课程教学内容、要求**

## **第一章：人工智能简史**

### 人工智能发展史（1 学时，理解）

### 典型案例（1 学时，理解）

## **第二章：无监督聚类分析**

### 聚类分析的相关概念（1 学时，理解）

### 相似性的测度和聚类准则（1 学时，理解）

### 等级聚类算法（1 学时，掌握）

### 动态聚类算法（1 学时，理解）

### 基于密度的聚类算法（1 学时，理解）

## **第三章：有监督统计学习模型**

### 贝叶斯判别原则（1 学时，掌握）

### 贝叶斯最小风险判别准则（1 学时，掌握）

### 参数估计（3 学时，理解）

## **第四章：有监督判别学习模型**

### 线性判别分类基础概念（1 学时，掌握）

### 线性判别函数（1 学时，掌握）

### Fisher 线性判别 （1 学时，掌握）

### 支持向量机 （1 学时，理解）

### Adaboost 分类器（1 学时，理解）

## **第五章：深度学习基础**

### 深度学习基础（1 学时，掌握）

### 卷积神经网络基本模块（5 学时，掌握）

### 经典卷积神经网络（5 学时，理解）

## **第六章：深度学习应用**

### 目标检测（2 学时，理解）

### 图像分割（2 学时，理解）

# 五、补充

## 1、2024 李宏亮作业

## 2、补充简答题

### （1）请简要说明训练样本、验证样本、测试样本各自的作用以及彼此之间的区别

![](https://feishu.cn/file/Xnb6bF8jQovLaGxRQ2WcRL8FnOc)

### （2）**以银杏叶、枫叶和竹叶为数据样本，阐述有监督、无监督和半监督学习三种情形下的学习模式**

![](https://feishu.cn/file/DnPPbjfYaoTQCaxOMiKc3oq7nZf)

### （3）

### 聚类方法属于什么学习方法，分类方法属于什么学习方法，请阐述二者的区别以及各自的特点，并分别列举生活场景中属于聚类和分类的例子

待填充

### （4）阐述贝叶斯最小风险判别准则与贝叶斯最小错误概率判别准则的基本原理，分析它们之间的区别与联系

![](https://feishu.cn/file/HeK6b8TBDofpuaxH7OtcYqEfnOg)

### （5）对于线性判别函数方法与统计判别方法，请简述二者的相同与不同之处

![](https://feishu.cn/file/OotibS3HMorvuHxbcmrc7QAHnKb)

### （6）阐述传统分类方法和深度学习方法各自的特点和优势

**传统分类方法：**

特点：依赖人工特征工程；模型结构简单，可解释性强；对数据量和算力要求低；理论体系成熟；适配结构化数据。

优势：决策可追溯，满足合规要求；小样本下表现稳定；训练快、落地成本低；结果可控性强。

**深度学习分类方法：**

特点：端到端自动学习特征；参数量大，非线性拟合能力强；性能依赖大数据与算力；可解释性弱；适配图像、文本等非结构化数据。

优势：非结构化分类任务精度高；省去人工特征设计；支持迁移学习复用；大数据下性能持续提升。

**总结：**

二者互补，传统方法适合小样本、强解释性场景；深度学习适合大数据、复杂非结构化任务。

### （7）池化层是什么？有哪些池化操作，各自有什么特点？分析池化操作对卷积神经网络的利与弊

![](https://feishu.cn/file/JXOybIyrCole6dxLR1Bc4GHmnBb)

### （8）什么是非线性激活函数？有哪些常用的非线性激活函数，各自特点是什么？-23 简述题

![](https://feishu.cn/file/TPxNbbedvoBBsvxEKgScAfXXnbb)

![](https://feishu.cn/file/W8QKbMdMRorfFVxcmTmcRM6FnDb)

### （9）有哪些常用的损失函数？各有什么特点？

![](https://feishu.cn/file/PT9QbjjSuoRXZHxeI1QcXnBanhb)

### （10）如何实现卷积神经网络的参数优化过程？如何防止训练中的过拟合？

![](https://feishu.cn/file/JGssbXQ5golzzVxf5P0chf7vnIb)

## 3.总结

***如有错误或建议，请评论区反馈@***
