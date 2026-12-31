---
title: "矩阵分析 | 计算数学基础（评论暂无）"
id: LWcjw6GehiILJ5ki63GcOFbJnrg
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/LWcjw6GehiILJ5ki63GcOFbJnrg"
objToken: PaE2dSYohoxVFFxeCZuc8F5Jnxf
objType: docx
source: catalog
---

> 🍃 本复习笔记本质上也是抄书笔记, 对知识点和可能的考点进行罗列, 不保证写的内容都会考, 但也尽量对可能的重点进行了猜测, 在部分内容加入了一些东西, 不感兴趣的话略过即可, 毕竟考试更重要.如有建议或者问题欢迎评论.高亮块部分是一些重点或易错点或例子或习题(取自PPT或课后习题), 难度简单或适中, 可以作为参考复习.请重点看下面的考纲中的出现"掌握"一词的知识点, 每个章节的考纲也会再贴一次.第三章, 第六章, 第八章不考, 看着就相当复杂且生僻的定理大概率也不考.文章的主体内容已经完工. 速通可以直接看这个, 保留了大概一半的信息:

一份应该准确的考点：

# 考试题型

- 判断 10 题，每个题 4 分
- 计算 5 题，每个题 4 分
- 证明 4 题，每个题 10 分

其中判断题覆盖范围较广, 是易错题, 需要对整本书相对不那么生僻的内容都要有印象.

> 📌 2024 春季学期考试判断题：这是需要动脑子的几个题. 供题者: 矩阵A
> 和A^*
> 的奇异值相同. 此题应该判对. 这是因为 AA^*
> 和A^*A
> 的特征值相同.\lim_{k\to\infty}A^k=0
> 当且仅当A
> 的谱半径大于等于 1. 此题判错.有限维向量范数都是等价的. 此题应该判对.

# 热心人士提供的笔记

作者:

> 😤 请牢记几种矩阵范数的计算方法! 不要记混了!

# 题外话

笔记作者

先说下计院开设的《计算数学基础》这门课程，看名字“计算数学”还以为是教数值分析的，结果是矩阵分析。至于这门课怎么样，讲课水平不做评价(但是老师真的很喜欢量子力学)，个人感觉教材选得不是很好。Roger的《矩阵分析》固然是好书，内容详实丰富，但对于计算机的学生而言显然过于偏理论了，工科生还是学些应用性质的比较好，再不济，可以选一些带有矩阵相关算法的书(这就又变成数值分析了)；同时这本教材内容相当详细，可以说详细得太过了，看的时候很容易被一些细节所纠缠；还有一个缺点就是，上面没有矩阵微积分的内容，这部分对工科学生还是相当重要的。

再说下矩阵分析的整体内容。矩阵分析重点在矩阵的性质上，在线性代数研究的实矩阵的特征值与特征向量、相似与对角化、正定与同余的基础上做**复推广**, 集中研究了酉矩阵(正交矩阵在$\mathbb{C}$上的推广), Hermite矩阵(实对称矩阵在$\mathbb{C}$上的推广)以及正规矩阵(酉矩阵是正规矩阵的特例), 同时研究了与这些特殊矩阵相关的等价关系, 特征值与特征向量的性质和复矩阵的正定; 范数一章相对其他部分较独立些.

根据布置练习题来看, 考试题目会很简单, 基本上只需要知道上课讲过的重点内容即可, 很多内容都可以类比线性代数中的东西做证明.

证明时, 要从基本的定义和性质出发去思考, 重点在于怎么把过程写得规范一些. 还注意到很多定理是关于存在性的, 可能需要用到**反证法**.

对PPT观察之后, 猜测:

- 出现 $Proof.?$的定理的证明要掌握
- 出现在PPT上的$\rm Problem$,$\rm Example$和$\rm{Exercise}$要会做.
- 明显不是对教材的重复的部分要重点看

# Notation

- $A^*$ 表示 $A$ 的共轭转置, 即 $A^*=(\overline{A})^T=\overline{(A^T)}$.
- $\mathrm{adj}(A)$ 表示 $A$ 的伴随矩阵.
- $M_{n}(\mathbb{F})$ 表示数域 $\mathbb{F}$ 上的 $n$ 阶方阵
- $M_{n,m}(\mathbb{F})$ 表示 $\mathbb{F}^{n\times m}$
- 矩阵的直和$\oplus$ : 若干矩阵的直和会得到一个块对角矩阵 $A\oplus B=\begin{bmatrix}A&O\\ O&B\end{bmatrix}$.
- $T$为三角矩阵, $U$为上三角矩阵, $L$为下三角矩阵

- 特殊矩阵:
| 酉矩阵$U$ | $UU^*=U^*U=I$ |
|-|-|
| Hermite矩阵$A$ | $A^*=A$ |
| 正规矩阵$A$ | $AA^*=A^*A$ |
| (复)对称矩阵$S$ | $S^T=S$ |
| (复)斜对称矩阵$S$ | $S^T=-S$ |
| 共轭正规矩阵$A$ | $AA^*=\overline{A^*A}$ |

- 特殊变换:
![](https://feishu.cn/file/R7cubeWoYofxRAxtsg6cCPy9nrb)

# 第0章 基础知识

> ✅ 了解本课程的教学目的、基本内容以及学习本课程应注意的问题;
> 了解矩阵分析与一些相关新 兴前沿交叉学科的联系及国内外研究的概况;
> **掌握**矩阵分析的基本概念，包括: 向量空间、矩阵、 行列式、秩、非奇异性、普通内积、分块矩阵、矩阵的特殊形式、基变换等

线性代数的基本知识浏览一遍基本上就差不多了, 重点应该会考其他章节. 下面列出一些需要特别注意的部分:

1. 秩的等价描述

   - $\operatorname{rank} A=r$
   - 存在 $r \times r$ 的子矩阵的行列式不为零, 所有 $(r+1)\times (r+1)$ 的子矩阵的行列式都为零.
   - 像空间$\text{range}A$的维数是$r$.
   - 零空间$N(A)$的维数是$n-r$.
   - $A$ 的列向量组或行向量组有且仅有$r$个线性无关的向量.
2. 线性方程组解的情况: 假设$A\in{M_{m,n}}$

   - 齐次线性方程组$Ax=0$:

     - $\text{rank}A=n$时, 仅有零解.
     - $\text{rank}A\lt{n}$时, 有非零解.
   - 非齐次线性方程组$Ax=b$:

     - $\text{rank}A\lt\text{rank}[A;b]$时, 无解.
     - $\text{rank}A=n$时, 有唯一解.
     - $\text{rank}A\lt{n}$时, 有无穷多解.
3. 矩阵非奇异的等价描述

   - $A$是非奇异的.
   - $\det A\ne 0$ .
   - $\operatorname{rank} A=n$ .
   - $A$ 的行向量组和列向量组都是线性无关的.
   - 像空间$\text{range}A$的维数为 $n.$
   - 零空间$N(A)$ 的维数是0.
   - $Ax=b$ 对任意 $b$ 都是相容的.
   - 若 $Ax=b$ 是相容的, 则 $Ax=b$ 有唯一解 $A^{-1}b.$
   - $Ax=0$ 只有零解.
   - $0$ 不是 $A$ 的特征值.

再补充一些其他可能会生疏的部分:

1. Cramer法则. 若 $A$ 为非奇异 $n$ 阶方阵, 则 $Ax=b$ 的解为 $x_i=\frac{\det(A\xleftarrow[i]{}b)}{\det (A)}{}$

其中 $A\xleftarrow[i]{}b$ 表示把 $A$ 的第 $i$ 列替换成 $b$.

1. 幂零矩阵和幂等矩阵的一些性质.

   - 幂零矩阵$A^k=O$:

     - 矩阵幂零当且仅当其特征值都是0.
     - 幂零矩阵的幂还是幂零矩阵.
   - 幂等矩阵$A^2=A$:

     - 幂等矩阵的特征值只有1或0.

     > ***PROOF*** $\lambda{x}=Ax=A^2x=\lambda{A}x=\lambda^2x$, 所以$(\lambda^2-\lambda)x=0$, 解得$\lambda=0,1$.

     - 幂等矩阵一定可以对角化.

     > **PROOF** 由于$A(A-I)=O$, 有不等式$r(A)+r(A-I)\leq{n}$; 又因为$A+(I-A)=I$, 有$r(A)+r(A-I)\geq{n}$. 所以$r(A)+r(A-I)={n}$. 由这个式子得到1和0的几何重数分别为$r(A)$和$r(A-I)$.
     >
     > 又因此1和0的代数重数分别大于等于$r(A)$和$r(A-I)$, 由于二者代数重数的和为$n$, 我们知道代数重数严格等于几何重数. 得证.
2. 秩和行列式相关的一些不等式和等式:

   1. 秩

      1. $A\in\mathbb{F}^{m\times n},$ 则 $\operatorname{rank} A\le \min\{m,n\}.$
      2. 对于矩阵$A,B$, 如果$AB=0$, 那么$r(A)+r(B)\leq{n}$。
      3. 设 $A\in\mathbb{F}^{m\times k},B\in\mathbb{F}^{k\times n},$ 则 $\operatorname{rank} A+\operatorname{rank} B-k\le \operatorname{rank}AB\le \min\{\operatorname{rank} A,\operatorname{rank} B\}.$
      4. (Frobenius不等式) 设 $A\in{M_{m,k}},B\in{M_{k,p}},C\in{M_{p,n}}$, 则 $\operatorname{rank} AB+\operatorname{rank} BC\le \operatorname{rank} B+\operatorname{rank} ABC,$ 当且仅当存在矩阵 $X,Y$ 使得 $B=BCX+YAB$ 时取等.
      5. 若 $A$ 为复矩阵, 则 $\operatorname{rank} A^*=\operatorname{rank} \overline{A}=\operatorname{rank} A^T=\operatorname{rank} A, \operatorname{rank} A^*A=\operatorname{rank} A.$
   2. 行列式

      1. $|A|=|A^*|=|A^{-1}|^{-1}$
      2. $|tA|=t^n|A|$
      3. (积性)$\det(AB)=\det{A}\cdot\det{B}$
      4. (\*Cauchy恒等式) $\det(A+xy^T)=\det(A)+y^T\det(A)A^{-1}x$
      5. 若 $A$ 为复方阵, 则 $\det A^*=\overline{\det A}.$
3. 特殊矩阵: 知道形式即可.

   - 置换矩阵: 每一行每一列仅有一个元素为 $1$, 其他元素均为 $0$. 同时也是正交矩阵(因为列向量组和行向量组可以看作是一组标准正交基).
   - 循环矩阵: 每一行都是上一行向前循环一步得到的.
   - Toeplitz矩阵: 对于序列 $\{a_k\}_{k=-n}^{n}$, Toeplitz矩阵 $T=(t_{ij})$ 满足 $t_{ij}=a_{j-i}$.
   - Hankel矩阵: 对于序列 $\{a_k\}_{k=0}^{2n}$, Hankel矩阵 $H=(h_{ij})$ 满足 $h_{ij}=a_{i+j-2}$
   - Hessenberg矩阵: 若 $A=(a_{ij})$ 满足对任意 $i>j+1$ 都有 $a_{ij}=0$, 则称 $A$ 为上Hessenberg矩阵, $A^T$ 为下Hessenberg矩阵.
   - 三对角矩阵既是上Hessenberg矩阵又是下Hessenberg矩阵, 有"三条相邻非零对角元".
   - Vandermonde矩阵: 对 $x_1,\cdots,x_n$, $A=(a_{ij})$ 满足 $a_{ij}=x_i^{j-1}$, $\det A=\prod_{1\le j<i\le n}(x_i-x_j)$.

# 第1章 特征值与特征向量

> ✅ 了解基变换和相似性的关系;
> 理解特征值-特征向量方程和特征多项式;
> **掌握**两个相似性的概念及基本性质;
> **掌握**矩阵可对角化和同时可对角化的概念;
> 理解矩阵同时可对角化和矩阵交换之间的联系;
> 了解特征向量的一些基本性质.

除了最基本的线代的内容, 还应该掌握的内容是**同时可对角化**, **Caylay-Hamilton定理的证明及应用**, **相似不变量(**包括rank, trace和det**)的证明, 左右特征向量的性质.**

特征是对线性变换的方向、大小的描述, 分别用特征向量和特征值表示. 先不纠结向量和矩阵的具体表示, 让我们从线性空间开始, 从头构建整个线性代数的体系.

## 引入-从线性空间到特征向量

编写

### 线性空间

线性空间是这样的一个集合: 上面定义了加法和数乘, 对这两种运算封闭, 有单位元, 可逆而且满足结合律和交换律, 而且这两种运算之间满足分配律.

直观上, **有单位元**说明线性空间包含原点 (一个点也可以称为一个线性空间), **可逆和运算封闭**说明线性空间是向四面八方无限延展的, **结合律和交换律**则是元素之间平等地位的体现, **分配律**是众多运算法则的基础.

**子空间**是空间的子集, 其本身也是一个空间; 原空间去掉这个子空间的所有分量后得到的成分——**补空间**还是一个空间. 反过来, 空间的**直和**是将不交的两个空间作合并, 这种合并类似于"空间中相交的两条直线确定一个平面".

空间的**维数**限制了空间延展的方向有几个, 例如二维空间中的向量的取值被限制在一个面上, 升维的方式是用一个不包含于它的一维空间去与它进行直和运算——这将会给向量们第三个方向的分量, 让它们可以取到整个空间中的值.

正是空间的这种延展性, 决定了少数的几个代表性元素就能代表整个空间, 例如任何一个向量都能和它的任意常数倍共同组成一条过原点的直线——也就是这个向量**张成**的空间.

**线性相关**与**线性无关**实际上就是在研究一个向量在张成空间的过程中对维数的**贡献**: 对于一组向量及其张成的空间, 如果某向量与它们线性相关, 那么这个向量就在它们所张成的空间中, 即使再加上它也不会帮助这个空间突破维数的限制; 如果某向量与这组向量线性无关, 那么它提供现有的空间之外的分量, 原来的空间中的任何一个向量加上新向量提供的分量都会离开原来的空间而进入更高维的空间.

一组向量张成空间的维数与向量本身的维数和向量的个数都无关, 而仅由线性无关向量的最大个数, 即向量组的**秩**决定. 将一组列向量并列起来写成矩阵的形式, 就能发现: 向量维数大于向量个数时, 表现为一些高维的向量张成了低维的空间; 向量个数大于向量维数时, 表现为一些低维的向量张成了不高于原维数的空间, 其中一部分向量被浪费了, 对这个空间毫无贡献. 这给人一种危机感: 除非向量维数等于向量个数 (即方阵的情形), 否则维数可能会越来越低.

$n$个线性无关的向量可以张成$n$维空间, $n$维空间中一定存在不唯一的一组$n$个向量, 将其称为**基底**.

基底在维数的基础上进一步决定了空间向四方延展的状态, 空间的直和和分解也对应着基向量集合的并集与分解. 至少在本书研究的范围内, 元素属于线性空间当且仅当它是基底的线性组合, 用数学的语言表示为:

$$\boldsymbol{x}=x_1\boldsymbol{e_1}+x_2\boldsymbol{e_2}+\cdots+x_n\boldsymbol{e_n}, \forall{\boldsymbol{x}}\in{V}$$

这个式子称为$\boldsymbol{x}$关于基底$\mathcal{B}=\{\boldsymbol{e_1},\boldsymbol{e_2},\cdots,\boldsymbol{e_n}\}$的**坐标表示**, $x_i$是向量在$\boldsymbol{e_i}$方向上的分量, 记作

$[\boldsymbol{x}]_{\mathcal{B}}=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix}$.

在向量的表示上, 使用默认的两两垂直的单位向量作为**自然基底**: 显然这些基向量在自己方向上的分量为1, 在其他向量上的分量为0.

向量$\boldsymbol{x}$, 坐标表示$[\boldsymbol{x}]_{\mathcal{B}}$, 基向量组成的矩阵$\boldsymbol{B}=[\boldsymbol{e_1},\boldsymbol{e_2},\cdots,\boldsymbol{e_n}]$的关系为:

$$\boldsymbol{x}=x_1\boldsymbol{e_1}+x_2\boldsymbol{e_2}+\cdots+x_n\boldsymbol{e_n}=\boldsymbol{B}[\boldsymbol{x}]_{\mathcal{B}}$$

> 💥 **向量分解的思想无比伟大.** 正因有了向量分解, 任何一种复杂信号的频域分析才成为可能, 难以处理的非初等函数变成多项式函数, 线性变换被规范在了正交向量组成的框架中. 它将会成为下一节的基础.
> 坐标表示还体现了将"歪斜"的向量变成两两垂直的"正交"分量这一**正交化**的思想. 在代数学中, 正交化是通过**投影**实现的, 例如我们熟知的**施密特正交化**和**傅里叶变换**, 它们都是通过内积求投影的体现.

> 示例:
>
> 在空间直角坐标系中, 一个向量关于自然基$\mathcal{B}=\left\{\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\1\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$的坐标表示是:
>
> $$\begin{bmatrix}2\\3\\7\end{bmatrix}=2\begin{bmatrix}1\\0\\0\end{bmatrix}+3\begin{bmatrix}0\\1\\0\end{bmatrix}+7\begin{bmatrix}0\\0\\1\end{bmatrix}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}\cdot\begin{bmatrix}2\\3\\7\end{bmatrix}$$
>
> 它关于另一组基$\mathcal{B_1}=\left\{\begin{bmatrix}9\\8\\5\end{bmatrix},\begin{bmatrix}2\\1\\1\end{bmatrix},\begin{bmatrix}6\\2\\4\end{bmatrix}\right\}$的坐标表示是:
>
> $$\begin{bmatrix}2\\3\\7\end{bmatrix}=2\begin{bmatrix}9\\8\\5\end{bmatrix}-23\begin{bmatrix}2\\1\\1\end{bmatrix}+5\begin{bmatrix}6\\2\\4\end{bmatrix}=\begin{bmatrix}9&2&6\\8&1&2\\5&1&4\end{bmatrix}\cdot\begin{bmatrix}2\\-23\\5\end{bmatrix}$$
>
> 在连续函数空间中, 函数$e^x$关于基底$\{1,x,x^2,\cdots\}$可分解为:
>
> $$e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$$
>
> 在全体信号组成的空间中, 任何一个信号$x(t)$关于基底$\{e^{j\omega{t}}\}$的分解为:
>
> $$x(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}X(\omega)e^{\mathrm{j}\omega t}d\omega\\X(\omega)=\int_{-\infty}^{\infty}x(t)e^{-\mathrm{j}\omega t}dt$$

### 线性变换

线性变换是从线性空间到另一个线性空间的函数$T$, 满足$T(\alpha_1\boldsymbol{x}_1+\alpha_2\boldsymbol{x}_2)=\alpha_1T(\boldsymbol{x}_1)+\alpha_2T(\boldsymbol{x}_2)$, **它在不破坏向量之间线性关系的同时, 将一个空间变成另一个空间**. 在线性变换下, 原空间可能被映射为另一个空间, 也可能映射到自身不变(例如每个向量长度减半的变换). 更多的情况是, 一个子空间在线性变换下保持不变, 它们被称为关于这个线性变换的**不变子空间**.

想象自然基这个"框架"在线性变换中发生的变化: 一个单位正方体 (或者单位正方形, 或者更高维的单位立方体) 被拉伸、扭转成不规则的平行六面体. 这个平行六面体的一束边就是新空间的基底, 六面体的体积被称为线性变换的**行列式**.

已知变换之后得到的向量, 可以借助这个立方体在几何上求解出变换前的向量, 这也就是**克拉默法则**的本质.

既然向量在基底下的分解系数$\alpha_i$不变, 那么我们只需要知道在线性变换中**基底变成了什么**即可.

> 以二维欧氏空间的旋转变换为例:
>
> 任意向量进行旋转之后, 绕原点逆时针旋转$\theta$. 那么基向量$\boldsymbol{e_1}=\begin{bmatrix}1\\0\end{bmatrix},\boldsymbol{e_2}=\begin{bmatrix}0\\1\end{bmatrix}$分别变成$\boldsymbol{e'_1}=\begin{bmatrix}\cos\theta\\\sin\theta\end{bmatrix},\boldsymbol{e'_2}=\begin{bmatrix}-\sin\theta\\\cos\theta\end{bmatrix}$. 我们将这两组基组成的矩阵记作$\boldsymbol{B}=\{\boldsymbol{e_1},\boldsymbol{e_2}\}$和$\boldsymbol{B'}=\{\boldsymbol{e'_1},\boldsymbol{e'_2}\}$.
>
> 根据线性代数的性质, 原向量$\boldsymbol{x}=x_1\boldsymbol{e_1}+x_2\boldsymbol{e_2}$变成了$\boldsymbol{x'}=x_1\boldsymbol{e'_1}+x_2\boldsymbol{e'_2}$, 具体的坐标表示如下:
>
> $$\boldsymbol{x'}=x_1\boldsymbol{e'_1}+x_2\boldsymbol{e'_2}=\boldsymbol{B}'[\boldsymbol{x}]_\mathcal{B}$$
>
> 根据坐标表示的定义, 有
>
> $$\boldsymbol{x'}=x_1\boldsymbol{e_1}+x_2\boldsymbol{e_2}=\boldsymbol{B}[\boldsymbol{x'}]_\mathcal{B}$$
>
> 由这两个式子解得
>
> $$[\boldsymbol{x'}]_\mathcal{B}=\boldsymbol{B}^{-1}\boldsymbol{B'}[\boldsymbol{x}]_\mathcal{B}$$
>
> 记$R=\boldsymbol{B}^{-1}\boldsymbol{B'}=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$, 那么$\boldsymbol{x'}=R\boldsymbol{x}$. 我们得到了旋转矩阵在自然基下的具体表示.

根据以上推导我们知道, 线性变换一定是可以用一组向量来表示的——那就是变换之后的基在原来的基之下的表示. 将这组向量并列, 得到线性变换对应的**矩阵表示**.

线性变换还可以是从低维到高维, 或者从高维到低维. 根据基底变换之后得到的向量组的秩, 也就是**矩阵的秩**, 可以研究整个线性变换将原空间变成了几维: 当矩阵**满秩**时, 线性变换不会丢失任何维度, 这个变换也是**可逆**的; 当矩阵不满秩时, 线性变换使原空间**坍缩到低维**, 丢失信息, 变换**不可逆**. 我们将变换后得到的空间称为**像空间**, 在变换过程中坍缩消失的空间称为**零空间**. 只要零空间存在, $Ax=0$有非零解, 矩阵就不再可逆. 这两种空间维数的和显然是原空间的维数, 这个等式被称为**秩-零化度定理**.

**求解线性方程组**是求逆变换的过程, 它当然要求目的向量$\boldsymbol{b}$存在于矩阵$\boldsymbol{A}$的像空间中, 也就是二者的**增广矩阵**秩不变. 也许在实际中这个条件过于苛刻, $\boldsymbol{b}$游离于$\boldsymbol{A}$的像空间之外, 那么我们至少要找到像空间中距离$\boldsymbol{b}$最近的点, 也就是$\boldsymbol{b}$到像空间的投影. 这是**最小二乘法**的本质.

在旋转矩阵的示例中, 我们将自然基作为了基底, 所以$\boldsymbol{B}$实际上是单位矩阵, 这使得计算既直观又简单. 但以自然基作为基底并非总是最优选择, 我们需要决定, 选取怎样的基底进行线性变换更容易一些.

> 同一种线性变换在选取不同基底的情况下, 会产生不同的矩阵表示. 这些矩阵互为**相似矩阵**.
>
> 对于基底$\mathcal{B'}=\{\boldsymbol{e'_1},\boldsymbol{e'_2},\cdots,\boldsymbol{e'_n}\}$, 可以将以$\mathcal{B'}$为基底的坐标表示$[x]_\mathcal{B'}$转化为以$\mathcal{B}$为基底的坐标表示$[x]_\mathcal{B}$的矩阵记作$_\mathcal{B}[I]_\mathcal{B'}$, 也就是$[x]_\mathcal{B}=_\mathcal{B}\![I]_\mathcal{B'}[x]_\mathcal{B'}$.
>
> 注意, 这个矩阵$_\mathcal{B}[I]_\mathcal{B'}$对应的线性变换是一个恒等变换.
>
> 变换$T$在基底$\mathcal{B}$和基底$\mathcal{B'}$下的矩阵表示分别为$_\mathcal{B}[T]_\mathcal{B}$和$_\mathcal{B'}[T]_\mathcal{B'}$, 那么
>
> $$[T(x)]_\mathcal{B'}=_\mathcal{B}\![I]_\mathcal{B'}[T(x)]_\mathcal{B}$$
>
> 根据向量线性变换之后的线性表示, 换掉$T(x)$的矩阵表示得
>
> $$_\mathcal{B}[T]_\mathcal{B}[x]_\mathcal{B}={_\mathcal{B}[I]_\mathcal{B'}}{_\mathcal{B'}\![T]_\mathcal{B'}}[x]_\mathcal{B'}$$
>
> 进而
>
> $${_\mathcal{B}[T]_\mathcal{B}}{_\mathcal{B}[I]_\mathcal{B'}[x]_\mathcal{B'}}={_\mathcal{B}[I]_\mathcal{B'}}{_\mathcal{B'}\![T]_\mathcal{B'}}[x]_\mathcal{B'}$$
>
> 由于对所有的$x$都满足这个式子, 也就是说${_\mathcal{B}[T]_\mathcal{B}}{_\mathcal{B}[I]_\mathcal{B'}}$和${_\mathcal{B}[I]_\mathcal{B'}}{_\mathcal{B'}\![T]_\mathcal{B'}}$是相等的矩阵. 这就是我们所说的矩阵相似当且仅当存在可逆的$S$, 使得$BS=SA$, 即
>
> $A=S^{-1}BS$.

有一类向量的线性变换很容易, 它们满足$T(\boldsymbol{x})=\lambda\boldsymbol{x}$. 进行这样的变换很容易. 为此, 我们希望找到一组满足这个规律的基底$\{\boldsymbol{x_i}\}$, 使得$T(\boldsymbol{x_i})=\lambda_i\boldsymbol{x_i},\forall{i=1,2,\cdots,n}$. 这样, 就有

$$\begin{aligned}T(\boldsymbol{x})=&T(\alpha_1\boldsymbol{x}_1+\cdots+\alpha_n\boldsymbol{x}_n)\\=&\alpha_1T(\boldsymbol{x}_1)+\cdots+\alpha_nT(\boldsymbol{x}_2)\\=&\alpha_1\lambda_1\boldsymbol{x}_1+\cdots+\alpha_n\lambda_n\boldsymbol{x}_n\end{aligned}$$

**这样的向量分解是有益的, 其中的向量$\boldsymbol{x_i}$被称为特征向量, $\lambda_i$被称为与之相关的特征值.** 如何得到特征向量, 以及它们有怎样的性质, 成为了我们要研究的核心.

## 特征向量

### 基本概念

设$A\in M_n$. 若存在数$\lambda\in\mathbb{C}$和向量$x\neq0$满足

$$Ax=\lambda{x}$$

那么$\lambda$被称为$A$的**特征值**, $x$是与特征值$\lambda$相关的**特征向量**. $\langle\lambda,x\rangle$被称为$A$的**特征对**, $\lambda$的集合$\sigma(A)$被称为$A$的**谱**, 最大的特征值绝对值$\rho(A)=\max\{|\lambda|:\lambda\in\sigma(A)\}$被称为**谱半径**.

> 💡 向量$x$一定不唯一, 事实上一个特征值对应的是一个子空间内的全部向量, 例如一个向量的任何纯量倍数或者两个向量的任意线性组合等. 这些子空间被称为这个特征值的**特征子空间**. 特征子空间是一种特殊的不变子空间, 在这个空间中的表示矩阵为单位矩阵的纯量倍数. 其维数被称为特征值的**几何重数**. 几何重数为了方便我们在其中选取合适的特征向量, 例如单位向量等.

### 多项式相关性质

$p_A(t)=\det(tI-A)$称为方阵$A\in{M_n}$的**特征多项式**, $p_A(t)=0$称为**特征方程**. 特征方程的零点就是矩阵的特征值. 由代数基本定理和韦达定理, 每个$n$阶矩阵在复数域中恰好有$n$个特征值, 单个特征值作为重根的重数称为**代数重数**.

> ❓ **代数基本定理**
> $n$次非零复系数多项式$f(z)=a_0+a_1z^1+\cdots+a_nz^n(a_n\neq0,n\geq1)$在$\mathbb{C}$上恰有$n$个零点.
> 这产生了多项式的另一种形式：$f(z)=(z-z_1)(z-z_2)\cdots(z-z_n),z_i\in\mathbb{C}$
> **韦达定理**
> 高次多项式根与系数的关系如下:
> $$\begin{cases}z_1+z_2+\cdots+z_n=-\dfrac{a_{n-1}}{a_n}\\z_1z_2+z_1z_3+\cdots+z_{n-1}z_n=\dfrac{a_{n-2}}{a_n}\\\cdots,\\z_1z_2\cdots{z_n}=(-1)^n\dfrac{a_0}{a_n}\end{cases}$$
> 以上第k个等式中, 左边的部分被称为**关于**$z_1,z_2,\cdots,z_n$**的第k个初等函数, 记作**
> $$S_k(z_1,z_2,\cdots,z_n)=\sum_{1\leq{i_1}\leq\cdots\leq{i_k}\leq{n}}\prod^k_{j=1}\lambda_{i_j}$$

1. $p(t)$是关于$t$的$k$次多项式, 那么:

   1. 如果$\langle\lambda, x\rangle$是$A\in{M_n}$的特征对, 那么$\langle{p(\lambda)},x\rangle$是$p(A)$的特征对;
   2. 如果$\langle\mu, x\rangle$是$p(A)$的特征对, 那么存在$\lambda\in{\sigma(A)}$使得$p(\lambda)=\mu$, $\langle\lambda, x\rangle$是$A\in{M_n}$的特征对.
2. $A\in{M_n}$奇异当且仅当$0\in\sigma(A)$.

> ***PROOF*** 矩阵奇异当且仅当$Ax=0$有非零解, 也就等价于有0特征值.

1. 给定$A\in{M_n}$以及$\lambda,\mu\in\mathbb{C}$, 那么$\lambda\in\sigma(A)$当且仅当$\lambda+\mu\in\sigma(A+\mu{I})$.
2. 复矩阵一定存在特征值. 事实上, 对于每个给定的非零的$y\in\mathbb{C}^n$, 存在一个至多$n-1$次的多项式$g(t)$, 使得$g(A)y$是$A$的特征向量.
3. 特征方程$p_A(t)=t^n-(\text{tr}A)t^{n-1}+\cdots+(-1)^n\det(A)$, 也就是说矩阵的迹$\text{tr}(A)$是特征值之和, 行列式$\det(A)$是特征值之积.
4. 矩阵$A\in{M_n}$的$C_n^k$个$k$阶主子式之和记作$E_k(A)$, 那么关于$A$的特征值有

$S_k(\lambda_1,\cdots,\lambda_n)=E_k(A),k=1,2,\cdots,n$

这其实是性质5的推广.

1. 设$A\in{M_n}$, 则存在$\delta\gt0$, 使得$\forall\varepsilon\in\mathbb{C}$且$0\lt|\varepsilon|\lt\delta$, $A+\varepsilon{I}$非奇异.
2. 设$\lambda\in\sigma(A)$的代数重数为$k$, 那么$\text{rank}(A-\lambda{I})\geq{n-k}$, 当且仅当$k=1$时取等.

### 相似

相似矩阵是同一个线性变换在不同基下的表示, 这在本章的引入部分有[详细解释](https://uestc.feishu.cn/docx/AKiidsE4hoaU4kxUw7zcKW16nke#part-W6wpdVnRPoBAIDxnzDoct0Thnjf).

我们称矩阵$A,B\in{M_n}$**相似**, 当且仅当存在非奇异的$S\in{M_n}$, 使得

$$B=S^{-1}AS$$

, 记作$A\sim{B}$.

从$A$到$S^{-1}AS$的变换称为$S$给出的**相似变换**.

1. 相似变换是等价变换, 这将$M_n$划分为若干等价类.

> ***PROOF*** 直接使用等价关系的三条定义.

1. 相似的矩阵有如下性质:特征值相同的矩阵不一定相似, 一个反例是$\begin{bmatrix}0&1\\0&0\end{bmatrix}$和$\begin{bmatrix}0&0\\0&0\end{bmatrix}$.

   1. 特征多项式相同, 事实上特征值相同.

   > ***PROOF*** 注意到 $tI-B=S^{-1}(tI-A)S$即可

   1. 行列式相同, 迹相同, 秩相同. 这是上一条性质的直接推论.
   2. 0矩阵和单位矩阵只相似于它自己.

### 对角化

相似于对角阵的矩阵称为是**可对角化的**.

矩阵$A,B\in{M_n}$**可同时对角化**, 指的是存在一个非奇异的$S\in{M_n}$, 使得$S^{-1}AS$和$S^{-1}BS$都是对角矩阵. 一族矩阵$\mathcal{F}\subseteq{M_n}$可同时对角化, 指的是存在一个非奇异的$S\in{M_n}$, 使得$\forall{A}\in\mathcal{F},S^{-1}AS$是对角矩阵.

1. 任何矩阵$A\in{M_n}$都和一个形如$\begin{bmatrix}\Lambda&C\\0&D\end{bmatrix}$的矩阵相似, 其中$\Lambda=\{\lambda_1,\cdots\lambda_k\}$是$A$的某些特征值组成的对角阵, 当且仅当$A$存在$k$个线性无关的特征向量. 进一步, **矩阵可对角化当且仅当存在$\boldsymbol{n}$个线性无关的特征向量**, 这些向量作为列组成了相似矩阵$S$.
2. 具有$n$个不同特征值的矩阵$A\in{M_n}$可对角化.

> ***PROOF*** 这需要前置引理: 相伴于不同特征值的特征向量是线性无关的.
>
> 引理的证明方式是假设存在$\alpha_1,\alpha_2,\cdots,\alpha_k$, 使得$\alpha_1x^{(1)}+\alpha_2x^{(2)}+\cdots+\alpha_kx^{(k)}=0$, 只需证明每个$\alpha_j=0$即可.
>
> 为证明$\alpha_j=0$, 构造矩阵$B_j=\prod_{1\leq{i}\leq{k}, i\neq{j}}(A-\lambda_iI)$, 那么
>
> $$\begin{aligned}0&=\alpha_1x^{(1)}+\alpha_2x^{(2)}+\cdots+\alpha_kx^{(k)}\\&=B_j(\alpha_1x^{(1)}+\alpha_2x^{(2)}+\cdots+\alpha_kx^{(k)})\\&=\alpha_1{B_j}x^{(1)}+\alpha_2{B_j}x^{(2)}+\cdots+\alpha_k{B_j}x^{(k)}\\&=\alpha_j{B_j}x^{(j)}\end{aligned}$$
>
> 引理得证. 根据引理以及可对角化的充要条件即可证明命题.
>
> 如果矩阵的不同特征值不足$n$个, 也可能可对角化. 例如与$\begin{bmatrix}1&0&0\\0&2&0\\0&0&2\end{bmatrix}$相似的任何矩阵.

1. 矩阵的直和$B=\begin{bmatrix}B_1&&0\\&\ddots&\\0&&B_d\end{bmatrix}$可对角化, 当且仅当$B_1,\cdots,B_d$都可以对角化.
2. 两个可对角化的矩阵可同时对角化, 当且仅当它们可交换; 矩阵族可同时对角化, 当且仅当族内矩阵两两可交换.

注意"两个矩阵都可以对角化"是不可缺少的前提条件, 例如不可对角化的矩阵和单位矩阵可交换, 但显然它们不可同时对角化.

> 💡 需要掌握的证明:
> 1. 使用可对角化的充要条件证明可对角化.
> 2. 证明矩阵不可对角化. 一般通过反证法, 说明和特征值组成的对角阵相似之后产生的后果即可.
> 3. 若要证明矩阵相似, 先考虑用定义证明, 若难证, 对于可对角化矩阵只需判断特征值是否完全相同即可. 矩阵不可对角化的情况估计不会考.

### 不变子空间

对于给定的$A\in{M_n}$, 称子空间$W\subseteq\mathbb{C}^n$是$A$-**不变子空间**, 如果$\forall{w}\in{W}$, $Aw\in{W}$. $\{0\}$和$\mathbb{C}^n$是平凡的不变子空间.

如果对$\mathcal{F}$的任何矩阵, 子空间$W\subseteq\mathbb{C}^n$都不变, 那么称$W$是$\mathcal{F}$-**不变子空间**. 矩阵族$\mathcal{F}$**可约**当且仅当有一个非平凡的子空间$W\subseteq\mathbb{C}^n$是$\mathcal{F}$-不变的.

1. $A\in{M_n}$相似于分块矩阵$\begin{bmatrix}B&C\\0&D\end{bmatrix},B\in{M_k}$, 当且仅当$\mathbb{C}^n$有$k$维$A$-不变子空间.
2. 非零的$A$-不变子空间$W\subseteq\mathbb{C}^n$中, 存在某个向量是$A$的特征向量.
3. 一个给定的族$\mathcal{F}$是可约的, 当且仅当存在某个$k\in\{2,\cdots,n-1\}$以及非奇异的$S\in{M_n}$, 将每个$A\in\mathcal{F}$同时对角化成$\begin{bmatrix}B&C\\0&D\end{bmatrix},B\in{M_k}$的形式.

更进一步的知识不会再考了.

### 左右特征向量

$\lambda$的几何重数是特征空间的维数, 也就是$\lambda{I}-A$的零空间的维数, 根据秩-零化度定理, 它等于$n-\text{rank}(A-\lambda{I})$. 关于零空间的[介绍](https://uestc.feishu.cn/docx/AKiidsE4hoaU4kxUw7zcKW16nke#Z4g2dP6tFongh6xI7leci4adnBh)可以在引入部分见到. 之前已经证明过特征值的**几何重数小于等于代数重数, 矩阵可对角化当且仅当它的所有特征值的几何重数等于代数重数**.

> 矩阵所有特征值的几何重数等于代数重数的矩阵, 称为**无亏的**; 几何重数均为1时, 称为**无损的**.

至此, 介绍的特征向量默认是**右特征向量**, 相对的还有**左特征向量**, 用式子$y^*A=\mu{y^*}$定义.

左右特征向量有如下性质:

1. 若$Ax=\lambda{x},x^*A=\mu{x^*}$, 那么$\lambda=\mu$.
2. **双正交原理** 给定$A\in{M_n}$, 非零向量$x,y\in\mathbb{C}^n$, 标量$\lambda,\mu\in\mathbb{C}$, 满足$\begin{cases}Ax=\lambda{x}\\y^*A=\mu{y^*}\end{cases}$, 如果$\lambda\neq\mu$, 那么$y^*x=0$.

> ***PROOF*** 注意到, $\begin{cases}y^*Ax=y^*\lambda{x}\\y^*Ax=\mu{y^*}x\end{cases}\Rightarrow(\lambda-\mu)y^*x=0$.

1. **相似矩阵的特征向量** 给定$A,B\in{M_n}$相似, 有非奇异的矩阵$S\in{M_n}$, 使得$B=S^{-1}AS$. 那么:

   1. 对于$A$相伴于$\lambda$的右特征向量$x$, $Sx$是$B$相伴于$\lambda$的右特征向量;
   2. 对于$A$相伴于$\mu$的左特征向量$y$, $S^{-*}y$是$B$相伴于$\mu$的左特征向量.

> 🍃 本章作业习题:
> 1. 求证特征向量的纯量倍数还是与原来的特征值相伴的特征向量.
> 2. 求矩阵$A=\begin{bmatrix}7&-2\\4&1\end{bmatrix}$一个与5相伴的特征向量.
> 3. 若$A\in{M_n}$的谱$\sigma(A)=\{1,-1\}$, 求$\sigma(A^2)$.
> 4. 求证幂等矩阵的特征值只有0或者1, 说明为什么$I$是惟一的非奇异幂等矩阵.
> 5. 求证幂零矩阵的特征值全为0, 给出一个非零的幂零矩阵的例子, 并说明为什么零矩阵是唯一的幂等幂零矩阵.
> 6. 求证$\text{tr}(AB)=\text{tr}(BA)$; 求证迹和行列式是相似不变量.
> 7. 说明$\begin{bmatrix}0&1\\0&0\end{bmatrix}$不可对角化.
> 8. 给出一个可对角化但不是有不同特征值的矩阵的例子.
> 9. 如果$A,B\in{M_n}$可同时对角化, 求证它们可交换.
> 10. 求证如果$A\in{M_n}$可对角化, 且$\lambda\in\mathbb{C}$, 那么$A$与$\lambda{I}$可同时对角化.
> 11. 给出两个不可同时对角化的交换矩阵的例子.
> 12. 设奇异矩阵$A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$和$B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$, 求证$AB$和$BA$不相似, 但它们有同样的特征值.

# 第2章 酉矩阵、酉相似和酉等价

> ✅ 了解相似性与酉相似的关系；
> **掌握**酉矩阵、酉等价的基本概念；
> 理解酉矩阵的几个等价刻画；
> **熟练和重点掌握**Schur酉三角化定理、理解Schur定理的几个应用；
> 了解柯莱-哈密尔顿定理的证明及证明中的相关注意事项；
> **掌握**正规矩阵的基本概念；
> **熟练掌握**正规矩阵的谱定理和厄米特矩阵的谱定理；
> 了解QR分解和QR算法。

正交矩阵是$\mathbb{R}^n$上的等距变换, 酉矩阵是$\mathbb{C}^n$上的等距变换, 应类比正交矩阵的性质去掌握酉矩阵的性质.

酉相似是特殊的相似关系, 它对应实矩阵的"实正交相似", 当然我们没有学过所谓的实正交相似, 但是我们知道实对称矩阵一定可以对角化, 实对称矩阵与对角阵的相似关系就是一个"实正交相似", 即若$A$是实对称矩阵, 则存i在正交矩阵$C$使得$A=C\Lambda{C}^T$, 对应到复矩阵中, 又会涉及到Hermite矩阵, 这也正体现了酉矩阵和Hermite矩阵有着密不可分的关系.

正规矩阵具有相当良好的性质, 它是酉矩阵和(斜)Hermite矩阵的一般化, 它满足的性质对应到Hermite矩阵中被称为谱定理, 和实对称矩阵的性质是一脉相承的: **特征值为实数; 特征向量相互正交; 一定可以(酉/实正交)相似对角化.**

根据前面介绍的线性变换内容, 酉相似实际上与给定的复线性空间上的一组标准正交基到另一组标准正交基的变换相对应; 酉等价考虑了不同的线性空间$V_1,V_2$, 它对应了$V_1$的标准正交基到$V_2$的标准正交基的变换, 相比酉相似而言更加一般化, 可以处理一些更一般的情形.

## 酉矩阵

1: $U\in\mathbb{R}^{n\times n}$ 是酉矩阵, 则下面的命题是相互等价的:

- $U$ 非奇异且 $U^{\star}=U^{-1}.$
- $U^{\star}U=I.$(**按照课本, 该条为原始定义**)
- $U^{\star}$ 是酉矩阵.
- $U$ 的行向量组和列向量组都是标准正交的.
- 对于任意 $x\in \mathbb{R}^n,$ 都有 $\|x\|_2=\|Ux\|_2.$ 这意味着将酉变换(线性变换对应的矩阵为酉矩阵)施加于任意向量, 不改变其范数.

> ⭐ 需要会通过酉矩阵的定义证明下面的命题(酉矩阵的性质).
> **PROP1** 若 $U,V$ 都是酉矩阵, 则 $UV$ 是酉矩阵.
> **PROP2** 若$U$为酉矩阵, 证明$U^T,\overline{U},U^{-1},U^*$均为酉矩阵.
> **PROP3** 酉矩阵的特征值总满足$|\lambda|=1$.
> **PROP4** 酉矩阵的行列式为$\pm1$.

### 特殊的酉矩阵

1: Givens旋转矩阵. 证明Givens旋转矩阵为酉矩阵.

2: Householder矩阵: $U_w=I-2(w^{\star}w)^{-1}ww^{\star}.FEISHU_PROTECT_18\sum_{1\le i\le n}\sum_{1\le j\le m}|a_{ij}|^2=\sum_{1\le i\le n}\sum_{1\le j\le m}|b_{ij}|^2FEISHU_PROTECT_19\mathrm{tr}(A^*A)=\sum_{1\le j\le m}\alpha_j^*\alpha_j=\sum_i\sum_j \overline{a_{ij}}a_{ij}=\sum_i\sum_j|a_{ij}|^2FEISHU_PROTECT_20T_1=\left[\begin{array}{lll}1 & 1 & 4 \\0 & 2 & 2 \\0 & 0 & 3\end{array}\right], \quad T_2=\left[\begin{array}{ccc}2 & -1 & 3 \sqrt{2} \\0 & 1 & \sqrt{2} \\0 & 0 & 3\end{array}\right], U=\frac{1}{\sqrt{2}}\left[\begin{array}{ccc}1 & 1 & 0 \\1 & -1 & 0 \\0 & 0 & \sqrt{2}\end{array}\right]FEISHU_PROTECT_21\begin{aligned}p_A(A)&=\prod_i(UTU^*-\lambda_iI)\\&=\prod_i(UTU^*-U(\lambda_iI)U^*)\\&=\prod_iU(T-\lambda_iI)U^*\\&=U(T-\lambda_1I)\cdots(T-\lambda_nI)U^*\\&=Up_A(T)U^*\end{aligned}FEISHU_PROTECT_22\begin{aligned}& A^{-1}=-\frac{1}{2} A+\frac{3}{2} I=\left[\begin{array}{cc}0 & -1 / 2 \\1 & 3 / 2\end{array}\right] \text {, } \\& A^{-2}=\left(-\frac{1}{2} A+\frac{3}{2} I\right)^2=\frac{1}{4} A^2-\frac{3}{2} A+\frac{9}{4} I=\frac{1}{4}(3 A-2 I)-\frac{3}{2} A+\frac{9}{4} I \\& =-\frac{3}{4} A+\frac{7}{4} I \\&\end{aligned}FEISHU_PROTECT_23A^{-1},B$可交换.
> $$AB=BA\Rightarrow{B=ABA^{-1}}\Rightarrow{A^{-1}B=BA^{-1}}$$
3: 证明$\mathrm{tr}(AB-BA)=0$.
> 实际上就是证明$\mathrm{tr}(AB)=\mathrm{tr}(BA)$. 这是一个布置过的习题.
</callout>

## 正规矩阵

1: **定义** 满足$AA^*=A^*A$的方阵称为正规矩阵. 有下面一些性质:

- 正规矩阵类在酉相似下是封闭的, 即若一个矩阵酉相似于一个正规矩阵, 那么该矩阵也为正规矩阵.
- 酉矩阵, Hermite矩阵, 斜Hermite矩阵都是正规矩阵, 也就是说, **正规矩阵是这三类矩阵的推广**.

### 矩阵有正规性的等价条件

- **谱定理**:$A$是可酉对角化的.
- $\sum_i\sum_j|a_{ij}|^2=\sum_{1\le i\le n}|\lambda_i|^2$
- $A$有$n$个标准正交的特征向量.

2: 正规矩阵的谱分解: $A=U\Lambda{U^*}$, 其中$\Lambda$为对角阵.

3: **两个正规矩阵酉相似当且仅当它们有相同的特征值**.

> ❗ 谱定理指出, 正规矩阵其实就是关于某个规范正交基是对角阵的矩阵, 也就等价于可以酉对角化.
> 因此对于正规矩阵来说, 只要特征值一致, 就相似于同一个对角矩阵, 也就能保证相似. 所以对于正规矩阵来说, 酉相似和相似等价.
> 由此可以推得: Hermite矩阵, 酉矩阵和斜Hermite之间酉相似当且仅当相似. 这些都可以用性质3得出. 性质3的证明如下:
> > ***PROOF*** 首先, 对于正规矩阵$B=V\Sigma{V^*}$, 如果$A=UB{U^*}$酉相似于$B$, 那么$A=(UV)\Sigma(UV)^*$, 说明二者特征值组成的对角矩阵一致.
> >
> > 另一方面, 如果两正规矩阵有相同的特征值, 那么有分解$A=U\Lambda{U^*}$和$B=V\Lambda{V^*}$. 由此, $A=(UV^*)B(UV^*)^*$, 即二者相似.

**\*Fuglede-Putnam 定理** 对于两个满足某种缠绕关系的正规矩阵而言, 它们的共轭转置也满足相同的缠绕关系.

> 形如$AX=XB$的等式称为缠绕关系.

> 🍃 **正规矩阵部分的习题**
> > PPT 151页到152页
> 1. 求证$A \in M_n$正规当且仅当对任意$x \in \mathbb{C}^nFEISHU_PROTECT_25\Sigma=\begin{cases}\Sigma_q,&m=n\\[\Sigma_q,0],&m>n\\[\Sigma_q,0]^T,&m<n\end{cases}FEISHU_PROTECT_26(A^*A)^*=A^*(A^*)^*=A^*A;FEISHU_PROTECT_27\begin{aligned}Ax&=\lambda{x}\\\Rightarrow(Ax)^*&=(\lambda{x})^*\\\Rightarrow{x}^*A^*&=\overline\lambda{x^*}\\\Rightarrow{x}^*A&=\overline\lambda{x^*}\\\Rightarrow{x}^*Ax&=\overline\lambda{x^*}x\\\Rightarrow{x}^*\lambda{x}&=\overline\lambda{x^*}x\\\Rightarrow\lambda&=\overline\lambda\end{aligned}FEISHU_PROTECT_28\begin{cases}A\boldsymbol{x}=\lambda_1\boldsymbol{x}\\A\boldsymbol{y}=\lambda_2\boldsymbol{y}\end{cases}\\\Rightarrow{y}^*A^*=\overline\lambda_2{y^*}\\\Rightarrow{y}^*A=\lambda_2{y^*}\\\Rightarrow{y}^*Ax=\lambda_2{y^*}x\\\Rightarrow{y}^*\lambda_1x=\lambda_2{y^*}x\\\Rightarrow(\lambda_1-\lambda_2){y^*}x=0\\\Rightarrow{y^*}x=0\\FEISHU_PROTECT_29\lambda_k=\min_{S\subset\mathbb{C}^n\land\dim{S}=k}\max_{x\ne0\land{x}\in{S}}\frac{x^*Ax}{x^*x}FEISHU_PROTECT_30\lambda_k=\max_{S\subset\mathbb{C}^n\land\dim{S}=n-k+1}\min_{x\ne0\land{x}\in{S}}\frac{x^*Ax}{x^*x}FEISHU_PROTECT_31\lambda_{i-j+1}(A)+\lambda_{j}(B)\le\lambda_i(A+B)FEISHU_PROTECT_32\lambda_{1}(A)+\lambda_{1}(B)\le\lambda_1(A+B)\leq\lambda_{1}(A)+\lambda_{2}(B)\le\lambda_2(A+B)\leq\lambda_{2}(A)+\lambda_{2}(B)\\\lambda_{1}(A)+\lambda_{1}(B)\le\lambda_1(A+B)\leq\lambda_{2}(A)+\lambda_{1}(B)\le\lambda_2(A+B)\leq\lambda_{2}(A)+\lambda_{2}(B)\\FEISHU_PROTECT_33\lambda_i(A+B)\leq\lambda_{i+\pi}(A)FEISHU_PROTECT_34\lambda_{i-\nu}(A)\leq\lambda_i(A+B)FEISHU_PROTECT_35\lambda_i(A+B)\leq\lambda_{i+\pi}(A)FEISHU_PROTECT_36\lambda_{i-r}(A)\leq\lambda_i(A+B)FEISHU_PROTECT_37\begin{aligned}&\lambda_{i}(A)\le \lambda_i(A+zz^*)\le\lambda_{i+1}(A),1\le i\le n-1,\\&\lambda_n(A)\le\lambda_n(A+zz^*)\end{aligned}FEISHU_PROTECT_38\begin{aligned}&\lambda_1(A-zz^*)\leq\lambda_1(A)\\&\lambda_{i-1}(A)\leq\lambda_i(A-zz^*)\leq\lambda_i(A),i=2,\cdots,n\end{aligned}FEISHU_PROTECT_39\lambda_i(zz^*)=\begin{cases}0,&1\le i\le n-1\\z^*z,&i=n\end{cases}FEISHU_PROTECT_40\lambda_i(A)\leq\lambda_i(A+B)FEISHU_PROTECT_41\lambda_i(A)+\lambda_1(B)\leq\lambda_i(A+B)\leq\lambda_i(A)+\lambda_n(B)FEISHU_PROTECT_42\lambda_i(A)\leq\lambda_i(B)\lt\lambda_{i+n-m}(A),i=1,\cdots,mFEISHU_PROTECT_43\lambda_i(A)\leq\lambda_i(B_m)\leq\lambda_{i+n-m}(A),i=1,\cdots,mFEISHU_PROTECT_44*$同余当且仅当存在非奇异矩阵$S$使得$A=SBS^*$.
> - **共轭相似**
>
> 此外还有我们学过的同余的概念: $A,B$同余当且仅当存在非奇异矩阵$S$使得$A=SBS^T$, 这又被称为T同余.
>
> 与同余相关的等价关系, 一般用到的是转置或者共轭转置; 与相似相关的等价关系, 一般用到的是逆. **请证明上面的关系是等价关系**.
>
> ### 酉同余与复对称矩阵
>
> 类似于酉相似在Hermite矩阵的研究中是一个很自然的等价关系(**Hermite矩阵类在酉相似下是封闭的**), 酉同余在复对称矩阵(或复斜对称矩阵)的研究中也是一个很自然的等价关系(**复对称矩阵类在酉同余下是封闭的**).
>
> 实矩阵的同余的概念是由二次型的线性变换引出的, 而二次型的矩阵一定是实对称矩阵, 因此我们很早就用同余来研究实对称矩阵了. **下面描述任意方阵一定可以与什么样的矩阵酉同余.**
>
> **Youla🤩定理** 对于$A\in M_n$, 假设$A\overline{A}$至少有$p$个非负的实特征值为$\lambda_1,\cdots,\lambda_p$, $p\in\{1,\cdots,n\}$, 则存在酉矩阵$U$使得
>
> $$A=U\begin{bmatrix}\Delta&\bigstar\\0&\Gamma\end{bmatrix}U^T$$
>
> 其中$\Delta\in M_p$不存在或者是以$\lambda_i$的平方根为对角元的上三角矩阵. 同样$\Gamma$不存在或者是一个块上三角矩阵, 其对角块满足$\Gamma_{ii}\in{M_2}$. 同时${\Gamma_{ii}\overline{\Gamma}_{ii}}$有一对共轭复特征值或者一对相同的负特征值, 其形式根据这些特征值确定.
>
> <callout emoji="❗">
> Youla定理在酉同余中的地位就犹如Schur三角化定理在酉相似中的地位, 因为我们通过Schur三角化定理推出的[实Schur型](https://uestc.feishu.cn/docx/AKiidsE4hoaU4kxUw7zcKW16nke#YT34dnMByofGTmxgXhzc826rn4b), 与Youla定理的结论十分相似:
> - 前者的结论是任意复方阵都可以酉相似于一个块上三角矩阵, 且对角元上的每一个块都是$1\times1$或$2\times2$的.
> - 后者的结论可以描述为: 任意$A\bar{A}$的非负特征值个数确定了的复矩阵$A$都可以酉同余于一个块上三角矩阵, 且对角元上的每一个块都是$1\times1$或$2\times2$的, 并且有特殊的形式.
> 两者不同的地方是, Schur三角化定理得到的块三角矩阵的对角块形式相对于Youla定理更为简单, 前者由特征值唯一严格决定, 后者不是.

### 复对称矩阵

为迎合复数域共轭转置的规则, 将实对称矩阵推广到复数域的时候, 引入了Hermite矩阵的概念, 而将复数域上转置等于自身的矩阵称为**复对称矩阵**. 与hermite矩阵到正规矩阵的推广类似, 将它推广至共轭正规矩阵.

**共轭正规矩阵**$A$是共轭正规的当且仅当$AA^*=\overline{A^*A}$.

其性质有:

- 酉矩阵, 实正规矩阵, 以及复(斜)对称矩阵都是共轭正规矩阵.
- 任意复矩阵都与一个复对称矩阵相似.这个性质可以说明复对称矩阵的Jordan标准型并没有什么特殊之处. 它还有两个推论:实对称矩阵一定是可以对角化的, 关于复对称矩阵是否可以对角化.

  > ***PROOF*** 首先任意复矩阵都与一个块对角矩阵相似, 且这个块对角矩阵的每一个块都与一个对称矩阵相似, 于是任意复矩阵都与若干对称矩阵的直和相似, 它们的直和仍然是对称矩阵, 这就是要证的.

  - 任意矩阵都与其转置相似
  - 任意矩阵都可以写成两个复对称矩阵的乘积, 其中一个非奇异.

  > ***PROOF*** 用$E$来表示对称矩阵, 那么$A=SES^{-1}=(SS^T)(S^{-T}ES^{-1})$是两个对称矩阵的乘积.
- **复对称矩阵能够对角化当且仅当它可以复正交对角化**, 即$A=S\Lambda{S}^{-1}\iff{A=Q\Lambda{Q}^T},Q^TQ=I$.

一个不可以对角化的复对称矩阵:$\begin{bmatrix}1&\mathrm{i}\\\mathrm{i}&-1\end{bmatrix}$.

## 同余与对角化、共轭相似与共轭对角化

### 同余变换的数量特征

首先声明, **惯性指数**$i_+(A),i_-(A),i_0(A)$, **惯性矩阵**$I(A)=I_{i_+(A)}\oplus{(-I_{i_-(A)})}\oplus{0_{i_0(A)}}$和**符号差**$i_+(A)-i_-(A)$的概念沿用线性代数中的定义. 通过对这些统一性质的讨论, 开始研究同余关系下的矩阵标准型, 并给出如下性质:

1. 每个Hermite矩阵都与它的惯性矩阵$*$同余.
2. **Sylvester惯性定律** Hermite矩阵是$*$同余的, 当且仅当它们惯性指数相同.

   - 推论: Hermite矩阵正定当且仅当$*$同余于单位矩阵.
3. **Ostrowski定理** Hermite矩阵$A$任何特征值$\lambda_k$在$*$同余下的变化率介于$S$最大和最小的奇异值之间, 也就是说:

$\sigma^2_1\geq\frac{\lambda_k(SAS^*)}{\lambda_k(A)}\geq\sigma^2_n$.

> ❗ Sylvester惯性定律和Ostrowski定理分别描述了$*$同余对Hermite矩阵特征值的**正负**与**大小**的改变.
> 下面的定理给出$T$同余的对应性质.

1. 对称矩阵一定$T$同余于一个对角矩阵, 对称矩阵之间$T$同余当且仅当它们秩相同.
2. Hermite矩阵$A$在酉同余对角化后, 得到对角阵$\Sigma=UAU^T$设这样得到的第$k$个对角元为$\sigma_k(A)$. 那么这个值在$T$同余下的变化率介于$SS^*$最大和最小的特征值之间, 也就是说:

$\lambda_1\geq\frac{\sigma_k(SAS^T)}{\sigma_k(A)}\geq\lambda_n$.

这两种同余的标准型就是由以上提到的量确定的. 关于其形式具体是什么, 可以查阅教材.

> ⭐ **课后习题**
> 1. 设$A,B\in{M_n}$, $B$非奇异, 求证存在一个$C\in{M_n}$, 使得$A=BC$. 此外, 对任意非奇异的$S\in{M_n}$, 我们有$(SAS^*)=(SBS^*)C'$, 其中$C'$相似于$C$.
> > ***PROOF*** 根据可逆性分别解出$C=B^{-1}A$和$C'=S^{-*}B^{-1}AS^*$即可.
> 1. 求证$\begin{bmatrix}0&1\\1&0\end{bmatrix}$与$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$可以通过一个酉同余同时对角化, 但不可以通过一个$*$同余同时对角化.
> 2. 求证$\begin{bmatrix}1&1\\1&0\end{bmatrix}$与$\begin{bmatrix}0&1\\1&0\end{bmatrix}$不可以通过$*$同余或者同余同时对角化.

### 共轭对角化

- 矩阵相似的推广

  - 矩阵$A,B\in{M_n}$称为**共轭相似的**, 如果存在非奇异的$S\in{M_n}$, 使得$A=SB\overline{S}^{-1}$.
  - 矩阵$A\in{M_n}$称为**可共轭对角化的**, 如果共轭相似于对角阵; 称为**可共轭三角化的**, 如果共轭相似于三角阵.
  - 当$S$是酉矩阵, 复正交矩阵(逆等于转置), 实矩阵时, 共轭相似分别变成酉同余, $*$同余, 相似.
- 共轭相似的性质

  - 以下命题等价:

    - 矩阵$A\in{M_n}$可共轭三角化
    - $A$可共轭酉三角化
    - $A\overline{A}$的每个特征值都是非负实数.
  - 以下命题等价:

    - 矩阵$A\in{M_n}$可共轭酉对角化
    - $A$对称
    - $A\overline{A}$可相似对角化, 且每个特征值都是非负实数, 且$A$与$A\overline{A}$秩相同.
- 特征值的推广

  - 满足$A\overline{x}=\lambda{x}$的$\langle\lambda,x\rangle$称为$A$的**共轭特征对**.
  - 对于某个共轭特征值, 对应的共轭特征向量组成的空间称为**共轭特征空间**.

# 第5章 范数

常见的向量范数有$l_p$范数, 定义为$\|x\|_p=(|x_1|^p+|x_2|^p+\cdots+|x_n|^p)^\frac{1}{p}$. 当$p$取一些特殊值时:

- **和范数**$\|x\|_1=|x_1|+|x_2|+\cdots+|x_n|$又称为曼哈顿范数. $l_1$范数不是内积诱导范数. 由于其估计量的鲁棒性要比经典回归估计量更大, 在统计学研究中常用.
- **Euclid范数**$\|x\|_2=(|x_1|^2+|x_2|^2+\cdots+|x_n|^2)^\frac{1}{2}$, 其纯量倍数是仅有的酉不变范数——也就是说, 向量在酉变换下的Euclid范数不变. 这个范数具有良好的可微性, 常用于优化问题中.

> 将$M_{m,n}$中的矩阵看作$m\times n$维的向量, 其对应的Euclid范数称为这个矩阵的Frobenius范数, 它是由Frobenius内积$\langle{A},B\rangle_F=\text{tr}(A^*B)$得到的诱导范数.

- **最大值范数(Chebyshev范数)**$\|x\|_\infty=\max\{|x_1|,|x_2|,\cdots,|x_n|\}$.$l_\infty$范数不是内积诱导范数. 这个范数的意义在于直接监视每个元素的收敛.

除此之外, 还有一些性质较好的范数:

- $k$**范数** $\|x\|_{[k]}=|x_{i_1}|+\cdots+|x_{i_k}|,其中|x_{i_1}|\geq\cdots\geq|x_{i_k}|$
- $S$**范数** 对于已有的向量范数$\|\cdot\|$, 记$\|x\|_S=\|Sx\|$, 当$S$为列满秩矩阵时, $\|Sx\|$是向量范数.
- 由已知范数诱导范数的方法:

> 设$\|x\|_{\alpha_1},\|x\|_{\alpha_2},\cdots,\|x\|_{\alpha_m}$是$V(\mathbb{F})$上的范数, $\|\cdot\|$是$\mathbb{R}^m$上对所有有非负元素的向量$y$满足$\|y\|\leq\|y+z\|$的范数.
>
> 那么, 由$f(x)=\|[\|x\|_{\alpha_1},\cdots,\|x\|_{\alpha_m}]^T\|$定义的函数$f:V\to\R$是范数.

> 💡 这一部分可能考**范数/内积/内积诱导范数**的定义, 即:
> - 给定一个"范数"的定义/某个内积"诱导"出来的范数, 验证它是范数.
> - 给定一个"内积"的定义(上面介绍过的或者是一个新的), 验证它是内积.
> **EXAMPLE1** 对于正定矩阵$Q$, 验证$\langle{x},{y}\rangle_Q=x^*Qy$是内积.
> **SOL** 分别验证内积的每一条性质:
> 非负性和正性: 由正定的定义显然 $\langle{x},{x}\rangle_Q=x^*Qx\ge 0$, 当且仅当$x=0$时取等.
> 加性: $\langle{x+y},{z}\rangle_Q=(x+y)^*Qz=x^*Qz+y^*Qz=\langle{x},{z}\rangle_Q+\langle{y},{z}\rangle_Q$
> 齐性: $\langle{cx},{y}\rangle_Q=(cx)^*Qy=\overline{c}(x^*Qy)=\overline{c}\langle{x},{y}\rangle_Q,c\in\mathbb{C}$
> Hermite性质: $\langle{x},{y}\rangle_Q=x^*Qy=((x^*Qy)^*)^*=\overline{\left (x^*Qy\right)^*}=\overline{y^*Qx}=\overline{\langle{y},{x}\rangle_Q}$. (用到了纯量的transpose等于自身的性质)
> > 如果你还记得共轭梯度法中$Q$-共轭的定义以及拟牛顿法中的DFP算法下降性的证明, 那应该就能直观感受到上述定义的内积是如何在这两个算法中应用的.

### **性质**

1. **平行四边形恒等式**. 设$\|\cdot\|$是内积导出的范数, 那么对所有$x,y\in V$满足:

$$\frac{1}{2}(\|x+y\|^2+\|x-y\|^2)=\|x\|^2+\|y\|^2$$

1. **三角不等式的推论**. 设$\|x\|$是半向量范数, 那么对所有$x,y\in V$满足:

$$|\|x\|-\|y\||\leq\|x-y\|$$

1. **Cauchy-Schwarz不等式**.对任意内积 (或者半内积) 有: $|\langle{x},y\rangle|^2\leq\langle{x},x\rangle\langle{y},y\rangle,\forall{x},y\in V$, 当且仅当$x$与$y$线性相关时取到等号.
2. **Minkowski不等式**. 对于任意$l_p$范数, 有:

$$\|x+y\|_p\geq\|x\|_p+\|y\|_p$$

> ⭐ **平行四边形恒等式提供了判断范数是否是由内积诱导出来的充要条件**. 充分性的证明稍复杂, 可不必掌握, 如果感兴趣, 参考教材习题5.1P4和5.1P12, 同时5.2P7给出了另一个必要条件.

## 范数的解析性质

### 收敛性

定义序列的收敛性如下.

设$V$是有给定范数$\|\cdot\|$的一个实或复的向量空间. 称$V$中一个向量序列$\{x_k\}$关于$\|\cdot\|$收敛于$x$, 当且仅当$\lim_{k\to\infty}\|x^{(k)}-x\|=0$, 写作$\lim_{k\to\infty}x^{(k)}=x$

> 在有限维空间中, 任意两个范数是等价的: 如果向量序列关于一个范数收敛, 那么它对于任意一个等价的范数也会收敛.
>
> 无限维空间不具备这样的性质.

为了研究范数的等价性, 引入**准范数**的概念. 准范数是有限维实或复向量空间上的实值函数, 满足以下三个假设:

1. (正性)$\forall x\in V$有$f(x)\geq0$, $f(x)=0$当且仅当$x=0$;
2. (齐性)$\forall\alpha\in\mathbb{F},x\in V$, 有$f(\alpha{x})=|\alpha|f(x)$;
3. (连续性) $\forall x\in V$, $f(x)$关于Euclid范数是连续的.

满足三角不等式的准范数是**范数**. 以下定理给出范数的等价性:

设$f_1$和$f_2$是域$\mathbb{F}$上一个有限维向量空间$V$上的实值函数, 设$\mathcal{B}=\{x^{(1)},\cdots,x^{(n)}\}$是$V$上的一组基, 又设对所有$z=[z_1,z_2,\cdots,z_n]^T\in\mathbb{F}^n$有$x(z)=z_1x^{(1)}+z_2x^{(2)}+\cdots+z_nx^{(n)}$. 假设$f_1$和$f_2$是准范数, 其中$f_2$不必连续. 那么就存在有限的正常数$C_m$和$C_M$, 使得

$$C_mf_1(x)\leq f_2(x)\leq C_Mf_1(x),\forall{x}\in V$$

> 再进一步的知识涉及数学分析的核心概念, 已经没必要再写了. 只浅显地给出对偶范数的定义和一些性质.

### 对偶范数

设$f(\cdot)$是$V=\mathbb{F}^n$上的一个准范数, 那么函数

$$f^D(y)=\max_{f(x)=1}\text{Re}\langle{x},y\rangle=\max_{f(x)=1}\text{Re}y^*x$$

称为$f$的**对偶范数**.

对偶范数的性质有:

1. 另一种表述: $f^D(y)=\max_{f(x)=1}|y^*x|=\max_{x\neq0}\frac{|y^*x|}{f(x)}$
2. 对偶范数是范数.
3. (Cauchy不等式的推广) 设$f:\mathbb{F}^n\to\mathbb{F}$是准范数, 那么对所有$x,y\in{V}$我们有

$$\begin{cases}|y^*x|\leq f(x)f^D(x)\\|y^*x|\leq f^D(x)f(x)\end{cases}$$

1. 给定$c\gt0$, $f$为$V$上的准范数, 那么$cf(\cdot)$是$V$上的准范数, 其对偶范数为$c^{-1}f^D(\cdot)$.
2. 设$f,g$为$V$上的准范数, 如果对所有的$x\in{V}$都有$f(x)\leq{g(x)}$, 那么对所有的$x\in{V}$都有$f^D(x)\geq{g^D(x)}$.
3. 范数恒等于其对偶范数的常数$c$倍, 当且仅当这个范数是Euclid范数的$\sqrt{c}$倍.
4. $\|x\|_p^D=\|x\|_q$, 其中$\frac1p+\frac1q=1.$

关于范数的几何性质, 可以从单位球中看出:

![](https://feishu.cn/file/DuBybvG7rolPoOxVU1KcwP2xnwV)

## 矩阵范数

### 定义

#### 矩阵上的向量范数

可以将$M_n$上的矩阵看作$\mathbb{C}^{n^2}$上的向量, 直接借用向量范数的定义, 例如Frobenius范数的做法. 这样的范数满足向量范数的四个条件, 称为**矩阵上的向量范数**. 但这样失去了矩阵乘法有关的性质, 我们需要保留矩阵乘法的新范数定义, 为此引入矩阵范数的**次积性**.

#### 矩阵范数

函数$|\!|\!|\cdot|\!|\!|:M_n\to\mathbb{R}$称为一个**矩阵范数**,如果对所有的$A,B\in M_n$, 满足五条公理:

1. (非负性)$|\!|\!|A|\!|\!|\geq0$;
2. (正性)$|\!|\!|A|\!|\!|=0$当且仅当$A=0$;
3. (齐性)$\forall{c}\in\mathbb{C},|\!|\!|cA|\!|\!|=|c|\cdot|\!|\!|A|\!|\!|$;
4. (次加性/三角不等式)$|\!|\!|A+B|\!|\!|\leq|\!|\!|A|\!|\!|+|\!|\!|B|\!|\!|$;
5. (次积性)$|\!|\!|AB|\!|\!|\leq|\!|\!|A|\!|\!|\cdot|\!|\!|B|\!|\!|$;

与向量范数相同地, 通过删去第二条公理得到**矩阵半范数**的定义.

任何矩阵范数不需要任何附加条件就有以下性质:

- 对任意非零的**幂等矩阵**$A$, 有$|\!|\!|A|\!|\!|\geq1$.
- 对任意非奇异矩阵$A$, 有$|\!|\!|A^{-1}|\!|\!|\geq\frac{|\!|\!|I|\!|\!|}{|\!|\!|A|\!|\!|}$.

#### 向量诱导范数

$\mathbb{C}^n$上的每个向量范数对应一个$M_n$上的矩阵范数, 称为由这个矩阵**诱导**的范数. 其定义为:

$$|\!|\!|A|\!|\!|=\max_{\|x\|=1}\|Ax\|=\max_{x\neq0}\frac{\|Ax\|}{\|x\|}$$

### 例子

1. 向量范数中, $l_1$范数和$l_2$范数 (Frobenius范数) 是矩阵范数, $l_\infty$不是矩阵范数.
2. **最大列和矩阵范数**由$l_1$范数诱导, 定义为$|\!|\!|A|\!|\!|_1=\max_{1\leq{j}\leq{n}}\sum_{i=1}^n|a_{ij}|$
3. **最大行和矩阵范数**由$l_\infty$范数诱导, 定义为$|\!|\!|A|\!|\!|_\infty=\max_{1\leq{i}\leq{n}}\sum_{j=1}^n|a_{ij}|$
4. **谱范数**由$l_2$范数诱导, 定义为$|\!|\!|A|\!|\!|_2=\max_{1\leq{i}\leq{n}}\sigma_i(A)$
5. $S$**矩阵范数**由$S$向量范数诱导,  对于已有的范数$|\!|\!|\cdot|\!|\!|$, 定义为$|\!|\!|A|\!|\!|_S=|\!|\!|SAS^{-1}|\!|\!|$. 如果$|\!|\!|\cdot|\!|\!|$是由$\|\cdot\|$诱导的, 那么$|\!|\!|\cdot|\!|\!|_S$是由$\|\cdot\|_S$诱导的.

### 性质

1. $l_2$范数作为矩阵范数时, 有这样的性质:

   - 由于$AA^*$的特征值是$A$的奇异值的平方, 迹是特征值的和, $l_2$范数还可以表示为

$\|A\|_2=\text{tr}|AA^*|^\frac12=\sqrt{\sigma_1^2(A)+\sigma_2^2(A)+\cdot+\sigma_n^2(A)}$

- 共轭转置和酉变换不改变$l_2$范数:

$$\|A\|_2=\|A^*\|_2=\|UAV\|_2$$

1. 向量诱导范数有如下性质:

   - $|\!|\!|I|\!|\!|=1$;
   - $\forall{A}\in{M_n},\forall{y}\in{\mathbb{C}^n},\|Ay\|\leq|\!|\!|A|\!|\!|\cdot\|y\|$;
   - $|\!|\!|\cdot|\!|\!|$是矩阵范数;
   - $|\!|\!|A|\!|\!|=\max_{\|x\|=\|y\|^D=1}|y^*Ax|$.
2. 谱半径$\rho(A)$和矩阵范数类似, 也描述线性变化程度的大小. 对于$A$的任何特征值$\lambda$和任意矩阵范数$|\!|\!|\cdot|\!|\!|$, 有:

$$|\lambda|\leq\rho(A)\leq|\!|\!|A|\!|\!|$$

当$A$可逆时, 扩充为

$$\frac1{|\!|\!|A^{-1}|\!|\!|}\leq|\lambda|\leq\rho(A)\leq|\!|\!|A|\!|\!|$$

对任意的$\varepsilon\gt0$, 一定存在一个范数$|\!|\!|\cdot|\!|\!|$使得$\rho(A)\leq|\!|\!|A|\!|\!|\leq\rho(A)+\varepsilon$. 这说明谱半径是所有矩阵范数的下确界.

1. 矩阵是**收敛的**定义为$\lim_{k\to\infty}A^k=0$, 这当且仅当$\rho(A)\lt1$.

> ***PROOF*** 收敛的矩阵的任意特征值$\lambda$都有$A^kx=\lambda^kx\to0$, 那么一定有$|\lambda|\lt0$. 所以$\rho(A)\lt1$; 反过来当$\rho(A)\lt1$时, 一定存在某个范数使得$|\!|\!|A|\!|\!|\lt1$, 因此$|\!|\!|A^k|\!|\!|\leq|\!|\!|A|\!|\!|^k\to0$. 得证.

# 第7章 正定矩阵

> ✅ **掌握**正定矩阵的基本定义和性质;
> 理解正定矩阵的几个简单而有用的刻画;
> **熟练和重点掌握**极形式和奇异值分解;
> 了解奇异值分解的例子和一些应用;
> **掌握**Schur乘积定理;
> 了解同余（乘积和同时对角化）的概念;
> 了解半正定次序关系的概念;
> 理解正定矩阵的不等式.

光滑实函数在一点处的Hessian矩阵, 随机向量的协方差矩阵, 非负函数的三角矩和代数矩, 它们有共同的性质: 对应一个非负的二次型. 在偏微分方程的研究中, 二阶偏微分方程有一般的形式$(\nabla^T A \nabla+\nabla\cdot \vec{b}+c) f=0$, 其中的$A$的特征值全正时, 称为椭圆型方程. 椭圆形方程有特殊的性质如全局依赖性. 这些引导我们研究正定矩阵这一类特殊的矩阵.

## 正定性

矩阵$A\in{M_n}$是**正定的**, 如果对任意非零的${x\in\mathbb{C}^n},FEISHU_PROTECT_56x^*Ax\geq0$; 将不等式反过来, 定义**负定**和**半负定**. 不具备这些性质的矩阵称为**不定的**.

正定矩阵有如下性质:

1. 若$A$为正定的, 那么$A^T,A^*$也正定; 如果$A$可逆, 那么$A^{-1}$也正定.

> 对于转置和共轭转置, 只需注意到实数$x^*Ax$的共轭转置等于自身;
>
> 对于逆矩阵, 有$x^*A^{-1}x=x^*A^{-1}AA^{-1}x=(A^{-1}x)^*A(A^{-1}x)\gt0$.

1. 矩阵是(半)正定的, 当且仅当其任意主子矩阵都是(半)正定的.
2. 正定矩阵系数为正的线性组合也是正定矩阵, 半正定矩阵系数非负的线性组合也是半正定矩阵.

> ***PROOF*** 只需考虑$x^*\left(\sum_{i=1}^k\alpha_kA_k\right)x=\sum_{i=1}^k\alpha_k(x^*A_kx)$的正负性即可

1. 正定(半正定)矩阵的每个特征值都是正的(非负的)实数.

> ***PROOF*** 由$x^*Ax=x^*\lambda{x}$解得$\lambda=\frac{x^*Ax}{x^*x}$, 其正负性与$x^*Ax$一致.

事实上, **Hermite矩阵(半)正定当且仅当其特征值都是正的(非负的)实数**.

1. 若$A\in{M_n}$是半正定的, $x\in\mathbb{C}^n$, 那么$x^*Ax=0$当且仅当$Ax=0$.
2. 上一条性质的推论: 半正定矩阵正定当且仅当它是非奇异的.
3. $*$同余不改变半正定性. 设$C\in{M_{m,n}}$

   1. 若$A$为半正定矩阵, 那么$C^*AC$也是半正定矩阵, 且$C^*AC$的零空间等于$AC$的零空间, 且$C^*AC$的秩等于$AC$的秩.
   2. 若$A$为正定矩阵, 那么$\text{rank}C^*AC=\text{rank}C$. $C^*AC$正定当且仅当$\text{rank}C=m$.
   3. 矩阵正定当且仅当其$*$同余于单位矩阵.
4. 若$A\in{M_n}$是Hermite矩阵, 那么$A$是半正定的, 当且仅当存在一列正定矩阵$\{A_k\}$, 使得$k\to\infty$时$A_k\to{A}$.
5. 对于半正定矩阵$A,B\in{M_n}$, $A+B=0$当且仅当$A=B=0$.

**包容性质**  将矩阵$A\in{M_n}$表示为分块矩阵$\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}$, 其中$A_{11}\in{M_k}$. 称$A$有**列包容性质**, 如果对每个$k\in\{1,2,\cdots,n-1\}$都有$\text{range}A_{12}\subset\text{range}A_{11}$. 若$A^*$有列包容性质, 那么称$A$有**行包容性质**.

1. 每一个半正定矩阵都有行和列包容性质. 如果有对角元$a_{kk}=0$, 那么对每个$i=1,\cdots,n$都有$a_{ik}=a_{ki}=0$.
2. **对角占优** 设$A=[a_{ij}]\in{M_n}$, 称$A$是**严格对角占优**的, 如果

$$|a_{ii}|\gt\sum^n_{j=1,j\neq{i}}|a_{ij}|, \forall{i}=1,2,\cdots,n.$$

严格对角占优的Hermite矩阵若对角元都是正数, 那么它是正定矩阵.

1. Hermite矩阵的特征多项式为$p_A(t)=a_nt^n+\cdots+a_{n-m}t^{n-m}$, 其中$a_n=1, a_{n-m}\neq0$. $A$半正定当且仅当多项式中所有的相邻系数$a_{k}a_{k+1}\lt0$.
2. **Sylvester判别法** 设**$A\in{M_n}$**是Hermite矩阵, 有判别法如下:

   1. 如果$A$的每个主子式都是非负的, 那么$A$是半正定的.
   2. 如果$A$的每个前(后)主子式都是正的, 那么$A$是正定的.
   3. 如果$A$的最前面$n-1$个前(后)主子式都是正的, 且$\det{A}\geq0$, 那么$A$是半正定的.
3. **正定矩阵的k次根式** 给定半正定矩阵$A\in{M_n}$, 正整数$k\geq2$, 记$r=\text{rank}A$, 那么

   1. 存在唯一的半正定矩阵$B$ , 使得$B^k=A$.
   2. 存在实系数多项式$p$, 使得$B=p(A)$, 从而能与$A$交换的矩阵也能与$B$交换.
   3. $A,B$的像空间相等, 从而秩相等.
   4. $B$是实的当且仅当$A$是实的.
4. **特征分解** Hermite矩阵$A\in{M_n}$半正定当且仅当存在$B\in{M_{m,n}}$, 使得$A=B^*B$. 而且, $Ax=0$当且仅当$Bx=0$, 这使得两个矩阵的零空间相同. 在此基础上, $A$是正定矩阵当且仅当$B$是列满秩的.
5. 特征分解可以加强为**Cholesky分解**. Hermite矩阵$A\in{M_n}$(半)正定当且仅当存在对角元素为正(非负)数的下三角矩阵$L\in{M_n}$, 使得$A=LL^*$. 如果$A$是正定的, 则$L$唯一; 如果$A$是实的, $L$可以取为实的.
6. **Gram矩阵** 对于向量族$\{v_1,v_2,\cdots,v_m\}$, 它们的Gram矩阵是$G=[\langle{v_j},v_i\rangle]^m_{i,j=1}$. 其性质有:

   1. $G$是半正定的Hermite矩阵.
   2. $G$的秩是向量族张成子空间的维数; $G$正定当且仅当向量族线性无关.

## 极分解和奇异值分解

### 极分解

仿照复数的对数-模形式, 将一步线性变换表示为定长旋转和非负扩张两步.

设$A\in{M_{m,n}}$, 分三种情况讨论:

1. 如果$n\lt{m}$, 那么$A=PU$;
2. 如果$n=m$, 那么$A=PU=UQ$;
3. 如果$n\gt{m}$, 那么$A=UQ$.

以上三种情况各矩阵的定义是: $P=(AA^*)^{1/2},Q=(A^*A)^{1/2}\in{M_{\min\{m,n\}}}$半正定, 它们分别是关于$AA^*$和$A^*A$的多项式. $U\in{M_{n,m}}$的行标准正交. 如果$\text{rank}A=\min\{m,n\}$, 则因子$U$唯一确定. 如果$A$是实的, 所有矩阵都能取为实的.

### 正定阵的奇异值分解

关于任何矩阵$A\in{M_{n,m}}$有Hermite矩阵$A^*A$, 它的特征值与$A$的奇异值有某种非线性的关系. 作为二者之间的桥梁, 有如下定理:

1. 设$A\in{M_{n, m}}$, $q=\min\{n, m\}$, $\sigma_1 \geq \ldots \geq \sigma_q$是$A$的奇异值. 定义Hermite矩阵

$$\mathcal{A}=\begin{bmatrix}0 & A \\A^* & 0\end{bmatrix}$$

那么$\mathcal{A}$的特征值为

$$-\sigma_1 \leq \ldots-\sigma_q \leq \underbrace{0=\ldots=0}_{|n-m|个} \leq \sigma_q \leq \ldots \leq \sigma_1$$

1. (Courant-Fischer定理的类似结论) 设$A\in{M_{n, m}}$, $q=\min\{n, m\}$, $\sigma_1 \geq \ldots \geq \sigma_q$是$A$的奇异值, $k\in\{1,\cdots,q\}$. 那么

$$\sigma_k=\min_{\{S:\dim{S}=m-k+1\}}\max_{\{x:0\neq{x}\in{S}\}}\frac{\|Ax\|_2}{\|x\|_2}\\\sigma_k=\max_{\{S:\dim{S}=k\}}\min_{\{x:0\neq{x}\in{S}\}}\frac{\|Ax\|_2}{\|x\|_2}$$

### 一些应用

当涉及到奇异值的序列时, 如果$X\in{M_{m,n}},q=\min\{m,n\}$, 默认奇异值按非增排序:

$\sigma_1(X)\geq\sigma_2(X)\geq\cdots\geq\sigma_q(A)$.

1. **Von Neumann迹定理** $\text{Re} \text{tr}(AB^*)\leq\sum_{i=1}^q\sigma_i(A)\sigma_i(B)$
2. **矩阵逼近** 奇异值相近的矩阵性质上也是相近的, 因此我们可以构造一些奇异值近似的**可逆矩阵, 低秩矩阵或者酉矩阵的纯量倍数来拟合原矩阵**, 得到我们想要的性质.
3. **最小二乘法** 对无解的线性方程组$Ax=b$, 可以利用$A$的奇异值找到最小二乘解.
4. **旋转逼近问题** 使用单边或者双边的酉变换旋转一个矩阵, 对另一个矩阵进行逼近.
5. **酉不变矩阵范数** 范数的酉不变性只和奇异值有关. $M_n$上的酉不变范数$\|\cdot\|$是矩阵范数, 当且仅当对所有$A\in{M_n}$有$\|A\|\geq\sigma_1(A)$.
6. **樊畿优势定理** 定义前$k$个特征值的和为**樊畿$\boldsymbol{k}$范数**, 那么$\|A\|\leq\|B\|$对任何酉不变范数成立当且仅当其对任何樊畿$k$范数成立.

## Schur乘积定理

矩阵的**Hadamard乘积**, 或称**Schur乘积**, 是两个同形状的矩阵对应元素相乘的结果:

$$A\circ{B}=[a_{ij}b_{ij}]\in{M_{m,n}}$$

性质如下:

1. Schur乘积是满足交换律和对加法的分配律.
2. **Schur乘积定理** 设半正定矩阵$A,B\in{M_n}$.

   1. $A\circ{B}$半正定
   2. 如果$A$正定, 且$B$的每个主对角元素都是正的, 那么$A\circ{B}$正定.
   3. 如果$A,B$正定, 那么$A\circ{B}$正定.
3. **Montard定理** 设$A=[a_{ij}]\in{M_n}$, 那么$A$半正定当且仅当对每个$B=[b_{ij}]\in{M_n}$都有$\text{tr}(AB^T)=\sum^n_{i,j=1}a_{ij}b_{ij}\geq0$.

## 同时对角化, 乘积以及凸性

关于(半)正定矩阵的同时对角化有几个平行的定理:

**定理一** 设$A, B \in M_n$是Hermite矩阵.

1. 如果$A$是正定的, 那么存在非奇异的$S \in M_n$, 使得 $A=S I S^*$且$B=S^{-*} \Lambda S^{-1}$. 其中$\Lambda$为实对角矩阵, 它和$B$的惯性指数相同.
2. 如果$A$和$B$是半正定矩阵, 且$\operatorname{rank} A=r$, 那么存在非奇异的$S \in M_n$, 使得$A=S\left(I_r \oplus 0_{n-r}\right) S^*$且$B=S^{-*} \Lambda S^{-1}$, 其中$\Lambda$为非负的对角阵.

这个定理利于研究矩阵乘积$AB$的性质, 我们可以分别得到$AB=S\Lambda{S^{-1}}$和$AB=S(\Lambda_1\oplus0_{n-r})$.

**定理二** 设$A, B \in M_n$是Hermite矩阵.

1. 如果$A$是正定的, 那么存在非奇异的$S \in M_n$, 使得 $A=S I S^*$且$B=S\Lambda{S^*}$. 其中$\Lambda$为实对角矩阵, 它和$B$的惯性指数相同.
2. 如果$A$和$B$是半正定矩阵, 且$\operatorname{rank} A=r$, 那么存在非奇异的$S \in M_n$, 使得$A=S\left(I_r \oplus 0_{n-r}\right) S^*$且$B=S\Lambda S^*$, 其中$\Lambda$为非负的对角阵.

**定理三** 设$A, B \in M_n$是Hermite矩阵. 如果$A$是正定的, $B$是复对称的, 那么存在非奇异的$S \in M_n$, 使得 $A=S I S^*$且$B=S\Lambda{S^T}$. 其中$\Lambda$为非负的对角矩阵, $\Lambda^2$的主对角元素是可对角化矩阵$A^{-1}B\overline{A}^{-1}\overline{B}$的特征值.

关于**凸性**, 主要体现在**对数行列式函数**$f(A)=\log\det{A}$, 它是正定矩阵组成的凸集上的严格凸函数. 这也就是说, 对任意$0\lt\alpha\lt1$有

$\det(\alpha{A}+(1-\alpha)B)\geq(\det{A})^\alpha(\det{B})^{(1-\alpha)}$.

## Loewner偏序关系

根据正定性在Hermite矩阵之间定义了一种偏序关系.

**Loewner偏序** 如果两个Hermite矩阵之差$A-B$半正定, 那么记为$A\succeq{B}$; 如果$A-B$正定, 记为$A\succ{B}$. 这是一种偏序关系.

**收缩** 称最大的奇异值$\sigma_1(A)\lt1$的Hermite矩阵$A\in{M_{m,n}}$是一个**收缩**, 若$\sigma_1(A)\lt1$则称为**严格收缩**.

性质如下: 设$A, B \in M_n$是Hermite矩阵.

1. 若$A\succeq{B}$且$B\succeq{A}$, 那么$B=A$.
2. 对于$S\in{M_{n,m}}$, $A\succeq{B}$蕴涵$SAS^*\succeq{SBS^*}$.
3. 如果$\text{rank}S=m$, 那么$A\succ{B}$蕴涵$SAS^*\succ{SBS^*}$.
4. 如果$S$非奇异, 那么$\begin{cases}A\succeq{B}\Leftrightarrow{SAS^*}\succeq{SBS^*}\\A\succ{B}\Leftrightarrow{SAS^*}\succ{SBS^*}\end{cases}$
5. $\begin{cases}I_n\succ(\succeq)SS^*\\I_m\succ(\succeq)S^*S\end{cases}$当且仅当$S$是一个严格收缩(收缩).

## 相关不等式

**Hadamard不等式**

1. 正定矩阵$A=[a_{ij}]\in M_n$满足

$\det{A}\leq{a_{11}\cdots{a_{nn}}}$,

等式当且仅当$A$为对角矩阵时成立.

1. 非奇异矩阵$B\in{M_n}$, 设$B$和$B^*$的列向量分别为$\{b_i\}$和$\{\beta_i\}$, 那么

$$|\det{B}|\leq\|b_{1}\|_2\cdots\|b_{n}\|_2$$

且

$$|\det{B}|\leq\|\beta_{1}\|_2\cdots\|\beta_{n}\|_2$$

**Fischer不等式** 假设矩阵$H=\begin{bmatrix}A&B\\B^*&C\end{bmatrix}$正定, 那么$\det{H}\leq(\det{A})(\det{C})$

**Koteljanskil不等式** 设$A\in M_n$是正定矩阵, $A[\alpha]\in{M_{|\alpha|}}, \alpha\subset\{1,2,\cdots,n\}$表示从$A$中选取序号为$\alpha$中元素的行和列组成的新矩阵. 那么

$(\operatorname{det} A[\alpha \cup \beta])(\operatorname{det} A[\alpha \cap \beta]) \leq(\operatorname{det} A[\alpha])(\operatorname{det} A[\beta])$.

**Szasz不等式** 设$A\in M_n$是正定矩阵, 那么

$$P_{k+1}(A)^{1/C_{n-1}^k}\leq{P_{k+1}(A)^{1/C_{n-1}^{k-1}}}, \forall{k}=1,\cdots,n-1.$$

其中$P_k(A)$表示$k$阶主子式.

**Oppenheim-Schur不等式** 设$A=[a_{ij}],B=[b_{ij}]\in{M_n}$半正定, 那么

$$\max\{a_{11}\cdots{a_{nn}}\det{B}, b_{11}\cdots{b_{nn}}\det{A}\}\leq\det(A\circ{B})$$

以及

$$a_{11}\cdots{a_{nn}}\det{B}+b_{11}\cdots{b_{nn}}\det{A}\leq\det(A\circ{B})+\det(AB)$$

**Ostrowski-Taussky不等式** 设矩阵$A\in{M_n}$的分解为$A=H+iK$, 如果$H$是正定的, 那么

$\det{H}\leq|\det(H+iK)|=|\det{A}|$,

等号成立当且仅当$A$是Hermite矩阵.

**Minkowski不等式** 设$A,B\in M_n$是正定矩阵, 那么

$(\det{A})^{1/n}+(\det{B})^{1/n}\leq(\det({A+B}))^{1/n}$,

等号取到当且仅当两个矩阵成倍数关系.

**樊畿行列式不等式** 对于$A=H+iK$有

$$(\operatorname{det} H)^{2 / n}+|\operatorname{det} K|^{2 / n} \leq|\operatorname{det}(H+i K)|^{2 / n}=|\operatorname{det} A|^{2 / n}$$

等号成立当且仅当$H^{-1} K$(一定是实的)的特征值有相同的绝对值.

# 关于矩阵分解的总结

**LU分解** 非奇异矩阵$A\in{M_n}$在高斯消元中, 如果不出现$a_{kk}=0$的情况, 那么就能分解为$A=LU$, 其中$L,U\in{M_n}$分别是下三角矩阵和上三角矩阵. 二者是单位三角矩阵的情况下,  分解唯一.

![](https://feishu.cn/file/FhYabJX7VoYREqxYNU4cZLRinEe)

**满秩分解** 矩阵$A\in{M_{m,n}}$秩为$r$, 可以分解为$A=RC$, 其中$R\in{M_{m,r}},C\in{M_{r,n}}$且$r(R)=r(C)=r$.

**QR分解** 矩阵$A\in{M_{m,n}}(m\geq n)$可分解为$A=QR$, 其中$Q\in{M_{m,n}}$的列是正交单位向量组, $R$是主对角元全为正数的上三角矩阵.

![](https://feishu.cn/file/IJfzbohvGo4MKqxzQfdc1CzDnth)

**特征值分解(对角化)** 若矩阵$A\in{M_n}$有$n$个线性无关的特征向量, 那么它可以分解为$A=S\Lambda{S^{-1}}$, 其中$S$是$A$的特征向量组成的矩阵.

**酉分解(酉对角化)** 若矩阵$A\in{M_n}$正规, 可以分解为$A=U\Lambda{U^{-1}}$, 其中$U$为酉矩阵.

![](https://feishu.cn/file/PilPbIQh0oaWvZxiAbdcx0fRn7e)

**Toeplitz分解** 任何矩阵$A\in{M_n}$可以分解为$A=H+iK$, 其中$H$和$K$都是Hermitian矩阵. 另一种表述是$A=H+S$, 其中$S$是斜Hermite矩阵.

**半正定矩阵的特征分解** Hermite矩阵半正定当且仅当存在$B\in{M_{m,n}}$, 使得$A=B^*B$.

> ⭐ 谨以此笔记献给刚刚退休的 Gilbert Strang 老师, 他的一生为代数学的教学与推广做出了不可磨灭的贡献.感谢"云文档复习计划"的发起者, 他们的选择决定了本文的诞生.
