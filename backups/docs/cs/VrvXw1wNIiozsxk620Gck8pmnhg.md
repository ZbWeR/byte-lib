---
title: 离散数学（无评论）
id: VrvXw1wNIiozsxk620Gck8pmnhg
college: cs
collegeName: 计算机学院
wikiUrl: "https://my.feishu.cn/wiki/VrvXw1wNIiozsxk620Gck8pmnhg"
objToken: AymedKzyPorRa2xBZ9lc6SlLngc
objType: docx
source: catalog
---

> 🏆 [**更多复习文档在这里～**](https://uestc.feishu.cn/docx/D4s9d3FudokrdCxR9hcciRG4nZy)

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

编辑过文档的哥们儿姐们儿自己在这里加个名儿

> 💡 **题目以及部分注意点（非全部）以评论方式添加在相应的知识点旁边**

---

# 🎉完结撒花🎉

**考试时间**

- [x] **第 18 周 星期一（2023-06-19） 09:30-11:30**
  - [ ] **第 17 周 星期五（2024-12-27） 14:00-16:00**

---

# 第一章 集合论

![](https://feishu.cn/file/ZYNCb3yHRoZbOcxnvL9cXxPBnBF)

纯高中知识，外加集合关系的判定与证明。

![](https://feishu.cn/file/Zs91bFCiBo16kPxmFsVc9aecnjf)

- 幂集：A 的所有不同子集的集合

![](https://feishu.cn/file/TiDdbLG40oi4TQxGENWcMgsenHh)

# 第二章 命题逻辑

![](https://feishu.cn/file/UIBSbGrm5ozdeCxEjbtczuAMnQb)

> ![](https://feishu.cn/file/Iu2RbhQuIoK4zjx8z1acn4YlnOc)
>
> 一道鬼题，放着玩的

本章难点在于范式以及命题推理逻辑。

![](https://feishu.cn/file/KFrpbNeIdoWIJdxEwT7cwG71n7d)

![](https://feishu.cn/file/Xex9b1zveoPHa6x4gY1cdCLfnSe)

推理：

![](https://feishu.cn/file/QcNkbQCfuoq5ADxIXDdcGc7Pnxd)

![](https://feishu.cn/file/B9atbaY6Io9CEyxruR5ccqcHn6S)

# 第三章 谓词逻辑

![](https://feishu.cn/file/TsJpbae1to3O7ZxRAplclVAsnGf)

的一些个人想法，可能有错

第三章谓词逻辑的推理理论有一些坑需要注意：

- EI 规则必须用在 UI 规则之前，因为满足 $\forall$的不一定满足 $\exists$
- 如果某一条件是由 EI 条件得到的，最后结论只能使用 EG 得到
- 如有两个含有存在量词的谓词公式，当用 EI 规则消去量词时， 应用不同的常量符号来取代两个谓词公式中的变元

> 计院的教材是**US**(**U**niversal **S**pecify)和**ES**(**E**xistential **S**pecify)，而非UI与EI

![](https://feishu.cn/file/HWEeboQsooNrCVxrFk8cWFe1nuh)

![](https://feishu.cn/file/EiZWb8wlkodZa8xOBgTcJqZynHe)

![](https://feishu.cn/file/GS5sblEfUobt91xGInacmA1Wneg)

# 第四章 二元关系

> 第四章-第五章只给出最基本的概念和定理，相关扩展内容请各位继续往上加；
>
> 有些公式字体有些不一样，问就是图片转公式的锅（没错这人是个懒鬼）
>
> 有任何错误欢迎指正（orz）
>
> 人是沙软的，离散教材好像不大一样，而且教材上有些错
>
> ![](https://feishu.cn/file/JgOebQ07AoZDzlxbWaCc87gundg)
>
> （清水河课件，仅供参考）

## 4.1 二元关系及其表示

### 4.1.1 序偶

由两个元素 x，y 按照一定的次序组成的二元组被称为有序偶对，简称序偶（Ordered Couple），记作<x，y>，其中，称 x 为<x，y>的第一元素，y 为<x，y>的第二元素。

>  序偶中的两个元素具有确定的次序。

给定序偶<a，b>和<c，d>，有

$$<a，b>=<c，d> \Leftrightarrow  a=c 且 b=d$$

由 n 个元素 $a_1,a_2,\dots a_n$按照一定次序组成的 n 元组称为 n 重有序组，记作： $<a_1,…,a_n>$

有序组具有和序偶相同的性质。

### 4.1.2 笛卡尔乘积

设 A，B 是两个集合，称集合：

$$A×B＝{<x,y>|(x∈A)∧(y∈B)}$$

为集合 A 与 B 的笛卡尔积（Cartesian Product）。

![](https://feishu.cn/file/P31xb6NtloT8hLx4M6CcHVEInzg)

### 定理 4.1

设 A，B，C 是任意三个集合，则

**(1)**$A×(B∪C)=(A×B)∪(A×C)$

**(2)**$(B∪C)×A=(B×A)∪(C×A)$

**(3)**$A×(B∩C)=(A×B)∩(A×C)$

**(4)**$(B∩C)×A=(B×A)∩(C×A)$

利用集合与集合关系的判定与证明方法，直接证明即可。

等式成立 $\iff$两个集合相等

集合相等 $\iff$两个集合互相包含

> 这里可以看出笛卡尔乘积也是个集合，且不满足交换律

![](https://feishu.cn/file/YlQSbBdxqoU8X7xMPPgcQ80anUd)

> ~~这里的证明方法是第四章很多题目的证明方法，好好看好好学嗷~~
>
> 即：集合关系的判定与证明+本章内容的性质与证明

### 定理 4.2

设 A，B，C，D 是任意四个非空集合，则

$A\times B \subseteq C\times D \iff A\subseteq C, B \subseteq D$.

证明：

![](https://feishu.cn/file/UV4CbjAMloyrRJxyEfVcY39bnfg)

![](https://feishu.cn/file/AND3b2NyYoIIUSxJBzacRlbIn4g)

事实上，利用 n 重有序组， 可以将 2 个集合的笛卡儿积推广到 n 个集合的笛卡儿积。

### 4.1.3 笛卡尔积的推广

设 $A_1,A_2,…,A_n$是 n 个集合，称

$$A_1×A_2×…×A_n =\{<a_1,a_2,…,a_n>|(a_i∈A_i)∧i∈\{1,2,3,…,n\}\}  $$

为集合$A_1,A_2,…,A_n$的笛卡儿积（Descartes  Product）

当 $A_1=A_2=…=A_n=A$时，有 $A_1×A_2×…×A_n=A^n$。

当集合 $A_{1}, A_{2}, \cdots, A_{n} $是有限集时， $\left|A_{1} \times A_{2} \times \cdots \times A_{n}\right|=\left|A_{1}\right| \times\left|A_{2}\right| \times \cdots \times\left|A_{n}\right| $。

## 4.2 二元关系

设 A，B 为两个非空集合，称 A×B 的任何子集 R 为从 A 到 B 的二元关系，简称

             关系（Relation），记作 R：A→B；

            如 A＝B，则称 R 为 A 上的二元关系，记作 R：A→A。

若 $\langle x, y\rangle \in R$，则记为$xRy$，读作“x 对 y 有关系 R”；

若 $\langle x, y\rangle \notin R$，则记为$x\cancel{R}y$，读作“x 对 y 没有关系 R”。

![](https://feishu.cn/file/RsYHbWz6moq0zAxt8QOccir7nEe)

> **恒等关系**$I_A=\{<x,x>|x\in A\}$
>
> 当集合 A，B 都是有限集时，A×B 共有$2^{|A||B|}$个不同的子集， 即从 A 到 B 的不同关系共有$2^{|A||B|}$个。

### 4.2.1 二元关系的推广

设$A_1，A_2，…，A_n$为 n 个非空集合，则称$A_1×A_2×…×A_n$的子集 R 为以$A_1×A_2×…×A_n$为基的 n 元关系（n-ary Relation）。

> PS 没有特别指出所涉及的关系均指二元关系

### 4.2.2 关系的表示法

#### 关系图

从 A 到 B 的关系 R 的关系图（Relation Graph）是 G（R）=<V，E>，其中 V 是顶点集，E 是边集。任意$a_i∈A，b_j∈B$，如果$<a_i，b_j>∈R$，则在 R 的关系图中就有一条从$a_i$到$b_j$的有向边。

![](https://feishu.cn/file/YpSHbnKb9okKayx5vA7cjzNfnXf)

> **无边相连的节点不能从关系图中删掉。**
>
> 给定关系的集合表示法中的序偶与关系图表示法中的有向边是一一对应的。

#### 关系矩阵

设$A＝\{a_1,a_2,…,a_n\}$，$B＝\{b_1,b_2,…,b_m\}$，R 是从 A 到 B 的一个二元关系，称矩阵$M_R=(m_{ij})_{n×m}$为关系 R 的关系矩阵（Relation Matrix），其中

$$m_{i j}=\left\{\begin{array}{ll}1 & \left\langle a_{i}, b_{j}\right\rangle \in R \\0 & \left\langle a_{i}, b_{j}\right\rangle\notin R\end{array} \quad(i=1,2, \ldots, n, j=1,2, \ldots, m)\right.$$

$M_R$又被称为 R 的邻接矩阵（Adjacency Matrix）。

![](https://feishu.cn/file/FWIWbXyraoYYyCxmHWjcO7ybn8e)

![](https://feishu.cn/file/LPArbwButorHJexybE9cZ7rFnif)

### 4.2.3 布尔矩阵的运算

（1）如果$A=(a_{ij})和B=(b_{ij})$是两个$m×n$阶布尔矩阵，则 A 和 B 的布尔并（Boolean Join）也是$m×n$阶矩阵，记作$A∨B$。若$A∨B =C=(c_{ij})$，则：

$$c_{i j}=\left\{\begin{array}{lll}1, & \text { 如果 } a_{i j}=1 \text { 或 } b_{i j}=1 \quad(1 \leq i \leq m, \\0, & \text { 如果 } \left.a_{i j}=0 \text { 且 } b_{i j}=0 \quad 1 \leq j \leq n\right)\end{array}\right.$$

即$c_{ij}=a_{ij}∧b_{ij}$。

（2）如果$A=(a_{ij})和B=(b_{ij})$是两个 m×n 阶矩阵，则 A 和 B 的布尔交（Boolean Meet）也是$m×n$阶矩阵，记作$A∧B$。如果$A∧B=D=(d_{ij})$，其中：

$$c_{ij}=\left\{\begin{array}{ll}1, \text { 如果 } a_{i \mathrm{j}}=1 \text { 且 }_{\mathrm{ij}}=1 \\0, \text { 如果 } a_{\mathrm{ij}}=0 \text { 或 } b_{\mathrm{ij}}=0 & (1 \leq \mathrm{i} \leq \mathrm{m}, 1 \leq \mathrm{j} \leq \mathrm{n})\end{array}\right.$$

即$c_{ij}= a_{ij}∧b_{ij}$。

（3）如果矩阵$A=(a_{ij})$是$m×p$阶布尔矩阵，$B=(b_{ij})$是$p×n$阶布尔矩阵，则 A 和 B 的布尔积（Boolean Product）是$m×n$阶布尔矩阵，记作$A⊙B$，若$A⊙B =E=(e_{ij})$，则：

$$e_{i j}=\bigvee_{k=1}^{p}\left(a_{i k} \wedge b_{k j}\right)(\mathbf{1} \leq \mathbf{i} \leq \mathbf{m}, \quad \mathbf{1} \leq \mathbf{j} \leq \mathbf{n})$$

### 定理 4.3

假设 A、B 和 C 是 n×n 阶布尔矩阵，则

（1）  $A∨B＝B∨A$     　　                            （交换律）

$$A∧B＝B∧A$$

（2） $(A∨B)∨C＝A∨(B∨C)$   　                 (结合律）

$$(A∧B)∧C＝A∧(B∧C)$$

$$(A⊙B)⊙C＝A⊙(B⊙C)$$

（3）  $A∧(B∨C)＝(A∧B)∨(A∧C)$           （分配律）

$$A∨(B∧C)＝(A∨B)∧(A∨C)$$

> 感觉这几个律都长得差不多

## 4.2 关系的运算

设 R，S 都是从集合 A 到 B 的两个关系，则：

$$\begin{array}{l}R \cup S=\{<x, y>|(x R y) \vee(x S y)\} \\R \cap S=\{< x, y>|(x R y) \wedge(x S y)\} \\R-S=\{<x, y>\mid(x R y) \wedge(x \cancel{S} y)\} \\~~~~~~R^{c}=\{<x, y>\mid(x \cancel{R} y)\}\end{array}$$

 A×B 是相对于 R 的全集，所以有：

$$\begin{array}{l}R^{\mathrm{c}}=A \times B-R \\R^{\mathrm{c}} \cup R=A \times B \\R^{\mathrm{c}} \cap R=\varnothing \\\left(R^{\mathrm{c}}\right)^{\mathrm{c}}=R \\S \subseteq R \Leftrightarrow R^{\mathrm{c}} \subseteq S^{\mathrm{c}}\end{array}$$

### 4.2.1 复合运算

设 A，B，C 是三个集合，R：A→B，S：B→C，则 R 与 S 的复合关系(合成关系)是从 A 到 C 的关系，记为$R\circ S$，其中

$$R\circ S＝\{<x,z>|x∈A∧z∈C∧\exists y(y∈B∧<x,y>∈R∧<y,z>∈S)\}$$

运算“$\circ$”称为复合运算（Composite Operation）。

![](https://feishu.cn/file/Hs3Cb3zUHo9eZOxBdvAcFrxHnNh)

> 注意，复合运算不满足交换律

### 定理 4.4

设 A、B、C 和 D 是任意四个集合，R:A→B，S:B→C，T:C→D，则

  (1) $(R\circ S)\circ T=R\circ (S\circ T)；$

（2）$I_A\circ R=R\circ I_B=R$，其中$I_A$和$I_B$分别称为 A 和 B 上的恒等关系。

![](https://feishu.cn/file/Mu1abYD1BocLlZxf5GgcAyIunex)

### 定理 4.5

设 A、B、C 和 D 是任意四个集合，$R:A→B，S_1:B→C，S_2:B→C，T:C→D$，则：

$$(1)  \operatorname{Ro}\left(S_{1} \cup S_{2}\right)=\left(\operatorname{RoS}_{1}\right) \cup\left(\operatorname{RoS}_{2}\right) \\(2)  \operatorname{Ro}( S_{1} \cap S_{2}) \subseteq\left(\operatorname{RoS}_{1}\right) \cap\left(\operatorname{RoS}_{2}\right) \\(3)  \left(\mathbf{S}_{1} \cup \mathbf{S}_{2}\right) \circ T=\left(\mathbf{S}_{1} \circ T\right) \cup\left(\mathbf{S}_{2} \circ T\right) \\(4)  \left(S_{1} \cap S_{2}\right) \circ T \subseteq\left(S_{1} \circ T\right) \cap\left(S_{2} \circ T\right) $$

### 4.2.2 逆运算

设 A，B 是两个集合， R：A→B ，则从 B 到 A 的关系

$$R^{-1}＝\{<b,a>|<a,b>∈R\}$$

称为 R 的逆关系（Inverse Relation），

运算“$^{-1}$”称为逆运算（Inverse Operation） 。

有 $\left(R^{-1}\right)^{-1}=R ; \quad \Phi^{-1}=\Phi ; \quad(A \times B)^{-1}=B \times A$

计算时只需将所有序偶中的两个元素位置交换即可。

> 1.将 R 的关系图中有向边的方向改变成相反方向即得$R^{-1}$的关系图，反之亦然。
>
> 2.将 R 的关系矩阵转置即得 R（-1）的关系矩阵，即$R和R^{-1}$的关系矩阵互为转置矩阵。
>
> 3.$R^{-1}$的**前域与后域正好是 R 的后域和前域**，即$domR=ranR^{-1}，domR^{-1}=ranR。$
>
> 4.$|R|=|R^{-1}|$.
>
> 5.**$(R\circ S)^{-1}=S^{-1}\circ R^{-1}$.**

### 定理 4.6

设 A、B 和 C 是任意三个集合，R，S 分别是从 A 到 B，B 到 C 的二元关系，则

$(R\circ S)^{-1}=S^{-1}\circ R^{-1}$

![](https://feishu.cn/file/MGUqbdNscoH4MfxehCQcT3M7nFh)

### 定理 4.7

设 R：A→B，S：A→B，则有

    (1)  $(R∪S)^{-1}＝R^{-1}∪S^{-1}$;                          （分配性）

           $(R∩S)^{-1}＝R^{-1}∩S^{-1}$;

           $(R-S)^{-1}＝R^{-1}-S^{-1}$;

    (2)   $(R^{C})^{−1}＝(R^{−1})^C$ ;                                （可换性）

            $(A×B)^{-1}＝(B×A)$; 　

     (3)   $S\subseteq R \iff  S^{-1}\subseteq R^{-1}$.                      （单调性）

### 4.2.3 关系的幂

设 R：A→A ，则 R 的 n 次幂，记为$R^n$，定义如下：

        (1)$R^0＝I_A＝{<a,a>|a∈A}$;

        (2) $R^1＝R$;

        (3) $R^{n+1}＝R^n\circ R＝R\circ R^n$.

显然$R^n: A\rightarrow A$，且$R^m\circ R^n = R^{m+n},(R^m)^n =R^{mn}$。

### 定理 4.8

 设 A 是有限集合，且$|A|＝n$，R 是 A 上的关系，则：

$$\bigcup_{i=1}^{\infty} \mathbf{R}^{i}=\bigcup_{i=1}^{n} \mathbf{R}^{i}$$

![](https://feishu.cn/file/CEQUbDzk2oWkTYxu2KrceFFWnGf)

![](https://feishu.cn/file/PMKxbmjMOonxc3xzdHvcWdHxnXc)

> 注意复合的性质

> 鸽笼原理： 若有 n＋1 只鸽子住进 n 个笼子，则有一个笼子至少住进 2 只鸽子。

## 4.3 关系的性质 🍈

### 4.3.1 自反性与反自反性

设 R 是非空集合 A 上的关系，

      （1） 如果$∀x（x∈A→<x，x>∈R）=1$，那么称 R 在 A 上是自反的（Reflexive），或称 R 具有自反性（Reflexivity）；

    （2）如果$∀ x（x∈A→<x，x>∉R）=1$，那么称 R 在 A 上是反自反的（Antireflexive），或称 R 具有反自反性（Antireflexivity）。

![](https://feishu.cn/file/J9nPblSYDoNjZPxcUF5cF9XvnWg)

> 个人觉得用关系矩阵更好些：
>
> 自反性：对角线上所有元素都为 1
>
> 反自反性：对角线上的所有元素全为 0
>
> 也就是说 R 是自反时 R 包括所有的$<x,x>$

![](https://feishu.cn/file/UjubbmilBoTvxcxDY5ocsw6Dnjc)

### 4.3.2 对称性和反对称性

设 R 是非空集合 A 上的关系。

（1）$如果∀x∀y（x∈A∧y∈A∧<x，y>∈R→<y，x>∈R）=1$，则称关系 R 是对称的（Symmetric），或称 R 具有对称性（Symmetry）；

（2）$如果∀x∀y（x∈A∧y∈A∧（<x，y>∈R∧<y，x>∈R）→ x=y）=1$，则称关系 R 是反对称的（Antisymmetric），或称 R 具有反对称性（Antisymmetry）

**一个关系既可以是反对称的也可以是对称的**

![](https://feishu.cn/file/DJSAbncMBoNok9xeHbwcOF2unrb)

![](https://feishu.cn/file/FGT2b8cKjoo6RNx1yH3cSUGInmc)

### 4.3.3 传递性

设 R 是非空集合 A 上的关系。如果

$\forall x\forall y\forall z(x∈A∧y∈A∧z∈A∧<x,y>∈R∧<y,z>∈R→<x,z>∈R)=1$,

则称关系 R 是传递的（Transitive），或称 R 具有传递性（Transitivity）。

![](https://feishu.cn/file/VSoVbew70os7KnxAx9kcm5wXnbe)

![](https://feishu.cn/file/SvIKbtU8goAij2xPAHGcU0qznQe)

### 4.3.4 关系的证明

![](https://feishu.cn/file/IMFRbZ642okUqSxa1fLcy2Y7nQe)

![](https://feishu.cn/file/NQc8bGyDaoRqspxdcn6ca4JtnDb)

![](https://feishu.cn/file/ZBa3bTlVtoUarFx0T6ucT4qcnZd)

### 定理 4.9

设 R 是集合 A 上的二元关系，则：

( 1) $R是自反的\iff I_A \subseteq R$;

( 2) $R是反自反的\iff R∩I_A＝Φ$;

( 3) $R是对称的\iff R＝R^{-1}$;

( 4) $R是反对称的\iff R∩R^{-1}\subseteq I_A$;

( 5) $R是传递的\iff R\circ R \subseteq R$.

![](https://feishu.cn/file/OCelbUN5EoxMJhx33j1cURl2nwg)

### 定理 4.10 （关系性质的保守性）

（1）若 R，S 是自反的    ，则$R^{-1},R∪S,R∩S,R\circ S$也是自反的。

（2）若 R，S 是反自反的 ，则$R^{-1},R∪S,R∩S$也是反自反的。

（3）若 R，S 是对称的    ，则$R^{-1},R∪S,R∩S$也是对称的。

（4）若 R，S 是反对称的 ，则$R^{-1},R∩S$也是反对称的。

（5）若 R，S 是传递的    ，则$R^{-1},R∩S$也是传递的**。**

> （１）**逆运算与交运算**具有很好的保守性
>
> （２）并运算、差运算和复合运算的保守性较差

![](https://feishu.cn/file/UNiPbXIUroNKkZxq0SXcFKIynzb)

## 4.4 关系的闭包

设 R 是定义在 A 上的关系，若存在 A 上的另一个关系 R′使得$R\subseteq R^′$且满足：

（1）R′是自反的（对称的、或传递的）；

（2）对任何自反的（对称的、或传递的）关系 R〞，如果$R\subseteq R^{''}$，就有$R^′\subseteq  R^{〞}$。

则称 R′为 R 的自反闭包（Reflexive Closure）（对称闭包（Symmetric Closure）、或传递闭包（Transitive Closure）），分别记为 r（R）（s（R）或 t（R））。

![](https://feishu.cn/file/K51PbS3cHoxF8dxdr8tcgKbUnth)

![](https://feishu.cn/file/Z2yQbWsQ9oVkRfx013zcLcYSnHe)

### 定理 4.11

设 R 是集合 A 上的二元关系，则：

$$(1)  r(R)=R \cup I_{A} 。\\(2)  \mathbf{s}(\mathbf{R})=\mathbf{R} \cup \mathbf{R}^{-1}  。\\(3)  t(R)=\bigcup_{i=1}^{\infty} R^{i}  ，若  |A|=n  ，则  t(R)=\bigcup_{i=1}^{n} R^{i}  。$$

![](https://feishu.cn/file/H4PLbhoDLonj2axtBZXcBKQVnRg)

![](https://feishu.cn/file/D4gzbCVUUoPfaOx1NUicQDBtn4c)

# 第五章 特殊关系

> 🏝️ 这部分本质上还是第四章的内容，大部分题目都躲不开那几个性质的证明和运用

![](https://feishu.cn/file/KlgpbzO7loNPg9xvrCocpnXwnYg)

## 5.1 相容关系（清水河没学）

### 5.1.1 相容关系

设 R 是定义在非空集合 A 上的关系，如果 R 是自反的、对称的，则称 R 是 A 上的相容关系。

### 5.1.2 集合的覆盖

给定非空集合 A，设有集合$S＝\{A(1),A(2),…,A(m)\}$。 如果

- $A_i\subseteq A$且 $A(i)≠ Ø,i=1,2,\cdots,m;$
- $\bigcup_{i=1}^{m}A_i=A$

则 S 被称作集合 A 的一个覆盖。

e.g.  设 $A=\{1,2,3,4,5,6\}$

$$\{\{1,2,4,5\},\{2,3,5\},\{6\}\}和 \{\{1,2,4,5\},\{3,5,6\}\}都是A的一个覆盖$$

所以说一个集合的覆盖是不唯一的。

#### **定理 5.1**

给定集合 A 的一个覆盖 $S=\{A_1,A_2,\cdots,A_n\}$，设：

$$R = A_1\times A_1\cup \cdots A_n\times A_n$$

则 R 是 A 上的相容关系。

证明：

- 自反性 $\forall x \in A,A=\bigcup_{i=1}^nA_i\\\implies \exists i(i\in N^+ \wedge x\in A_i)\\\implies <x,x>\in A_i\times A_i\\\because A_i\times A_i \subseteq R\\\therefore <x,x>\in R\therefore R是自反的.$
- 对称性$  \forall x \in A, \forall y \in A ,\\<x,y>\in R \Rightarrow \exists j\left(j \in \mathbf{N}^{+} \wedge<x, y>\in \mathbf{A}_{\mathbf{j}} \times \mathbf{A}_{\mathbf{j}}\right)\\\because  A_{j} \times A_{j}  是对称的,\\\therefore  <y,x> \in A_{j} \times A_{j} ,即  <y, x>\in R \\\therefore R是对称的。$

综上，R 是 A 上的相容关系

## 5.2 等价关系

### 5.2.1 等价关系

设 R 是定义在非空集合 A 上的关系，如果 R 是自反的、对称的、传递的，则称 R 为 A 上的等价关系。

> 注意：R 是等价关系，则 R 一定是相容关系；反之不然。

整数集 Z 上的整除关系 R 又被称为 Z 上以 n 为模的同余关系（Congruence Relation），记 xRy 为 $x \equiv y(\bmod n)$，通常称为同余式（Congruence）。

如果用 $res_n(x)$表示 x 除以 n 的余数，则：

$$x\equiv y(\bmod n) \Leftrightarrow \operatorname{res}_{n}(x)=\operatorname{res}_{n}(y) $$

Z 上的同余关系 R 将 Z 分成了下面 n 个互不相交的子集，且这些子集的并集为 Z。

$$S_0 = \{\dots,-2n.-n,0,n,2n,\dots\}\\~~~~~~~~~~~~~~~~~~~~~~~\cdots\\S_{n-1}=\{\dots,-2n-1,-n-1,-1,n-1,2n-1,\dots\}$$

我们把这些子集组成的集合称为集合 Z 的一个划分。

### 5.2.2 集合的划分

给定非空集合 A，设有集合 $S=\left\{A_{1}, A_{2}, \ldots, A_{m}\right\}  $如果满足

(1) $A_{i} \subseteq A  且  A_{i} \neq \Phi, i=1,2, \ldots, m ;$

(2)  $A_{i} \cap A_{i}=\Phi, i \neq j, i, j=1,2, \ldots, m ;$

(3)  $\bigcup_{i=1}^{m} A_{i}=A  。$

则称 S 为集合 A 的一个划分（Partition），而$A(1),A(2),…,A(m)$叫做这个划分的块（Block）或类（Class）。

>  注意：集合的一个划分一定是该集合的一个覆盖，反之不然。原因是划分各子集间不能有相同元素。

### 5.2.3 等价类与商集

 设 R 是非空集合 A 上的等价关系，对$∀ x∈A$，称集合

$$[\mathbf{x}]_{R}=\{\mathbf{y} \mid \mathbf{y} \in \mathbf{A} \wedge\langle\mathbf{x}, \mathbf{y}\rangle \in \mathbf{R}\}$$

为 x 关于 R 的等价类（Equivalence Class），或叫作由 x 生成的一个 R 等价类，其中 x 称为 $[x]_R$的生成元（或叫代表元，或典型元）（Generator） **。**

> 等价类的计算方法：
>
> 对 A 中的任意 x，找出以 x 为第一元素的所有序偶，将其第二元素构成集合，这个集合就是$[x]_R$。
>
> ~~用人话说就是随便找一个元素，然后把它的七大姑八大姨找出来放一起就行了~~
>
> - $ \forall x \in A,[x]_R\neq \empty$
> - $\forall x \in \mathbf{A}, \forall \mathbf{y} \in A, \quad y \in[x]_{R} \Rightarrow x \in[y]_{R}$

#### **定理 5.2**

 设 R 是非空集合 A 上的等价关系，则有下面的结论成立。

$$(1)对\forall x \in A,[x]_R\neq \phi\\(2) 对  \forall \mathbf{x} \in \mathbf{A}, \forall \mathbf{y} \in \mathbf{A} ,\\~~~~~~a) 如果  y \in[x]_{R}  ，则有  [x]_{R}=[y]_{R}  ，\\~~~~~~b) 如果  y \notin[x]_{R}  ，则有  [x]_{R} \cap[y]_{R}=\Phi  。\\(3)  \bigcup_{\mathrm{x} \in A}[x]_{R}=\mathbf{A}  。$$

证明：

> 重点是等价关系三个性质的运用

![](https://feishu.cn/file/Qswibe5KUorMc9xAUL5cqDCJnpg)

### 5.2.4 商集

设 R 是非空集合 A 上的等价关系，由 R 确定的一切等价类构成的集合，称为集合 A 上关于 R 的商集（Quotient Set），记为 A/R，即

$$A / R=\left\{[x]_{R} \mid(x \in A)\right\}$$

> 把所有等价类塞在一个集合里就行了，比如上面那个关于 4 同余的题目：$A/R=\{\{1,5,9\},\{2,6\},\{4,8\}\}$

![](https://feishu.cn/file/BfYCbiNTno9rNPxjZkccupRDn1c)

### 5.2.5 等价关系与划分

#### 定理 5.3

设 R 是非空集合 A 上的等价关系，则 A 对 R 的商集 A/R 是 A 的一个划分，称之为由 R 所导出的等价划分。

#### 定理 5.4

 给定集合 A 的一个划分$П={A_1,A_2,…,A_n}$， 则由该划分确定的关系

$$R=\left(A_{1} \times A_{1}\right) \cup\left(A_{2} \times A_{2}\right) \cup \ldots \cup\left(A_{n} \times A_{n}\right)$$

是 A 上的等价关系，称此关系 R 为由划分П所导出的等价关系。

证明：

![](https://feishu.cn/file/OYxVbgAETojD0nx0oDBcbku2nMd)

> 注意这里传递性的证明不能直接使用 $A_i\times A_i$的传递性，原因是无法确定 z 是否和 x，y 处于同一个$A_i\times A_i$里。

## 5.3 次序关系

### 5.3.1 拟序关系

设 R 是非空集合 A 上的关系，如果 R 是反自反和传递的，则称 R 是 A 上的拟序关系（Quasi-Order Relation），简称拟序，记为“＜”，读作“小于”，并将“<a，b>∈＜”记为“a＜b”。

序偶<A，＜>称为拟序集（Quasi-Order Set）。

> 注意：“＜”的逆关系“＜（-1）”也是拟序，用“＞”表示，读作“大于”。

设 R 是非空集合 A 上的关系，如果 R 是反自反和传递的，则称 R 是 A 上的拟序关系。

拟序关系也是反对称的，原因是 **如果关系 R 在非空集合 A 上是反自反和传递的，则 R 一定是反对称的。**

![](https://feishu.cn/file/HV3ubRIUZoFoiGxEYpJcixC9nub)

### 5.3.2 偏序关系

设 R 是非空集合 A 上的关系，如果 R 是自反的、反对称的和传递的，则称 R 是 A 上的偏序关系（Partial Order Relation），简称偏序，记为“≤”，读作“小于等于”，并将“<a，b>∈≤”记为 a≤b。

    序偶<A，≤>称为偏序集（PartialOrder Set）。

![](https://feishu.cn/file/BacGblnAMoFdNFxfcigclzABnye)

## 5.4 哈斯图

如果 A 上的关系 R 是偏序关系，那么可以按照下面的方式简化它的关系图。

1. 用小圆圈或点表示 A 中的元素，省掉关系图中所有的环；  （因自反性）
2. 对任意 x，y∈A，若 x＜y，则将 x 画在 y 的下方，可省掉关系图中所有边的箭头；                                                                   （因反对称性）
3. 对任意 x，y∈A，若 x＜y，且不存在 z∈A，使得 x＜z， z＜y，则 x 与 y 之间用一条线相连，否则无线相连。                                        （因传递性）

作成的图被称为 R 的哈斯图（Hasse 图）。

![](https://feishu.cn/file/JBhkbTj3Co8nYxxkwmUc1jA4nKb)

### 5.4.1  最大元和最小元

 设<A，≤>是偏序集，B 是 A 的非空子集，

（1）如果 $\exists b((b∈B)∧∀x(x∈B→x≤b))=1$， 则称 b 为 B 的最大元素（Greatest Element），简称最大元；

 （2）如果 $\exists b((b∈B)∧∀x(x∈B→b≤x))=1$，则称 b 为 B 的最小元素（Smallest Element）， 简称最小元。

![](https://feishu.cn/file/UoT5bz4BQoZGj3xFlDNcnjW2nRh)

### 5.4.2 极大元和极小元

设<A，≤>是偏序集，B 是 A 的非空子集，

  （1）如果 $\exists b((b∈B)∧∀x(x∈B∧b≤x→x=b))=1$，则称 b 为 B 的极大元素（Maximal Element），简称极大元；

  （2）如果 $\exists b((b∈B)∧∀x(x∈B∧x≤b →x=b))=1$，则称 b 为 B 的极小元素（Smallest Element），简称极小元。

![](https://feishu.cn/file/An8JbmESaoygnAxiNeKcrzOIn1c)

### 5.4.3 界

设<A，≤>是偏序集，B 是 A 的任何一个子集。

 （1）如果 $\exists a(a∈A∧∀x(x∈B→x≤a))=1$，则称 a 为 B 的上界（Upper Bound）。

 （2）如果 $\exists a(a∈A∧∀x(x∈B→a≤x))=1$，则称 a 为 B 的下界（Lower Bound）。

 （3）令 $C=\{y|y是B的上界\}$，则称 C 的最小元为 B 的最小上界（Least Upper Bound）或  上确界，记 SupB。

 （4）令 $D=\{y|y是B的下界\}$，则称 D 的最大元为 B 的最大下界（Greatest Lower Bound）或下确界，记 InfB。

![](https://feishu.cn/file/HrOAbBVujo87qexV1IFcOxrFnxh)

### 定理 5.5

设<A，≤>是一偏序集，B 是 A 的子集。则：

（1）b 是 B 的最大元 $\implies$ b 是 B 的极大元、上界、上确界；

（2）b 是 B 的最小元 $\implies$ b 是 B 的极小元、下界、下确界；

（3）a 是 B 的上确界，且 a∈B$\implies$a 是 B 的最大元；

（4）a 是 B 的下确界，且 a∈B$\implies$a 是 B 的最小元。

### 定理 5.6

设<A，≤>是一偏序集，B 是 A 的子集。则：

（1）若 B 存在最大元，则 B 的最大元是惟一的；

（2）若 B 存在最小元，则 B 的最小元是惟一的；

（3） b 是 B 的最大元 $\iff$ b 是 B 的惟一极大元；

（4） b 是 B 的最小元$\iff$  b 是 B 的惟一极小元；

（5）若 B 存在上确界，则 B 的上确界是惟一的；

（6）若 B 存在下确界，则 B 的下确界是惟一的。

> 在偏序关系<A，≤>中，为什么 A 的非空子集 B 通常存在多个极大元或极小元呢？
>
>  因为这些极大元或者极小元之间不存在偏序关系。

## 5.5 全序关系

 设<A，≤>是一个偏序关系，若对∀x∈A，∀y∈A，总有 x≤y 或 y≤x 之一成立，则称关系“≤”为全序关系（Total Order Relation）或者线序关系（Linear Order Relation），简称全序或者线序。称<A，≤>为全序集（Total Order Set）或者线序集，或者链（Chain）。

>  A 的任何非空子集都有最小元，像这样的全序关系被称为良序关系

![](https://feishu.cn/file/QwkQbJVttoMvGuxeLDGcQzL7nlh)

### 5.5.1 良序关系

 设<A，≤>是一偏序集，若 A 的任何一个非空子集都有最小元，则称“≤”为良序关系（Well Order Rrelation），简称良序，此时<A，≤>称为良序集（Well Order Set）。

>  **（１）“≤”是良序关系⇒“≤”是全序关系⇒“≤”是偏序关系。**
>
>  （２）有限全序集一定是良序集。

### 5.5.2 总结

四种特殊关系：

![](https://feishu.cn/file/TffWbRQIloUbeExUxsBcg8afnCb)

## 5.6 函数

> 函数有关问题的解题思路一般是先证明给出的关系是函数，再用性质证明具体是什么函数（单射、满射、双射）

设 f 是集合 A 到 B 的关系，如果对**每个 x∈A，都存在惟一的 y∈B**，使得<x，y>∈f，则称关系 f 为 A 到 B 的函数（Function）（或映射（Mapping），记为 f:A→B。

其中

-     A 为函数 f 的定义域，记为 domf=A；
-     f（A）为函数 f 的值域，记为 ranf=f（A）。
-     当<x，y>∈f 时，通常记为 $y=f(x)$，

这时称 x 为函数 f 的自变量，y 为 x 在 f 下的函数值（或象）， 也称 x 为 y 在 f 下的原象 。

![](https://feishu.cn/file/XlbObqrRioRGeuxdQJWcoIsXnwg)

>  事实上，计算机的输入−输出关系都可以被看作函数。

当 A 和 B 都是有限集合时，函数和一般关系具有如下**差别**：

|  | 函数 | 关系 |
|-|-|-|
| 集合个数 | $\color{red}{\|B\|^{\|A\|}}$ | $\color{red}{2^{\|A\|\|B\|}}$ |
| 基数（集合元素个数） | $\|A\|$ | $0$\~$\|A\|×\|B\|$ |
| 集合第一个元素 | 互不相同 | 可以相同 |

### 5.6.1 函数的类型

设 f 是从集合 A 到集合 B 的函数，

（1）如果$∀x_1∀x_2(x_1∈A∧x_2 ∈A∧x_1≠ x_2 )→f(x_1)≠f(x_2))=1$

或者$∀x_1∀x_2(x_1∈A∧ x_2∈A∧f(x_1)=f(x_2)→x_1= x_2)=1$，则称 f 为从 A 到 B 的单射（Injection）或一对一映射（One to One Mapping）。

（2）如果 ranf=B 或者$∀y(y∈B→ \exists x(x∈A∧f(x)=y)=1$，则称 f 为从 A 到 B 的满射（Surjection）或从 A 到 B 上的映射。

（3）如果 f 既是单射，又是满射，则称 f 为从 A 到 B 的双射（Bijection）或一一映射。

（4）如果 A＝B，则称 f 为 A 上的函数；当 A 上的函数 f 是双射时，称 f 为变换（Transform）。

> 个人理解：单射就是不同的 x 对应不同的 y ，满射就是所有 y 都能被映射

**结论** | 若 f 是从有限集 A 到有限集 B 的函数，则有：

1. f 是单射的**必要**条件为|A|≤|B|；
2. f 是满射的**必要**条件为|B|≤|A|；
3. f 是双射的**必要**条件为|A|＝|B|。

### 定理 5.7

设 A，B 是有限集合，且|A|=|B|，f 是 A 到 B 的函数，则 f 是单射当且仅当 f 是满射。

证明：

![](https://feishu.cn/file/GkDObBDTSoIYEKxuTSrc4dvxnob)

> 重要函数书本上有，看看就行
>
> ![](https://feishu.cn/file/G9hGbxcJqoBfDgxQU2gca1PBnig)

## 5.7 函数的运算

### 5.7.1 函数的复合运算

设 f：A→B，g：B→C 是两个函数，如果 f 与 g 的复合关系

$$f\circ g＝{<x,z>|x∈A∧z∈C∧\exists y(<x,y>∈f∧<y,z>∈g)}$$

是从 A 到 C 的函数，则称$f\circ g$为 f 与 g 的复合函数（Composition Function）。

![](https://feishu.cn/file/UgXgboE60ot3QsxbvBacS0nvnhc)

### 定理 5.8

设 f 和 g 分别是 A 到 B 和从 B 到 C 的函数，则：

（1） 如 f，g 是满射，则 fog 也是从 A 到 C 满射；

（2） 如 f，g 是单射，则 fog 也是从 A 到 C 单射；

（3） 如 f，g 是双射，则 fog 也是从 A 到 C 双射。

![](https://feishu.cn/file/LAFwbk2MHoSgjwxP11RcZgCknWd)

### 定理 5.9

设 f 和 g 分别是 A 到 B 和 B 到 C 的函数，则

（1）如 fog 是 A 到 C 的满射，则 g 是 B 到 C 的满射；

（2）如 fog 是 A 到 C 的单射，则 f 是 A 到 B 的单射；

（3）如 fog 是 A 到 C 的双射，则 f 是 A 到 B 的单射，g 是 B 到 C 的满射。

![](https://feishu.cn/file/G6QSbe1H7owONcx0I77cwqrPn87)

### 5.7.2 函数的逆运算

设 f:A→B 的函数。如果

$$f^{-1}＝\{<y,x>|x∈A∧y∈B∧<x,y>∈f\}$$

是从 B 到 A 的函数，则称 f（-1）：B→A 的逆函数（Inverse Function）。

![](https://feishu.cn/file/YfAObFBeDo4t46xQi2rcu9HHnCf)

### 定理 5.10

设 f 是 A 到 B 的双射函数，则：

$$  f^{-1}\circ f＝I_B＝\{<b,b>|b∈B\}；\\  f\circ f^{-1}＝I_A＝\{<a,a>|a∈A\}；\\  I_A\circ f＝f\circ I_B＝f。\\$$

证明详见定理 4.4。

### 定理 5.11

 若 f 是 A 到 B 的双射，则 f 的逆函数 f（−1）也是 B 到 A 的双射。

### 5.7.3 置换函数（不考）

 设 $A=\{a_1,a_2,…,a_n\}$是有限集合。从 A 到 A 的双射函数称为 A 上的置换或排列（Permutation），记为 P:A→A，n 称为置换的阶（Order）。

n 阶置换$P:A\rightarrow A$常表示为：

$$P=\left(\begin{array}{ccccc}a_{1} & a_{2} & a_{3} & \cdots & a_{n} \\P\left(a_{1}\right) & P\left(a_{2}\right) & P\left(a_{3}\right) & \cdots & P\left(a_{n}\right)\end{array}\right)$$

如：设 A＝{1，2，3}，请写出 A 上的所有置换 P。

![](https://feishu.cn/file/HujQbwFhOowBpcxIEFhcLAGbnhc)

---

# 第六章 图 🖼

> 📍 本章掌握要求
> 重点掌握：1。图的概念 2。图论的基本内容 3。通路与回路 4。图的连通性
> 一般掌握：1。图的同构 2。图的构成与证明

![](https://feishu.cn/file/S0HYbqMMmoGu64xA3j7csj9rnrh)

## 6.1 图的基本概念

### 6.1.1 图的定义

一个图是一个序偶<V，E>，记为 $G=<V,E>$其中

1. $V=\{v_1,v_2,\cdots,v_n\}$是有限非空集合， $v_i$称为结点，简称点，$V$称为结点集。
2. $E$是有限集合，称为边集， $E$中的每个元素都有$V$中的结点与之对应。
3. $e=(u,v)=(v,u)$称为无向边。 $e=<u,v>$称为有向边，其中 u 为 e 的始点，v 为 e 的终点，统称为 e 的端点。

### 6.1.2 图的表示

- 设图$G=<V,E>$，并假定结点已经有了从 $v_1到v_n$的次序，则 n 阶方阵 $A_G=(a_{ij})_{n*n}$称为 G 的邻接矩阵，其中

$$\begin{equation}\left\{\begin{aligned}a_{ij}=1,   &若(v_i,v_j)\in E或<v_i,v_j>\in E\\a_{ij}=0,   &否则\\\end{aligned}\right.\end{equation}$$

### 6.1.3 邻接点与邻接边

- 在图 G=<V ， E>中，若两结点 u 和 v 为 e 的两个端点，则称 u 和 v 互为邻接点，u、v 与 e 互为关联
- 具有公共端点的两条边为邻接边，端点相同的边称为环（自回路）
- 不与任何结点相邻接的结点称为孤立结点
- 仅由孤立结点组成的图称为零图，仅含一个节点的零图称为平凡图，含有 n 个结点、m 条边的图称为（n，m）图，含有 n 个结点的图称为 n 阶图

### 6.1.4 图的分类

- 每条边都是无向边（有向边）的图称为无向图（有向图），有一些边是有向边的图称为混合图
- 按有无平行边分类

  - 平行边：在有向图中，若两结点之间有相同始点和终点的几条边，则这几条边为平行边；在无向图中，两结点之间的几条边称为平行边。
  - 两节点之间平行边的条数称为的重数，有平行边的图称为多重图
  - 非多重图称为**线图**，无环的线图称为简单图
- 赋权图：对每条边（结点）赋予非负实数值的图

### 6.1.5 图的操作

设图 $G=<V ， E>$

1. 设 $e\in E$，用 $G-e$ 表示从 $G$ 中去掉边 $e$ 所得到的图
2. 设 $v\in V$，用 $G-v$ 表示从 $G$ 中去掉结点 $v$ 及 $v$ 关联的所有边得到的图
3. 设 $e=(u,v)\in E$，用 G\e 表示从 G 中删除 e，将 e 的两个端点 u，v 用一个新的结点 w 代替，使 w 关联除 e 外的 u 和 v 关联的一切边，称为 e 的**收缩**

### 6.1.6 子图 / 补图 / 完全图

**概念快速辨析**：

1. 完全图：任意两个节点之间都有边

   1. 无向完全图边数： $\frac{n(n-1)}{2}$
   2. 有向完全图边数： $n(n-1)$
2. 补图：完全图减去简单图
3. 子图（真子图）：节点和边都是真子集
4. 生成子图：顶点一致，边是子集
5. 导出子图：所有与当前点集有关的边都要有

PPT 中具体概念：

> - 设图$G=<V,E>$和图$G_1=<V_1,E_1>.$
>
>   - 若$V_1\subseteq V,E_1\subseteq E$，则称$G_1$是$G$的**子图**，记为$G_1\subseteq G$。
>   - 若$G_1\subseteq G$，且$G_1≠G$（即$V_1\sub V$或$E_1\sub E$），则$G_1$是$G$的**真子图**，记为$G_1\sub G$。
>   - 若$V_1=V,E_1\subseteq E$，则$G_1$是$G$的**生成子图**
>   - 设$V_2\subseteq V$且$V_2≠∅$，以$V_2$为结点集，以两个端点均在$V_2$中的边的全体为边集的$G$的子图，称为$V_2$导出的$G$的子图，简称$V_2$的**导出子图**
> - 设 $G=<V ， E>$为一个具有 n 个结点的无向简单图，如果 G 中任意两个结点之间都有边相连，则 G 为无向完全图，简称为完全图，记为$K_n$。
> - 设 $G=<V ， E>$为一个具有 n 个结点的有向简单图，如果 G 中任意两个结点之间都有两条方向相反的有向边相连，则 G 为有向完全图，记为$K_n$。
> - 设 $G=<V ， E>$为简单图，G'=$<V,E_1>$为完全图，则称 $G_1=<V,E_1-E>$为 G 的补图，记为 $\overline{G}$

### 6.1.7 结点的度数和握手定理

**相关定义：**

1. 图$G=<V, E>$中以结点$v\in V$为端点的边数（**有环时计算两次**）称为结点$v$的度数，记为$deg(v)$
2. 有向图$G=<V,E>$中
以结点$v$为始点的边数称为$v$的出度，记为$deg^+(v)$
以结点$v$为终点的边数称为$v$的入度，记为$deg^-(v)$
显然， $deg(v)=deg^+(v)+deg^-(v)$
3. 图$G=<V,E>$，度数为$1$的结点称为悬挂结点，悬挂结点为端点的边称为悬挂边。

- **握手定理： 图中结点度数的和等于边数的两倍，即** $\sum\limits_{v\in V} {deg(v)}=2|E|$
- **图中度数为奇数的结点个数为偶数**
- 有向图中各结点的出度之和等于入度之和等于边数， $\sum\limits_{v\in V} {deg ^+(v)}= \sum\limits_{v\in V} {deg^-(v)}=|E|.$
- 设 $V=\{v_1,v_2,\cdots,v_n\}$为 G 的结点集，称 $(deg(v_1),deg(v_2),\cdots,deg(v_n))为G的\textcolor{red}{度数序列}$

### 6.1.8 图的同构

设两个图$G=<V,E>$和$G'=<V',E'>$，如果存在双射函数$g:V→V'$，使得对于任意的$e=(vi,vj) \in E$当且仅当$e'=(g(vi),g(vj)) \in E'$，并且$e$与$e'$的重数相同，则称$G$与$G'$同构（Isomor-phism），记为$G\cong G'$。

> 对于同构，形象地说，若图的结点可以任意挪动位置，而边是完全弹性的，只要在不拉断的条件下，一个图可以变形为另一个图，那么这两个图是同构的。

两个图同构的**必要**条件：

1. 节点数目相同。
2. 边数相同。
3. 度数相同的节点数相同。

## 6.2 通路、回路与连通性

### 6.2.1 通路与回路

给定图 G = <V，E>中结点与边交错出现的序列 $Γ=v_0e_1v_1e_2v_2\cdots e_kv_k$

1. 若Γ中边 $e_i$的两端点是 $v_{i-1}和v_i$，i=1，2，...，k，则称Γ为结点 $v_0v_k $的通路。 $v_0和v_k$分别为此通路的始点和终点，统称通路的端点。通路中边的数目 k 为通路的长度，当 $v_0=v_n$时，此通路称为回路。
2. 若通路中的所有边互不相同，则称此通路为简单通路（迹）；若回路中的所有边互不相同，则称此回路为简单回路（闭迹）。
3. 若通路中的所有结点互不相同，则称此通路为基本通路（初级通路、路径）；若回路中除了 $v_0和v_k$外的所有结点互不相同，则称此回路为基本回路（初级回路、圈）。

Tips: **简单：所有边互不相同；基本：所有节点互不相同**。

补充说明：

> 1. 回路是通路的特殊情况。因此当我们提到某条通路时它可能是回路，但是我们提到基本通路时，一般是指它不是基本回路的情况。
> 2. 基本通路（回路）一定是简单通路（回路），没有重复的节点一定没有重复的边。

#### 邻接矩阵计算通路/回路数目

> 📌 设 $G=<V，E>$为线图， $V=\{v_1,v_2,\cdots,v_n\},A=(a_{ij})_{n*n}$为 G 的邻接矩阵， $A_m=(a_{ij}^{(m)})_{n*n}$，则
> 1.  $a_{ij}^{(m)}$为从结点$v_i$到结点$v_j$长度为$m$的**通路数目**
> 2.  $a_{ii}^{(m)}$为结点$v_i$到自身的长度为$k$的**回路数目**
> 3.  $\sum\limits_{i=1}^n\sum\limits_{j=1}^na_{ij}^{(m)}$为$G$中长度为$m$的通路（含回路）的总数

![](https://feishu.cn/file/HHBXbuavxozItZxGWFvcNOljnkf)

#### **可达性矩阵**

在图 $G<V，E>$中， $v_i,v_j\in V$

1. 如果从 $v_i到v_j$存在通路，则称 $v_i到v_j$是可达的，否则不可达。规定任何节点到自身都是可达的
2. 如果 $v_i到v_j$可达，则称长度最短的通路为 $v_i到v_j$的短程线，从 $v_i到v_j$的短程线的长度称为 $v_i到v_j$的距离，记为 $d(v_i,v_j)$。如果 $v_i到v_j$不可达，则 $d(v_i,v_j)=\infty$

一些感觉用处不大的结论：

> 1. 在一个具有 n 个结点的图中，如果从结点$vi$到结点$vj(vi\ne vj)$存在一条通路，则从$vi$到$vj$存在一条长度**不大于 n-1 的基本**通路。
> 2. 在一个具有 n 个结点的图中，如果经过结点$vi$的回路，则存在一条经过$vi$的长度**不大 n 的基本回路**。

**可达性矩阵的计算**

设 $G=<V，E>$是一个线图，其中 $V=\{v_1,v_2,\cdots,v_n\}$，并假定结点已经有了从 $v_1到v_n$的次序，则称 n 阶方阵  $P=(p_{ij})_{n*n}$为 G 的可达性矩阵，其中

$$p_{ij}=\left\{\begin{array}{ll}1， & 当v_i到v_j至少存在一条非零长度的通路\\0， & 否则\end{array} \quad (i,j =1,2,3,\cdots,n)\right.$$

其他计算方式：

$$P = A \vee A^{(2)} \vee A^{(3)} \vee ... \vee A^{(n)} = \vee^n_{i=1}A^{(i)}$$

这里$A^{(i)}$表示做矩阵布尔乘法的 i 次幂。

![](https://feishu.cn/file/M3Cwber2GoLqZKxkSlvc1hS8nV7)

**判断有向图的连通性**

![](https://feishu.cn/file/KspFbippmoSHTqxulGkcYSfnnqe)

1. 强连通图：当且仅当它的可达性矩阵 P 的**所有元素**均为 1；
2. 单向连通图：当且仅当它的可达性矩阵 P 及其转置矩阵$P^T$经过布尔并运算后所得的矩阵$P’= P∨P^T$中**除主对角元外其余元素**均为 1
3. 弱连通图： 当且仅当它的**邻接矩阵** A 及其转置矩阵$A^T$经布尔并运算所得的矩阵$A’= A∨A^T$作为邻接矩阵而求得的可达性矩阵$P’$中所有元素均为 1。

### 6.2.2 无向图的连通性

若无向图 G 中的任何两个结点都是可达的，则称 G 是连通图，否则为非连通图（分离图）

1. 无向完全图 $K_n(n\geq1)$都是连通图，而多于一个结点的零图都是非连通图。
2. 非平凡无向线图 G 是连通图当且仅当它的可达性矩阵的所有元素均为 1

> 📌 无向图 G=<V，E>中结点之间的可达关系 R 定义如下
> $$R=\{<u,v>|u,v\in V,u到v可达\}$$
> 则 R 是 V 上的等价关系

无向图 G=<V，E>中结点之间的可达关系 R 的每个等价类导出的子图都称为 G 的一个连通分支，用 p（G）表示 G 中的连通分支个数。

无向图 G 是连通图当且仅当 p（G）=1；每个结点和每条边都在且仅在一个连通分支中。

### 6.2.3 有向图的连通性

设 G=<V，E>是一个有向图

1. 略去 G 中所有有向边的方向得到无向图 G'，如果 G'是连通图，则 G 是连通图（弱连通图），否则 G 是非连通图
2. 若 G 中任何一对结点之间至少有一个结点到另一个结点是可达的，则称 G 是单向连通图
3. 若 G 中任何一对结点之间都是相互可达的，则称 G 是强连通图

**Tips: 弱联通：无向联通；单向联通：一个节点可达；强连通：都可达。**

> 📌 有向图 G 是**强连通图**的充分必要条件是 G 中存在一条经过所有结点的回路
> 有向图 G 是**单向连通图**的充分必要条件是 G 中存在一条经过所有结点的通路

![](https://feishu.cn/file/CqH0bZDKeo2TShxlVGrcme6knJf)

**在有向图 G=<V，E>中**

- 它的每个结点位于且仅位于一个强（弱）连通分支中
- 它的每一个结点至少位于一个单向连通分支中
- 它的每一条边最多在一个强连通分支中；至少在一个单向连通分支中；在且仅在一个弱连通分支中。

### 最短路算法

#### 单点 - Dijkstra 算法

基本思想：

1. 初始化： 将  $v_{1}$  置为  $P$  标号，  $d\left(v_{1}\right)=0, P=   \left\{v_{1}\right\}, v_{i} \in V, i \neq 1$， 置  $v_{i}$  为  $T$  标号， 即 $T=V-P$  且

$$d\left(v_{i}\right)=\left\{\begin{array}{ll}w\left(v_{1}, v_{i}\right), & \text { 若 }\left(v_{1}, v_{i}\right) \in E \\\infty & \text { 若 }\left(v_{1}, v_{i}\right) \notin E\end{array}\right.$$

1. 找最小： 寻找具有最小值的 T 标号的结点。若为 $v_{k}$ ， 则将 $v_{k}$ 的 $T$标号改为$P$标号， 且  $P=   P \cup\left\{v_{k}\right\}, T=T-\left\{v_{k}\right\}$
2. 修改： 修改与$v_{k}$相邻的结点的$T$标号值。$v_{i} \in V$ ,

$$d\left(v_{i}\right)=\left\{\begin{array}{ll}d\left(v_{k}\right)+w\left(v_{k}, v_{i}\right), & \text { 若 } d\left(v_{k}\right)+w\left(v_{k}, v_{i}\right)<d\left(v_{i}\right) \\d\left(v_{i}\right) & \text { 否则 }\end{array}\right.$$

1. 重复第 2 和第 3 步，直到$v_n$改为$P$标号为止。

运算示例见评论

#### 任意两点 - Floyd 算法

基本思想见评论

个人理解：

1. 根据边权构造长度矩阵$D^{(0)}$，不连通的设为正无穷。
2. 枚举第$k$个节点作为中间节点，根据$d_{i j}^{(k)}=\min \left\{d_{i j}^{(k-1)}, d_{i k}^{(k-1)}+d_{k j}^{(k-1)}\right\}$去更新长度矩阵

运算示例见评论

---

# 第七章 树🌴

> 📌 本章重点掌握：与树相关基本概念，树的性质，树的基本算法。

![](https://feishu.cn/file/AZjEbLZo6ojwFsxfVLucDivJnK9)

## 7.1 树

### 7.1.1 树的定义和性质

**树的定义**

- 连通而不含回路的无向图称为无向树，常用 T 表示
- 树中度数为 1 的结点称为叶；度数大于 1 的结点称为分支点（内部结点）
- 每个连通分支都是树的无向图称为森林
- 平凡图称为平凡树
- 树一定是简单图
- 任何非平凡树中都无度数为 0 的结点

**树的性质**

设无向图 G=<V，E>，|V|=n，|E|=m，则下列各命题是等价的

- G 连通且不含回路（即 G 是树）
- G 中无回路，且 m=n-1
- G 是连通的，且 m=n-1
- G 中无回路，但在 G 中任意两结点之间增加一条新边，就会得到唯一的一条基本回路
- G 是连通的，但删除 G 中的任意一条边后，就不连通（n≥2）
- G 中每一对结点之间都有唯一的一条基本通路（n≥2）

**树的特点**

在结点给定的无向图中，树是边最多的无回路图，也是边数最少的连通图

在无向图 G=（n，m）中，若 m<n-1，则 G 是不连通的，若 m>n-1，则 G 必含回路

任意非平凡树 T=（n，m）都至少有两片叶

### 7.1.2 生成树

给定图 G=<V，E>，若 G 的某个生成子图是树，则称之为 G 的生成树，记为 $T_G $。生成树 $T_G$中的边称为树枝，G 中不在 $T_G $中的边称为弦， $T_G $的所有弦的集合称为生成树的补。

- 一个图 G=<V，E>存在生成树 $T_G =<V_T,E_T> $的充分必要条件是 G 是连通的。

> 📌 求连通图 G=<V，E>的生成树的算法
> 1. 破圈法：每次删除回路中的一条边，其删除的边的总数为 **m-n+1**
> 2. 避圈法：每次选取 G 中一条与已选取的边不构成回路的边，选取的边的总数为 **n-1**
> 3. 广度优先搜索算法
>
>    1. 任选 $s\in V$，将 s 标记为 0，令 L={s}，V = V - {s}，k = 0
>    2. 如果 $V=\empty,则转d. 否则令k=k+1$
>    3. 依次对 L 中所有标记为 k-1 的结点 v，如果它与 V 中的结点 w 相邻接，则将 w 标记为 k，制定 v 为 w 的前驱，令 $L=L\cup\{w\},V=V-\{w\}$，转 b。
>    4.  $E_G=\{(v,w)|w \in L-\{s\},v为w的前驱\}，结束.$

### 7.1.3 最小生成树

**定义**

设 G=<V，E>是连通的赋权图，T 是 G 的一棵生成树，T 的每个树枝所赋权值之和称为 T 的权，记为 w（T）。G 中具有最小权的生成树称为 G 的最小生成树

> 📌 求最小生成树的算法（见评论区）
> 1. Kruskal 算法（找边）
> 2. Prim 算法（找点）

> 注意，若有边的权值相等，最小生成树可能不止一颗，但是最小权相同

## 7.2 根树

### 7.2.1 根树的定义与分类

一个有向图，若略去所有有向边的方向所得到的无向图是一颗树，则这个有向图称为有向树

一颗非平凡的**有向树**，如果恰有**一个结点的入度为 0**，其余所有**结点的入度均为 1**，则称之为**根树（外向树）**

- 入度为 0 的结点称为根；出度为 0 的结点称为叶；**入度为 1，出度大于 0 的结点称为内点**
- **内点和根统称为分支点**
- 在根树中，从根到任一结点 v 的通路长度称为该结点的层数，所有结点的层数中最大的称为根树的高

**用家族关系表示根树中各结点间的关系**

1. 在根树中，若从结点 $v_i到v_j可达$，则称 $v_i是v_j的$祖先， $v_j是v_i的$后代，若 $<v_i,v_j>$是根树中的有向边，则称 $v_i是v_j的$父亲， $v_j是v_i的$儿子，如果两个结点是同一个结点的儿子，则这两个结点是兄弟。
2. 在根树 T 中，若每个分支点至多有 k 个儿子，则称 T 为 k 元树，若每个分支点都恰有 k 个儿子，则称 T 为 k 元完全树
3. 若 k 元树 T 是有序的，则称 T 为 k 元有序树；若 k 元完全数是有序的，则称 T 为 k 元有序完全树。
4. 在根树 T 中，任一结点 v 及其所有后代导出的子图 T'称为 T 的以 v 为根的子树
5. 二元有序树的每个结点 v 至多有两个儿子（左儿子，右儿子），两棵子树（左子树，右子树）
6. 以 v 为根的子树包含 v，而 v 的左（右）子树不含 v

**在 k 元完全树中，若叶数为 t，分支点数为 i，则**

$$(k-1)\times i =t-1$$

### 7.2.2 根树的遍历

> 📌 二元树的遍历算法
> 1. 先根次序遍历算法
>
>    1. 访问根
>    2. 按先根次序遍历根的左子树
>    3. 按先根次序遍历根的右子树
> 2. 中根次序遍历算法
>
>    1. 按中根次序遍历根的左子树
>    2. 访问根
>    3. 按中根次序遍历根的右子树
> 3. 后根次序遍历算法
>
>    1. 按后根次序遍历根的左子树
>    2. 按后根次序遍历根的右子树
>    3. 访问根

> 📌 根树转化为二元树算法
> 1. 从根开始，保留每个父亲与其最左边儿子的连线，撤销与别的儿子的连线
> 2. 兄弟之间用从左向右的有向边链接
> 3. 按如下方法确定二元树中结点的左儿子和右儿子：直接位于给定结点下面的结点，作为左儿子，对于同一水平线上与给定结点右邻的结点，作为右儿子，以此类推。
> 要点：弟弟变右儿子

> 📌 森林转化为二元树算法
> 1. 先把森林中的每一棵树都表示成二元树
> 2. 除第一棵二元树外，依次将剩下的每棵二元树作为左边二元树的根的右子树，直到所有的二元树都连成一棵二元树为止。

![](https://feishu.cn/file/Kj3KbE08qoNYu4x7uwEcrk3ynxe)

### 7.2.3 最优树与赫夫曼算法

![](https://feishu.cn/file/GWPebP4Vboi98sx3cgncJJQ4nef)

**最优树**

![](https://feishu.cn/file/TRqsbYXRdoKcToxPzY3cHEVvn44)

> 📌 赫夫曼算法：
> 1. 初始：令 $S = \{w_1,w_2,\cdots,w_t\}$；
> 2. 从 S 中取出两个最小的权 $w_i,w_j$， $结点v_i,带权w_i,画结点v_j,带权w_j.画v_i和v_j的父亲v，链接v_i和v,v_j和v，令v带权w_i+w_j;$
> 3. 令 $S=(S-\{w_i,w_j\})\cup\{w_i+w_j\}$；
> 4. 判断 S 是否只含一个元素。若是，则停止，否则转 2。

# 第八章 特殊图🏊‍♂️

![](https://feishu.cn/file/Fnw3b9zJ2oLXlGxXlc2c66BKnef)

## 欧拉图🍥

设$G$是无孤立节点的图，若存在一条通路（回路），经过图中每**边**一次且仅一次，则称此通路（回路）为该图的一条**欧拉通路（回路）** ，具有欧拉**回路**的图称为欧拉图。

### 欧拉图的判定

- 无向图（**联通**）：

  1. ～ 具有一条欧拉通路，且仅有 0 或 2 个奇度数节点。
  2. ～ 具有一条欧拉**回路**，且度数均为偶数。
- 有向图（**联通**）：

  1. ～ 具有一条欧拉通路，一个结点入度比出度大 1，另一个结点出度比入度大 1，其余入度等于出度。
  2. ～ 具有一条欧拉**回路**，且所有节点入度等于出度。

> 所有定理和推论都是充要条件

### Fleury 算法

![](https://feishu.cn/file/Yiw1b7cIao9RwKxMGAZcwUgznVb)

![](https://feishu.cn/file/CU5vbTkUEot68KxG9JPcFiIrn2b)

的个人理解：

> 每走过一条边就把这条边去掉，看看该边是不是桥，即去掉该边后图是否不连通，可以看看例题
>
> 不是完全不取桥，是有其他非桥的边可选时不取桥

## 哈密顿图🍵

> 哈密顿图是个难点，**21 信软压轴😱😱😱**就是哈密顿图的判断，见评论

定义：经过图中每个**结点**一次且仅一次的通路（回路）称为**哈密顿通路（回路）** ，具有哈密顿**回路**的图称为哈密顿图。

### 哈密顿的判定

#### 必要条件

通常用必要条件的逆叙述去判断**不是哈密顿图**

![](https://feishu.cn/file/OvkFbihnsosy3WxAZOmcPrVbnjb)

其中$p(G-V_1)$是从$G$中删除$V_1$后所得到图的连通分支数。

#### 充分条件

无向图判定：$G=<V,E>$具有$n$个结点

1. 对于任意两个不相邻的结点$u,v \in V$，均有 $deg(u)+deg(v)>=n-1$，则存在哈密顿通路。
2. **对于任意两个不相邻的结点**$u,v \in V$**，均有** $deg(u)+deg(v)>=n$**，则存在哈密顿回路。**
3. 对于任意的$v \in V$，均有$deg(v)>=\frac{n}{2}$，则为哈密顿图

有向图判定：（$K_n$是指完全图）

![](https://feishu.cn/file/N7Webj1gToPUfrx4Ke3cKjosnPg)

> 注意：哈密顿的判定不是充分必要条件

## 偶图🎯

![](https://feishu.cn/file/Owmvb1eTYoBSd5xRFXXc2fkmnXe)

![](https://feishu.cn/file/MlD0b2RmDoGtpuxXZ6vcpFGBnVb)

![](https://feishu.cn/file/XB0KbOw4NoHizRxRGI8cVySWnhf)

K i,j : 完全偶图，完全二分图

### 偶图的判定

无向图$G=<V,E>$为偶图的**充分必要**条件是 G 的**所有回路长度均为偶数。**

通常用其逆否命题，来判断不是偶图：

![](https://feishu.cn/file/D4HXbpJY0o60k2x9jMzchXsgnwd)

### 匹配

![](https://feishu.cn/file/BbKHbp2NzoTjmdxmMBucaKjjn7g)

> ~~函数的具象化~~

#### 匹配的判定

![](https://feishu.cn/file/NWzsbrg6hoSWy8xTrOOczA66nZ4)

**t 条件（充分）**：

设$G=<V_1,E,V_2>$是一个偶图，如果满足条件

1. $V_1$中每个结点至少关联 t 条边
2. $V_2$中每个结点至多关联 t 条边

则 G 中存在 $V_1$到$V_2$的匹配。

> 判断 t 条件非常简单，只需要计算 V1 最小度数和 V2 最大度数
>
> 利用相异性条件比较复杂，通常会先利用 t 条件判断

## 平面图🏖️

![](https://feishu.cn/file/KFq2blsyNooWTKxiGhPc0Ov2n2g)

如果能把一个无向图Ｇ的所有结点和边画在平面上，使得任何两边除公共结点外没有其他交叉点，则称Ｇ 为平面图（Plane Graph）， 否则称Ｇ 为非平面图（Nonplanar Graph）。

### 平面图的判定

![](https://feishu.cn/file/OX3ebE9ePoLjcXxg3ibc33SGnQd)

> ~~看看例题喵，看看例题谢谢喵~~

### 欧拉公式🏅

![](https://feishu.cn/file/QhYIbgMYzom74RxkSmMc5MIpnOg)

![](https://feishu.cn/file/E91qbxObaoC4Vlxaz6vcOw67nDf)

1. 平面图中所有面的次数之和等于边数的 2 倍。
2. **欧拉公式**：设$G=<V,E>$是连通平面图，若它有 n 个结点， m 条边和 r 个面，则有 $n-m+r=2$

两个推论：（证明过程见评论）

1. $m\le3n-6$
2. $m\le\frac{k}{k-2}(n-2)$

**通常使用两个推论的逆否命题来判断不是平面图**

> 而在涉及到平面图的点边面的关系时，几乎**绕不开**欧拉定理（看看例题，给出了推论的证明，很多题目的思路也是一样的）

> 如果推广到非连通平面图呢？

### 库拉托夫斯基定理

![](https://feishu.cn/file/ZiBWbKPiNogQHWxqWT9c3zQunlh)

解题分析和方法

1. 在计算和证明与结点的度数有关的问题时，**欧拉公式**非常有用；经常使用**握手定理**；
2. 反证法非常有用，特别是在证明惟一性和不存在的时候。

## 判定方法汇总

<table><colgroup><col/><col/><col/></colgroup><tbody><tr><td></td><td>无向图</td><td>有向图</td></tr><tr><td>欧拉通路</td><td>仅有 0 或 2 个奇度数节点<b>（充要条件）</b></td><td>一个结点入度比出度大 1，另一个结点出度比入度大 1，其余入度等于出度。<b>（充要条件）</b></td></tr><tr><td>欧拉图（欧拉回路）</td><td>度数均为偶数<b>（充要条件）</b></td><td> 入度等于出度<b>（充要条件）</b></td></tr><tr><td>哈密顿通路</td><td>任意两个不相邻的结点<latex>\deg(u)+\deg(v)\ge n-1<br/></latex></td><td>🤗</td></tr><tr><td>哈密顿图（哈密顿回路）</td><td>任意两个不相邻的结点<latex>\deg(u)+\deg(v)\ge n<br/></latex></td><td>转为无向图后包含生成子图<latex>K_n<br/></latex></td></tr><tr><td><b>非</b>哈密顿通路</td><td colspan="2">找到<latex>V</latex>的某个非空子集<latex>V_1</latex>，使得<latex>p(G-V_1)&gt;|V_1|+1<br/></latex></td></tr><tr><td><b>非</b>哈密顿图</td><td colspan="2">找到<latex>V</latex>的某个非空子集<latex>V_1</latex>，使得<latex>p(G-V_1)&gt;|V_1|</latex></td></tr><tr><td><b>非</b>哈密顿通路/图</td><td colspan="2">强烈推荐：标 AB</td></tr><tr><td>偶图</td><td colspan="2">所有回路长度均为偶数<b>（充要条件）</b></td></tr><tr><td><b>非</b>平面图</td><td colspan="2">存在一个能收缩为<latex>K_5</latex>或<latex>K_{3,3}</latex>的子图<b>（充要条件）</b><br/><latex>m&gt;3n-6<br/></latex> 或 <latex>m&gt;\frac{k}{k-2}(n-2),k<br/></latex>为次数</td></tr></tbody></table>

偶图和平面图默认都是无向图🤗

---

# 教材&习题答案

# 一些总结

三大板块：数理逻辑，二元关系，图论

## 数理逻辑

文字: 命题变元和命题变元的否定

子句：有限个文字的析取式

短语：有限个文字的合取式

> $P、\neg P$是文字，子句，也是短语

析取范式：有限个短语的析取式

合取范式：有限个子句的合取式

最小项、最大项、主析取范式、主合取范式

推理（P、T、CP、EG、UG、ES、US）

**看评论**

## 二元关系

五大性质（量词都是∀）：

自反性，反自反性

对称性，反对称性

传递性

五大关系：

等价关系：自反、对称、传递（e.g. 模运算）

拟序关系：反自反、反对称、传递（e.g. 小于）

偏序关系：自反、反对称、传递（e.g. 小于等于）

全序关系：所有元素之间都能比较大小，哈斯图呈链条状

良序关系：任何非空子集，都存在最小的元素

函数：

单射（不同的x对应不同的y）、满射（所有y都有x对应）、双射

## 图论

😭😭😭不会

> 👊 可恶，跟文字、短语、子句、析取范式、合取范式、最小项、最大项、主析取范式、主合取范式、P、T、CP、EG、UG、ES、US、自反性、反自反性、对称性、反对称性、传递性、等价关系、拟序关系、偏序关系、全序关系、良序关系、最大元、最小元、极大元、极小元、上界、下界、最小上界、最大下界、单射、满射、双射、顶点、边、弧头、弧尾、子图、生成图、零图、平凡图、完全图、有向图、无向图、混合图、多重图、线图、简单图、赋权图、Dijkstra、Floyd、Kruskal、Prim、Fleury、树、根、树叶、树枝、叶结点、内点、分支节点、弦、补、哈夫曼树、生成树、根树、通路、回路、欧拉图、哈密顿图、偶图、平面图拼了！
