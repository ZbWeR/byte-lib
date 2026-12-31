---
title: 机器学习
id: AuYLw6waBihWvLk0olMcvhbRn6q
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/AuYLw6waBihWvLk0olMcvhbRn6q"
objToken: F4q2dxMKmoiAfxxwWopcoozln0f
objType: docx
source: catalog
---

主体内容已完工。如有有不完善的地方请多包涵，也可以私我

2024年机器学习考试倒计时：

本文章基于[机器学习 · 语雀](https://www.yuque.com/u21204340/ckgnfr/ds0tk4)这篇笔记来撰写，感谢这位同学的贡献。

姬艳丽老师的玉音放送：

# 可能考察的内容

SVM支持向量机的推导

老师说主要考对各个算法之间的理解和特征，公式不用硬记。

# 一、机器学习概述

详细看PPT[机器学习PPT（姬艳丽老师版）](https://uestc.feishu.cn/drive/folder/Vud2fVeBxlUyPxdsbTIcXEGFnvb?from=from_copylink)

# 二、K近邻法（K-Nearest Neighbors）|KNN法

## 核心思想

将测试样本放入样本数据集中，选取样本数据集中前K个**最相似**的数据。（K一般不大于20），选择其中出现次数最多的分类，作为新数据的分类。

![](https://feishu.cn/file/OTzUb46huovQSBx4McFcATQhnOc)

## 怎么判定“近邻”？

![](https://feishu.cn/file/F5TvbPshyoInwRx2Q4icpqi2n1g)

有不同的距离度量策略。不同的策略会有不同的效果。

## K值的选择

- 选择较小的K值

  - 优点：“学习”的近似误差减小（即相近的特征不会分错）
  - 缺点：估计误差增大。噪声敏感。容易过拟合
- 选择较大的K值

  - 优点：泛化性变好
  - 缺点：近似误差增大

## KNN的问题：维数灾难

KNN严重依赖距离计算，因此在高维数据下会样本稀疏和计算困难。环节的重要途径是**降维**

### 线性降维

![](https://feishu.cn/file/MNbdbFi3YobflqxH3dpc4Vfdnre)

### 主成分分析PCA

![](https://feishu.cn/file/FcItbbZyCoGBzjxeVjGcFjULnfc)

### t-SNE算法

## KNN优缺点

- 优点：

  - 精度高
  - 对异常值不敏感（仅取决于局部样本特征）
  - 无数据输入假定
- 缺点：

  - 计算复杂度高
  - 空间复杂度高
  - 适用数据范围小
  - 数值型和标称型（字符型可能无定义）

KNN最大的区别相比于其他的算法：无需训练。

## 第二章作业

![](https://feishu.cn/file/E4nVbVcDwoRWofxosnPc4XhXn4f)

# 三、聚类|K-means|EM|高斯混合模型（GMM）

## 算法过程

1. 选取K个样本点作为簇（cluster）的质心
2. 将所有的样本点以某种策略分配到各簇
3. 更新各簇质心
4. 重复2、3步骤直到没有样本点改变簇的归属

## K均值聚类算法

将过程中2的策略指定为**该样本被指派到最近的簇的质心距离**

### 最优化表达

$$\min_\mu\sum_{\mathrm{i}=1}^{\mathrm{N}}\|x_i-\mu\|^2$$

其中

$$\mu^*=\frac1N\sum_{i=1}^Nx_i$$

### 说明

- 只适用于数值属性数据
- 簇的质心是一个虚拟点，并非实际的数据
- 对**噪声**和**离群点（孤立点**）的数据是**敏感**的，因为会对均值计算产生极大的影响

## EM算法

每个点n被指定到簇为k的量

$$r_{nk}\in\{0,1\}$$

因为一个数据只能属于一个簇，故只有一个r为1，因此

$$\sum_kr_{nk}=1$$

K-means的损失函数

$$J=\sum\limits_{n=1}^N\sum\limits_{k=1}^Kr_{nk}\|\mathbf{x}_n-\boldsymbol{\mu}_k\|^2$$

### E-step:

处理

$r_{nk}$(即指定数据样本到簇中心的距离，将数据划分到簇）

### M-step

处理

$\mu_k$(根据聚类结构，更新聚类中心）

## 混合高斯模型（GMM)

### 核心思想

将数据集看作是K个簇产生的，只是产生的概率（$\pi_k$或者$p(k)$）不同。即

$$p(\mathbf{x})=\sum_{k=1}^K\pi_k\mathcal{N}(\mathbf{x}|\boldsymbol{\mu}_k,\Sigma_k)$$

对于概率（或者说系数）

$$\sum^K_{k=1}\pi_k=1~~~~~~~~~~~~~~~0\leq\pi_k\leq1$$

### 和K均值的关系

考虑GMM之间有一样的协方差$\Sigma$。令$\Sigma\rightarrow0$，那么系数公式就会变成二元公式：

$$\gamma_i(\mathbf{x}_n)=\frac{\pi_i\exp\left\{-\|\mathbf{x}_n-\boldsymbol{\mu}_i\|^2/2\Sigma\right\}}{\sum_j\pi_j\exp\left\{-\|\mathbf{x}_n-\boldsymbol{\mu}_j\|^2/2\Sigma\right\}}\to r_{ni}\in\{0,1\}$$

# 四、线性模型

## 线性模型基本形式

![](https://feishu.cn/file/T72Rbw2nxoiC5QxcZZ5cqdFdnTf)

采用线性回归模型的最小二乘“参数估计”求解$w$和$b$

以下为推导过程：

### 分类和回归的区别

分类是离散的，回归是连续的

## Fisher线性判决

![](https://feishu.cn/file/RDRsbwjzsoPo15x8qCVcVVBxnKf)

特点在于是将样本投影到直线上进行判决。

要求投影后类内协方差尽可能小，类中心间距离尽可能大。

## 感知机模型

![](https://feishu.cn/file/NSaYbONmEowNepxItACck7mwnHf)

区别：感知机模型是分类模型，一般线性模型是回归模型。

### 感知机学习算法

求解最优化问题：

$$\min_{w,b}L(w,b)=-\sum_{x_i\in M}y_i(w x_i+b) $$

其中$M$是指被误分类的样本。

优化策略是随机梯度下降法，即在最小化过程中随机选取一个误分类点，使其梯度下降，直到没有样本被误分类。

1. 损失函数

### 均方误差损失函数

$$\min_iL(\theta)=\frac1N\sum_{i=1}^N(h_\theta(x_i)-y_i)^2$$

该函数可能找不到最优解。

![](https://feishu.cn/file/ZSJJbyGPQo96LDxdnyMcYgj0nJd)

### 对数损失函数（二元交叉熵损失）

$$\min_{i}L(\theta)=-\frac{1}{N}\sum_{i=1}^{N}y_{i}\log h_{\theta}(x_{i})+(1-y_{i})\log\bigl(1-h_{\theta}(x_{i})\bigr)$$

保证是凸函数性质，确保局部最优解就是全局最优解

![](https://feishu.cn/file/IlzUbE18AoL5alxuaeDcLvLtn3d)

### 梯度下降的优化方法

![](https://feishu.cn/file/IFjHbqTODoaC26xNHBxcD98onHh)

# 五、【重点】支持向量机（SVM）

## 定义最大边缘超平面

![](https://feishu.cn/file/U6RGbsIzIoWKRuxWI9PcfIOTnae)

将这两类数据分开，超平面B1比超平面B2更好。原因是因为B1的margin（边缘）比B2的margin更大，一些极端的数据更不容易被误分类，因此得到这样的结论。

由上图可以看出来，支持向量机超平面的划分，实际上仅仅与每一类当中的最靠近超平面的部分有关。求得这个即可得到整个超平面。

![](https://feishu.cn/file/Pj0Ub32Fwo695mx6Uljc9es8nIh)

如上，这张图。我们假设中间的这个超平面为$\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=0$。我们假设这个超平面是在这两类数据的正中央，那上面这个数据最靠近这个平面的，假设其过超平面

$$\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=c$$

下面过超平面

$$\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=-c$$

为了齐次，我们将方程两边都除以c，就得到了

$$\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=1$$

$$\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=-1$$

这里的$\boldsymbol{w}$和b不是原式子的，而是有一定系数的变换。

我们可以求得这个超平面的边缘为：

$$\gamma=\frac{2}{\|\boldsymbol{w}\|}$$

这里的$\boldsymbol{w}$和b隐含相关的，因此可以写成

$$\argmax_{\boldsymbol{w},b}\gamma=\frac{2}{\|\boldsymbol{w}\|}$$

约束条件为各个样本点应该在自己的位置上，即

$$s.t.\begin{cases}\boldsymbol{w}^\top\boldsymbol{x}_i+b\geq+1,&y_i=+1;\\\boldsymbol{w}^\top\boldsymbol{x}_i+b\leq-1,&y_i=-1.\end{cases}$$

而要$\gamma$最大化，即让$\|\boldsymbol{w}\|$最小化即可，因此可以改写成

$$\arg\min_{\boldsymbol{w},b}\frac{1}{2}\|\boldsymbol{w}\|^{2}$$

$$s.t.\quad y_{i}(\boldsymbol{w}^{\top}\boldsymbol{x}_{i}+b)\geq1,i=1,2,\cdots,n.$$

求解其对偶问题需要KKT条件和拉格朗日中值定理，如所示。

结出来其对偶问题为

$$\begin{aligned}\max_{\alpha}&\sum_{i=1}^{m}\mu_{i}-\frac{1}{2} \sum_{i=1}^{m}\sum_{j=1}^{m}\mu_{i}\mu_{j}y_{i}y_{j}\boldsymbol{x}_{i}^{\mathrm{T}}\boldsymbol{x}_{j}\\&\mathrm{s.t.}\quad\sum_{i=1}^{m}\mu_{i}y_{i}=0 ,\\&\mu_{i}\geqslant0 ,\quad i=1,2,\ldots,m .\end{aligned}$$

这个式子利用SMO算法（Sequential Minimal Optimazation)序列最小化优化算法，或者二次规划算法。

KKT条件最后一个条件$\mu_i(y_if(\boldsymbol{x}_i)-1)=0$是指除非$y_if(\boldsymbol{x}_i)=1$,即该样本数据在超平面边缘上，否则$\mu_i$为0，即不起约束作用。

通过以上，可以求出来哪两个$\mu_i$不为零，即为支持向量。然后就可以代入式子$\boldsymbol{w}=\sum_{i=1}^n\alpha_iy_i\boldsymbol{x}_i$,$b=-\boldsymbol{w}^{\top}x_i$,i为支持向量

最终模型为$\begin{aligned}f(\boldsymbol{x}) =\boldsymbol{w}^\mathrm{T}\boldsymbol{x}+b=\sum_{i=1}^{m}\mu_{i}y_{i}\boldsymbol{x}_{i}^{\mathrm{T}}\boldsymbol{x}+b .\end{aligned}$

## 非线性支持向量机——核函数

将$\boldsymbol{x}_{i}^{\mathrm{T}}\boldsymbol{x}$替换为$\kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=\langle\phi(\boldsymbol{x}_i),\phi(\boldsymbol{x}_j)\rangle=\phi(\boldsymbol{x}_i)^\mathrm{T}\phi(\boldsymbol{x}_j)$,避免直接计算为高维甚至无穷维的内积

## 多分类

- One-against-one

即两两分类，有$\frac{n(n-1)}{2}$个

- One-against-all

即非我族类，其心必异。n个类别只需要n个svm分类器

## 总结

SVM三宝：间隔，对偶，核函数

优点：

- 凸优化问题，是全局最优解
- 线性非线性都好（核函数）
- 鲁棒性好，边界仅取决于支持向量
- 中小样本量数据集上效果优异
- 泛化能力强

缺点：

- 二次规划问题求解设计n阶矩阵计算，计算量大
- 原始SVM仅适用于二分类（但推广SVR也适用于回归）
- 对非线性问题没有通用方案
- 高维映射解释力不强

# 六、决策树

比较简单。掌握ID3,C4.5等一个方法就可以了。例题：[决策树计算题 · 语雀](https://www.yuque.com/u21204340/ckgnfr/qwpg4i)

## 过拟合问题

主要是预剪枝和后剪枝。

# 七、神经网络

主要强调了SOM网络

## SOM网络

### 特点

竞争学习、胜者为王、数据降维、高维数据可视化

### 相似

主要和聚类算法是一样的。

# 八、贝叶斯分类器

## 基础内容

两大重要的推导公式

贝叶斯公式：$P(A|B)=\frac{P(B|A)P(A)}{P(B)}$

全概率公式：若事件$A_i$互斥，且满足$\sum^N_{i=1}P(A_i)=1$则有：

$$P(B)=\sum^N_{i=1}P(B|A_i)P(A_i)$$

## 贝叶斯决策

想做的事情是，知道测试样本数据$\boldsymbol{x}$,尽可能地准确估计$P(c|\boldsymbol{x})$（c表示$\boldsymbol{x}$属于哪一类.可以直接建模$P(c|\boldsymbol{x})$,得到的是判别式模型。也可以先对联合概率$P(c,\boldsymbol{x})$建模，再算条件概率。

基于贝叶斯定理，$P(c|\boldsymbol{x})$可以写成

$$P(c|\boldsymbol{x})=\frac{P(c)P(\boldsymbol{x}|c)}{P(\boldsymbol{x})}$$

其中，$P(c)$是**类“先验”(prior)**概率；$P(\boldsymbol{x}\mid c)$是样本$\boldsymbol{x}$相对于类标记$c$的**类条件概率(class-conditional probability)**,或称为“**似然”(likelihood);**$P(x)$是用于归一化的“证据”(evidence)因子.**对给定样本$x$,证据因子$P(\boldsymbol{x})$与类标记无关**，因此估计$P(c\mid\boldsymbol{x})$的问题就转化为**如何基于训练数据$D$来估计先验$P(c)$和似然$P(\boldsymbol{x}\mid c)$.**

![](https://feishu.cn/file/L7bnbJ81iocUUSxgiymcMMOGnzh)

因此计算$P(\boldsymbol{x}|c)$需要用到极大似然估计法（这个其实就是这个类的数据是怎么分布的）

## 极大似然估计（MLE）

令 Dc 表示训练集 D 中第 c 类样本组成的集合，假设这些样本是独立同分布的，则参数 *θc* 对于数据集 Dc 的似然函数是

$$P(D_{c}\mid\boldsymbol{\theta}_{c})=\prod_{\boldsymbol{x}\in D_{c}}P(\boldsymbol{x}\mid\boldsymbol{\theta}_{c})\\LL(\boldsymbol{\theta}_{c})=\log P(D_{c}\mid\boldsymbol{\theta}_{c})=\sum_{\boldsymbol{x}\in D_c}\log P(\boldsymbol{x}\mid\boldsymbol{\theta}_c)$$

可以求得参数：

$$\hat{\boldsymbol{\theta}}_c=\arg\max_{\boldsymbol{\theta}_c} LL(\boldsymbol{\theta}_c) .$$

## 朴素贝叶斯分类器

$$P(c\mid\boldsymbol{x})=\frac{P(c) P(\boldsymbol{x}\mid c)}{P(\boldsymbol{x})}=\frac{P(c)}{P(\boldsymbol{x})}\prod_{i=1}^dP(x_i\mid c) ,$$

认为属性之间相互是独立的。

例题来看：

![](https://feishu.cn/file/LI6wbvJkmoczfPxBa48cChI0nCd)

我们要做的是$\argmax_{c\in \mathcal{Y}}P(c\mid\boldsymbol{x})=\frac{P(c)}{P(\boldsymbol{x})}\prod_{i=1}^dP(x_i\mid c) ,$求得在全部的类$\mathcal{Y}$中使得这个概率最大的类。

而对于所有的类来说，$P(\boldsymbol{x})$都一样，与他们无关，因此只需要计算

$$\argmax_{c\in \mathcal{Y}}P(c\mid\boldsymbol{x})=P(c)\prod_{i=1}^dP(x_i\mid c) ,$$

$P(c)$是类先验概率，意思是指c类样本在总的训练集当中的占比，因此可以求得：

$$P(好瓜=是）=\frac{8}{17}$$

$$P(好瓜=否）=\frac{9}{17}$$

然后为每个属性估计条件概率，即$P(x_i|c)$：

- 对于离散的属性：

$P_{青绿\mid是}=\frac38$……

- 对于连续的属性：

用高斯分布进行拟合，即分别算出来好瓜的高斯分布和坏瓜的高斯分布，再代入对应的点，计算出对应点的概率密度。

$$\begin{aligned}p_{\text{密度:}0.697|\text{是}} &=p(\text{密度}=0.697\mid\text{好瓜}=\text{是}) \\&=\frac1{\sqrt{2\pi}\cdot0.129}\exp\left(-\frac{(0.697-0.574)^2}{2\cdot0.129^2}\right)\approx1.959  \\\end{aligned}$$

![](https://feishu.cn/file/YmFAbO5aLo10B0xcyHjcEXWVnHh)

乘算出来对应概率，然后比较两个的大小，即可得到结果。

# **九、集成学习（这个要考，分值占15分）**

请看：[机器学习-集成学习 · 语雀](https://www.yuque.com/u21204340/ckgnfr/hl0i1e)
