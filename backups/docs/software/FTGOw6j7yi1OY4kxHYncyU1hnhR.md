---
title: "图形与动画Ⅰ&Ⅱ| 2025"
id: FTGOw6j7yi1OY4kxHYncyU1hnhR
college: software
collegeName: 软件学院
wikiUrl: "https://my.feishu.cn/wiki/FTGOw6j7yi1OY4kxHYncyU1hnhR"
objToken: JqhZd5SDcoXMUdxaoEwcYHlDnHd
objType: docx
source: catalog
---

# 图形与动画Ⅰ&amp;Ⅱ| 2025

> ❗ 本文档不对内容可靠性做任何保证，有问题请咨询合作者飞书资料来源：图形与动画2课程群请有编辑权限的同学不要恶意修改内容制作者：

# 图形学1

> 🎹 对于图形学1历年来都是当年的实验代码+何老师会给题库，我写了当年的题库，如下：
> https://blog.csdn.net/qq_73628499/category_12511034.html?spm=1001.2014.3001.5482

# 图形学2

# 前言

**2025更新**：

1. 2025年的期末范围是1-12章，第10章不考，相比往年考纲增加了12章。
2. 本次更新添加了2025年PPT新加入的内容（第4章纹理映射、第12章SPH）。但SPH部分的PPT非常简略，所以我用AI写了部分内容，辅助理解，请仔细甄别。
3. 本次更新对于一些公式添加了评论，用于辅助理解和记忆。

# 课程安排

![](https://feishu.cn/file/QFBvb0W8Molc3KxwgsyctO6Sn7d)

# 课程主要内容

![](https://feishu.cn/file/MYGmbjciHoc9CPx9e8JcQ409nFb)

![](https://feishu.cn/file/DdfZbHDReoij9Rxtx9ac91Q6nEf)

![](https://feishu.cn/file/BVRObe587ofR8Zxdb9kc4Er0nQe)

![](https://feishu.cn/file/GLa1bqIwZoGvDMxvleZcZJfcn7H)

# 1-计算机动画

## 动画基本原理和基本概念

计算机动画是**图形学**和**艺术**相结合的产物

• **动画**：运动（活动）的画面（图像）

动画是通过连续播放一系列画面，给人的视觉造成连续变化的效果

• **二维动画**：通过设计和绘制**二维图形或图像**而生成的动画

• **三维动画**：通过构造并直接控制**三维模型**运动而生成的动画

• **视觉暂留原理**：人的眼睛看到一幅画或一个物体后，大约在0.05\~0.1秒内不会消失利用视觉暂留原理，在一幅画还没有消失前播放下一幅画，就会给人造成一种**流畅的视觉变化效果**

• **帧**：动画中每幅画

![](https://feishu.cn/file/GoDUbeJBqoAriXx3T9gcYSS3nyf)

![](https://feishu.cn/file/AND7bqgucoyuCIxzWesc0ldPnhb)

# 2.三维对象的表示

> 🏕️ ## 表示方法
> 1.**边界表示法**
> – 使用一组**平面**或者**曲面**来描述三维对象的表面
> 2.**实体构造法**
> –由简单的物体来构成复杂的物体
> 3.**空间分区表示**
> – 描述**内部**性质，将包含一个对象的空间区域划分成一组较小的、非重叠的连续实体
> 4.**基于物理的建模方法**
> 对象**形状**和**表面特征**随着对象运动或受到邻近物体影响而改变

## 一、边界表示法

### 1.多面体

• 多面体表示 – 使用一组包围对象表面的**多边形 ，**三维图形建模中运用**边界表示**是最普遍的形式

**边界表示方法：**

• 为覆盖对象表面的每一多边形给出一组顶点

• 顶点坐标和边的信息以及多边形表面法向量等其他信息存入一张表中

![](https://feishu.cn/file/XX57btPlJoY4jvxhwyhcysPhnpb)

### 2.曲面

#### 2.1二次曲面(quadric surface)

– 表面使用**二次方程**进行描述 ，常见的二次曲面如下：

##### 球面

![](https://feishu.cn/file/YkEMb3Tw8oH2GtxeJ27cnT2BnJb)

##### 椭球面

![](https://feishu.cn/file/MvfTbOcG8oBaMexjNBKckdmLnDc)

##### 环面

![](https://feishu.cn/file/X0EKbPkOjo22rMxMYyRcN8Y4n2f)

##### 抛物面

（）

##### 双曲面

（）

#### 2.2超二次曲面

 – 是二次曲面的一般化表示 ，通过将额外参数插入二次方程而形成，便于调整对象的形状，常见的超二次曲面如下：

##### 超椭圆

![](https://feishu.cn/file/YhTFbuh8Do3fijxqDGpcoM7Pnpd)

##### 超椭球面

![](https://feishu.cn/file/OMAPbLbEEoCzMXxdEsXcimj7nTc)

### 3.样条

• **样条** – 通过一组指定点集而生成平滑曲线的柔性带

• **样条曲线**（spline curve）由多项式曲线段连接而成的曲线，在每段的边界处满足特定的连续性条件

• **样条曲面**（spline surface）通过两组样条曲线生成

• 应用：

设计曲线和曲面形状、对象的动画路径；

典型计算机辅助设计：汽车车身设计、飞机和航天机表面的设计、船体设计

#### 3.1插值和逼近样条

![](https://feishu.cn/file/GAqCbbnb7oCKTlxEvCHcVxG9nOe)

#### 3.2凸壳

![](https://feishu.cn/file/MXlDbOZpBoriJfxlTR7c4S35nOg)

#### 3.3参数连续性条件

![](https://feishu.cn/file/Cp38brcbiocJV8x35KQc2oXPnhc)

![](https://feishu.cn/file/AsF0b3yi8o6YK9xFjasc1UxWnhf)

#### 3.5三次样条插值方法

• **计算效率**：需要较少的计算和存储空间，并且较为稳定

• **灵活性** ：可模拟任意曲线形状

• **作用** ：多用于建立**对象运动路径**或**提供实体表示和绘画**，也可用于设计物体形状

![](https://feishu.cn/file/DXCrb49yyoga9NxvZyDcGuYTnNf)

**•方法 ：**

• 自然三次样条

• Hermite插值

• Cardinal样条

• Kochanek-Bartels样条

##### 自然三次样条

> ✍️ • 要求：***C*2连续性-**相邻曲线段在公共边界处有相同的一阶和二阶导数
> • *n*+1个控制点，*n*条曲线段和4*n*个多项式系数
> • **内部控制点**：*n*-1个，每个控制点有4个边界条件：
> -控制点两侧的曲线段在该点处有相同的一阶和二阶导数
> -两条曲线段通过控制点
> • 通过**第一个控制点**和**最后一个控制点**的曲线方程；第一和最后一个控制点处设置二阶导数为0或者增加两个“隐含”控制点，分别位于控制点序列的两端自然三次样条
> • 缺点：
> -如果控制点中的任意一个发生了变化，整条曲线都受到影响
> -不允许“**局部控制**”，因此不给出完整的新控制点集，则不可能构造曲线的一部分

##### Hermite插值

![](https://feishu.cn/file/TgQgbhXJ4oUzONxucYncwXKanie)

![](https://feishu.cn/file/Hv9qbEAJjoODxfxxWqNc4T7gn7g)

![](https://feishu.cn/file/RMLZbI0n0oaogmxNAzmcRg5angg)

##### Cardinal样条

##### Kochanek-Bartels样条

![](https://feishu.cn/file/VuZLbxTbnoKZ9NxbLYJc0efPnqg)

### 4.逼近样条曲线：Bézier曲线

一阶贝塞尔曲线：

![](https://feishu.cn/file/Tov0bC6qfo6V1gx9UTzcznbynLe)

![](https://feishu.cn/file/FkhTbwSNiojdc3xoPztcspEBnrf)

###### `二阶贝塞尔曲线：`

![](https://feishu.cn/file/ZrAEbgJ9YousraxdUKjcWhacnzf)

![](https://feishu.cn/file/FiPIbFqfYoKsvdxIA6ocAUaonVd)

在平面内任选 3 个不共线的点，依次用线段连接。在第一条线段上任选一个点D。计算该点到线段起点的距离AD，与该线段总长AB 的比例。

![](https://feishu.cn/file/CdHvbtnl7owoeSxBVf3cNKu2nAe)

**根据上一步得到的比例，从第二条线段上找出对应的点 E，使得AD:AB=BE:BC;这时候DE又是一条直线了, 就可以按照一阶的贝塞尔方程来进行线性插值了,其中t=AD:AB；**

![](https://feishu.cn/file/PUecbx3cSoHgwCxIHybc6MERnqe)

![](https://feishu.cn/file/ASeyb4GBDo0MnKxkRT7cVEXRnpg)

本质上后面的多次迭代都是不断带入公式。

性质：

![](https://feishu.cn/file/Zlg1bqJVToGS8pxdmcbcBuD9n3e)

![](https://feishu.cn/file/Ipo1baoi8o6fATxN2pkcK1N6nrg)

![](https://feishu.cn/file/PyJqblHoZongSOxocNWcypWqn1v)

动态演示：https://www.jasondavies.com/animated-bezier/

### 5.Bézier曲面

• Bézier曲面是Bézier曲线在二维参数空间中的扩展

• 两组正交的Bézier 曲线设计一个曲面：

![](https://feishu.cn/file/Fh2DbB1RsoylRUx2Jkec0NA9n0c)

其中$p_{j,k}$指定了 𝑚 + 1 × 𝑛 + 1 个控制点的位置

![](https://feishu.cn/file/FJxVbC1X0o901xxwaJ7c0aSgnGb)

例题：

![](https://feishu.cn/file/WJMsbmYRLozamaxiWvUcHwg2n5e)

## 二、实体构造法

### -扫描表示法

> 🐵 • **扫描表示法** – 通过平移、旋转及其他对称变换来构造三维对象
> • 方法：指定一个二维形状，在空间区域内移动该形状
> • 路径：
> -描述路径的曲线函数
> -沿路径移动的距离
> • 形状：
> -沿扫描线改变剖面的形状和大小

![](https://feishu.cn/file/FGuub01d3oDFEOxTvJ1ckRYenDf)

### -结构实体几何法

**结构实体几何法** – 使用**集合操作**（并、交或差操作）来组合多个三维对象

![](https://feishu.cn/file/UYIWb0fwuoQrqSxWBtPc69yGnPX)

## 三、空间分区表示

- 定义：描述**内部**性质，将包含一个对象的空间区域划分成一组较小的、非重叠的连续实体
- 常用于三维医学成像

### 八叉树

**八叉树**（ octree ）分层树形结构，用于显示对象内部结构

每次使用与笛卡尔坐标平面对齐的三个相互垂直的平面对场景进行分割；构造出树形结构后，要求每一个结点对应于一个三维空间区域。

**优点：**

- 提供了存储有关物体内部信息的方便表示
- 利用了空间相关性，减少了三维物体的存储需求

> ✏️ **八叉树原理：**
> 1.将三维空间区域分成八等份，并且在树上的每个节点处存储8个数据元素 （体元）
> 2.每个体元若为一个**均质**子区域，则存储该子区域的特征值，如颜色、材质、密度等
> 3.否则，需进一步分解为8个子立方体
> 4.分解直至所有小立方体单元均质，或已分解到规定的分解精度为止

![](https://feishu.cn/file/EXwZbKy5LoeDTPx7i9OcTJdunse)

### 四叉树

八叉树是四叉树（ quadtree ）的扩展

> 🚅 **四叉树原理：**
> • 二维区域四等分，四叉树上每个节点有四个数据元素
> • 如果一个象限为均质，此节点内的数据元素存储该象限属性
> • 若为非均质象限，则对该象限继续划分，直到子区域为均质

![](https://feishu.cn/file/HMolbt3lfoerB1xR0K0cHhzunLb)

![](https://feishu.cn/file/TYo8b8zpxobSpYxvGZ2caAqCnLd)

![](https://feishu.cn/file/Bx8YbUEamomzUVxTZTOcHiR1nrW)

### BSP树

• BSP树 二叉空间分割树（Binary space partitioning），每次将空间

分成两部分

• 自适应空间细分，每次将一个场景根据适合于对象空间分布的平

面分成两部分

• 优点：

减少场景树的表示深度

减少了搜索树的时间

## 四、基于物理的方法

![](https://feishu.cn/file/Cp1XbuX8boz1V4xh7R5cV85Bnjh)

# 3.关键帧动画

**关键帧动画技术** 研究如何制作填充与关键帧之间的画面，使得整个动画更加合理流畅

实现方法：**插值技术**

 插值对象：

- 空间数据
- 对象的颜色、透明度
- 相机的焦距等

> ⛱️ • 通常需要通过确定中间帧的帧数来控制过渡的时间以及表现角色的运动快慢和精神面貌等
> • 如果中间帧的帧数较少，则通常具有较快的运动速度
> • 如果中间帧的帧数较多，则通常具有较慢的运动速度

### 一、线性插值

#### （一）位置线性插值

• 设物体在第1个**关键帧**中的位置为***P*0**

• 在第2个**关键帧**中的位置为***P***1

• 则物体在**中间帧**中的**位置**为：

![](https://feishu.cn/file/AmrDbbFVfoZsWuxjoOmchnh9n1g)

![](https://feishu.cn/file/R5EXb9GxloPuQjxLngFcDLlOn4g)

位置坐标的线性插值还可以分别作用到图形的各个顶点上

![](https://feishu.cn/file/RxTjbRAbVo9mCYxJaZxcWnjFn9c)

#### （二）颜色线性插值

• 设物体初始颜色值为(*R***0,** *G***0,** *B***0** )

• 最终的颜色值为(*R***1,** *G***1,** *B***1** )

• 则中间结果**线性插值**的**颜色**为：

![](https://feishu.cn/file/ACOJbTECaoGoPsxfzZjcbDkhnlc)

基于颜色线性插值的关键帧插值算法常常用于实现各种影视在**镜头切换**时的**淡入淡出效果**

![](https://feishu.cn/file/Qvfmby1L4oyRQwxiR4nce8fxnBr)

### 非线性插值

#### 用**二次Bézier曲线**进行关键帧插值

![](https://feishu.cn/file/M6J0bYNEAoQnsHxtrEucu4MHnib)

点𝑃0、𝑃1和𝑃2共同构成了一条二次**Bézier曲线**的控制顶点

对象在中间帧的位置计算公式为：

![](https://feishu.cn/file/GaRdbkmnmoqGTdxdIsRcEIMlnOb)

计算上式中一阶导数,可以得到对象的运动方向：

![](https://feishu.cn/file/JlbzbDKxeoBQP3xh9bAcQhWAnmc)

如果在两个关键帧中需要插入𝑛个中间帧，则令

![](https://feishu.cn/file/Ca25bKtoBotK7rxlwgBcjEKhnJd)

#### 利用Hermite**曲线**进行关键帧插值

![](https://feishu.cn/file/ScwHb5fS2ouLP4xhoHzcjTEBngf)

适用条件：如果给定对象在起始位置和目标位置处的坐标𝑃0𝑃1和速度方向𝑉0𝑉1，而且要求必须满足一定的速度大小。

### 关键帧插值出现问题

问题？：如何实现易入易出？

> 🚅 求得对象移动的**路径长度*s***与**路径方程参数*u***的关系：
> 𝑠 =*S*(*u*)
> 进而推导出**特定弧长*s***所对应的***u***值：
> 𝑢 =*U*(*s*)
> 设定对象移动的**路径长度*s***与时间***t***关系：
> 𝑠 =*F*(*t*)

#### 计算弧长

方法：

1.**解析求解**方案-任意空间点之间弧长通过积分求解 （但是大多数曲线不适用）

![](https://feishu.cn/file/Tu6rb7NAcozonlxDMADcB7Jun5e)

2.**数值求解**近似求解

-对曲线进行超采样进而构造一个**表格**记录弧长与参数的关系--**前向差分**

**前向差分法**

> ⛱️ • **优点**：
> • 易于实现、直观且具有较高的计算速度
> • **缺点**：
> • 弧长以及参数值的插值计算将在一定程度上引入误差
> • **解决方法**：
> • 对曲线实施**超采样**，从而减少误差的产生
> • 修改插值方案，采用**高阶插值**计算降低误差，但增加了计算复杂度

1. 对参数*u*和弧长*s*进行采样：如u取0, 0.05, 0.10, 0.15…，得到不同采样点

2.通过计算邻接顶点间的**线性距离**，逼近弧长

![](https://feishu.cn/file/Sl2XbITqtoWGnZxHuezcW87YnBe)

3.创建一个**路径长度***s*与**路径方程参数u的关系表**

4.创建好**路径长度***s*与**路径方程参数*u***的关系后，可以解决如下问题：

（1）已知*u*求得所对应的*s*

𝑠 =***S***(*u*)

![](https://feishu.cn/file/MkwobAUfNoV08xxm6Wccf5Cxn5c)

（2）已知*s*求得所对应的*u*

𝑢 = 𝑼(*s*)

![](https://feishu.cn/file/DRiKbVDW7oAEdrxsgAQcMZyQndf)

### 速度控制

![](https://feishu.cn/file/BwXVbFlA8oZZmOxxKFacz6qEnLe)

#### 易入易出

对象从静止位置从加速运动达到最大速度，最终减速运动至静止处

> 🌟 实现**易入/易出**移动控制特性的方法：
> 1. 正弦插值
> 2. 正弦片段+直线
> 3. 一元三次多项式
> 4. 均匀加速度

##### 正弦插值

![](https://feishu.cn/file/G5lHbWhesoeuBVxYrDocq2aynAd)

![](https://feishu.cn/file/WjD4bmghKow5R2xDRadcawdXnyc)

##### 正弦片段+直线

中间加一段直线进去，分段函数的思想

![](https://feishu.cn/file/WSxAb7Lm5o7hinxkAl9ca9uxnCd)

![](https://feishu.cn/file/RAsabgrSIoYmLSxvZqUciflPn0A)

最终公式：

![](https://feishu.cn/file/CMksbGhNtoiDhLxfanocQ7Fzn9b)

##### 一元三次多项式

![](https://feishu.cn/file/OYFvbOVpFoiJAKxfik5cgHnbnCd)

##### 均匀加速度

高中知识（）

![](https://feishu.cn/file/HPXMbO1jnolqMSxFapfcmhT5nuc)

均匀加速度建立易入/易出模型：

- 假设加速度开始和结束阶段非零
- 中间阶段加速度为零

![](https://feishu.cn/file/CoODbhMsMotk0MxKFKyctIFTnCf)

![](https://feishu.cn/file/FeHwbc4S8ojeCqxOMYFcMhK0nkf)

![](https://feishu.cn/file/WvDOb06d9ov8xDxoT1scKw1tn0b)

![](https://feishu.cn/file/AORubeeSroIxOFxPTX5cUwren7b)

![](https://feishu.cn/file/TL5wb2XrNomklDxebc5ciZnSnIc)

• 均匀加速度与基于正弦函数对比：

• 基于正弦函数方案实现起来较为直观

• 但与加速度-时间函数以及速度-时间函数比，该方案缺乏灵活性

• 加速度-时间函数以及速度-时间函数可使用户对最终的移动效果具有较好的控制力

### 二、变形

**变体**（**变形**, morphing）是已知**源对象**和**目标对象**的前提条件下构造一系列中间对象，从而使得从源对象通过这些中间对象**光滑地变化**到目标对象

• **图像变体**：如果源对象和目标对象是两幅二维的图像

• **图形变体**：如果源对象和目标对象是由图形组成

**主要思想**：

- 确定对象上每个点相对于**局部坐标系统**的坐标
- 对**局部坐标系统**实施**变形**操作
- 将对象上每个点重新**映射**到**新的局部坐标系统**

**交溶技术(cross-dissolve)：**

- 交溶技术，或称为淡入淡出技术。即在一幅图象淡出(fade out)的同时淡入(fade in)另一幅图象。
- 当两幅图象的几何（拓扑结构）未对齐时，该方法的效果较差
- 从图像处理的角度来看，交溶技术实际上是图像之间的线性插值

#### 基于网格的图像变体

![](https://feishu.cn/file/C6K5bQc2aoWH74xVLnfcZQbonVe)

1.为图像A和B建立在拓扑上的一一对应的**四边形网格**通过交互方式，分别为图像A和B选取**特征点**，使得图像A的特征点和图像B的特征点**一一对应**

![](https://feishu.cn/file/AhnWbOaK0oPXOSxqMfIcWzNEnWb)

![](https://feishu.cn/file/Q9VdbbrWeohyZRx6Yvfc4Blfngh)

2.连接图像A的特征点形成四边形网格，连接图像B的特征点形成四边形网格，那么图像A的**四边形网格**和图像B的**四边形网格**存在**一一对应**关系，非特征点的拓扑对应关系在每个四边形网格内进行处理

![](https://feishu.cn/file/Mwc3bvCSUoEwIZxJOCxcYYtMnic)

3.找到与之几何对应的点*Ai*和*Bii*找到后进行线性插值就可得到*Mi*的颜色值：

![](https://feishu.cn/file/ME5abzmthouulOx3TsCcEO7cnme)

4.每个**四边形网格**为一个独立的**局部坐标系**

![](https://feishu.cn/file/Eq6qbUKE1oXIw5xaWIQchd3WnRg)

其中中间帧图像的**四边形内部及边界上的点Mi**定义为：

![](https://feishu.cn/file/NUavb8VwmohQm2xPcfwch1kEnjb)

5.中间帧图像的四边形网格的顶点位置、颜色计算公式为：

![](https://feishu.cn/file/OOytbC88joYB1LxYhWycF40tnhh)

![](https://feishu.cn/file/KperbtPjOobIUmxhapmciYrxnyd)

推导出满足条件的参数值（u,v），推导过程如下：

![](https://feishu.cn/file/WOjObZS8nowBG3xsY5bcKpwwnhh)

![](https://feishu.cn/file/YiI4bBFv1omj4XxzO8gcRxoUndh)

![](https://feishu.cn/file/XtnubBwcAo0qBpxRNSiccmMjnab)

![](https://feishu.cn/file/MptBbsKuDobisUxvjHwcfx6SnTb)

![](https://feishu.cn/file/BDnjb1Emko3h2axR9cUcXmXDnEh)

#### 自由变形

FFD**基本思想**：

自由变形方法在变形过程中并不是直接操作几何模型，而是把几何模型嵌入到**变形空间**，然后通过**操作变形空间**来使得嵌入其中的几何模型发生变形

![](https://feishu.cn/file/W7hKbyqxKoM2YGxbzdScbnhtnxg)

**二维自由变形算法**

![](https://feishu.cn/file/ZzWib5JmHoGm8txYIbvc0GSqnxd)

• 参数 (𝒖, 𝒗) 的意义:

• (𝑢, 𝑣) 是目标点𝑃 在贝塞尔曲面参数空间中的“地址”

• 无论控制网格如何变形， (𝑢, 𝑣) 始终表示该点相对于变形后网格的局部位置。

• 未变形时， 𝑃(𝑢, 𝑣) = 𝑃(𝑥, 𝑦)，即贝塞尔曲面直接输出原始位置

• 变形后，移动控制点$𝑃_{𝑖𝑗}$，但保持 (𝑢, 𝑣) 不变，则 𝑃(𝑢, 𝑣)将根据新的控制点重新计算位置，实现形变

![](https://feishu.cn/file/NAwmb8xQwow0ghxzisNcD2vznKg)

![](https://feishu.cn/file/POWnb4ov5o2SvGxN1oUc316LnNh)

设网格内部任意一点Q，其网格参数坐标为(u, v)

![](https://feishu.cn/file/GkjMbtbuHo4oILxYgAIcbXGonib)

(u, v)的计算公式（结论）：

![](https://feishu.cn/file/I5jDbBt62oG7qAxP0e7cuy09nHf)

推导过程：

![](https://feishu.cn/file/Rwljb1B1yoQrpLxMjU4cIFQWnCd)

另一个方向基本同理：

![](https://feishu.cn/file/R1HcbS2HnoKhYsxbIMHceqW6nHF)

**三维自由变形**

三维自由变形可看作是二维自由变形的扩展

• 主要思想：

① 将整个物体或物体所需要发生变形的部分嵌入到一个平行六面体中

② 给平行六面体内部及其边界上的每个点分配一个固定的网格参数坐标

③ 通过移动控制顶点，引起物体的变形

![](https://feishu.cn/file/Vf48bxS4QokMOYxtnF5cqJc0nxh)

![](https://feishu.cn/file/O1J1bkDPzobJp4xd8IBcY1vhn5g)

![](https://feishu.cn/file/H6y0bVvhLootAHxZUIOczuyfnif)

![](https://feishu.cn/file/J2d4bzUKIoHjwAxgjj2c30GhnLg)

# 4.光照模型和纹理映射

## 1.光源

**光源**(light source) – 任意发出辐射能量的对象

• 光源可以是**发光体**和**反射体**的混合

• 光源属性： 位置、发射光颜色、发射方向、光源形状

### 1.1光源模型

#### 点光源

指一个无限小的点，所有光向四周**平均**地散射光

• 适用范围：

比**对象小**得多的光源

离**场景不是太近**的大光源

![](https://feishu.cn/file/PugxbKDbooUu39xFizgc2QTHngg)

#### 无穷远光源

• **光源**在**无限远**放射

• 在任何位置，放射方向都是一致的，可以模拟类似太阳的光线

![](https://feishu.cn/file/U2mobvhmSoA5sqxCI7Jc4jW1nEh)

### 1.2辐射强度衰减

**光强度**随着光源距离***dl***衰减

-离光源距离为*dl*处**光辐射强度**按照𝟏/𝒅衰减

问题：

• **接近**光源时，1/𝑑𝑙 2会产生**过大**的强度变化

• 当*dl*很大时，变化又太小

![](https://feishu.cn/file/T30obMpfho0eC4xRWGvc1tVfnab)

### 1.3 方向光源和投射效果

**方向光源** – 对象位于光源的方向，范围𝜃𝑙内才能得到光照。

![](https://feishu.cn/file/QQQgbYHYYonf8jxoZQEclHtjnwf)

![](https://feishu.cn/file/Zfa9bjeNzoFYoAxvcYtcBnxunQc)

### 1.4 角强度衰减

![](https://feishu.cn/file/A2BQbY703oOzXexxXTOcUOaKnId)

## 2.基本光照模型（反射）

表面光照效果是由**光源光**和**其他表面 。**

> 🦄 **反射：**
> **漫反射**：表面将光向各个方向发散出去（粗糙表面）
> **镜面反射**：反射光汇集中在一部分区域（光滑表面）

### 2.1漫反射

![](https://feishu.cn/file/IcH9bVQv8oAah9xy5LTcBCm8nlh)

> 🚅 漫反射系数
> • 假设每一表面都按照**理想漫反射体**对待，则可确定将要按漫反射发散的入射光部分的每一个表面设定一个参数***kd***，该参数称为**漫反射系数**
> • 物体在该点处光强度为（其中，*I*为入射光强度）： *kd* × *I*
> • 反射系数***kd***值为0.0到1.0之间

![](https://feishu.cn/file/N5msbPfbyodxR8xpwZzcP055njd)

![](https://feishu.cn/file/SqEgbnGAPoeJtTxp8bjcZF59nHd)

（其中I表示光强总量，L为反射向量，N为法向量）

![](https://feishu.cn/file/HhQMbcn68oIue3xVQPSchDYGn0d)

### 2.2Phong光照模型

对于**单点光源**，光照表面上某点处的**漫反射**和**镜面反射**为：

![](https://feishu.cn/file/LbOlbvIDBoIjiWxOxXqc5gZVnHf)

对于**多光源**，光照表面上某点处的**漫反射**和**镜面反射**为：

![](https://feishu.cn/file/JEVYbyY3So74PZxXfkJcivEcn6b)

> 🥛 系数说明：
> *ks* – **镜面反射系数**，镜面表面材质属性，以及其他因素（极性、入射光线颜色）决定。
> *ns* – **镜面反射参数**，由镜面表面材质决定。光滑表面*ns*值较大，粗糙表面*ns*值较小。
> 使用向量***L***与***V***间的半角向量***H***来计算镜面反射范围

![](https://feishu.cn/file/LxJWbhfGYoGfypxs27AcPmhOnUb)

### 2.3透射模型

**透明对象(** 可透过该表面看到其入射光后面的东西，如窗玻璃**)**表面同时产生**反射光**和**折射光**

![](https://feishu.cn/file/Z82MbqYxdoxU9LxnU7YcoA5Xnkc)

> 🎁 基本的透明模型:
> • 假设：
> - 不考虑折射导致的路径平移
> - 各对象间的折射率不变
> - 折射角=入射角
> 对象表面的**折射光强**： *I* = *kt Itrans*
> *(Itrans*是到达该点背后的光强 ,*kt*是该点的透射系数)
>  对象表面的**总光强**： *I* = (1 - *kt* ) \**I*refl +*kt\* Itrans*
> *(Irefl* 该点反射的光强 ,*kt* 该点的透射系数 )

## 3.全局光照

> 🌅 **局部光照**：
> 计算对象表面和射向它的光线之间的交点处光照强度，只考虑特定对象（光源）和直接射向它的光线。
> **全局光照**：
> 比起局部光照，它还要计算从其他对象反射出来的光线，产生更真实的光照效果，但需要付出大量额外计算的代价。

### 3.1全局光照算法

**① 光线跟踪法**：从视点出发做出经过图像平面上每个像素的光线并射回到场景中，以此为基础来计算表面的明暗效果

**② 辐射度算法**：更加准确的模型。考虑场景中光源与对象表面间辐射能量的传递来计算光强度

#### 3.1.1光线跟踪算法（基本）

> 📌 基本光线跟踪算法步骤：
> 1.为光线跟踪算法建立一个投影参考点在z轴、投影平面为xy平面的坐标系统。
> 2.从投影参考点出发，穿过每个像素中心进入场景。
> 3.计算与该光线相交的所有表面，找到最近的交点（可见面）。
> 4.计算该光线在此交点上反射和折射光强度。
> 5.构造二叉光线跟综树。
> （光线追踪树构造结束条件？
> \- 该光线不和任意表面相交
> \- 该光线与一个光源相交且该光源不是一个反射面）

**光源跟踪**(ray tracing) – 跟踪**光线**在场景中的**反射**和**折射**，并计算他们对光强的作用

优点：

- 生成高度真实感图形

缺点：

- 计算量大的惊人（计算开销太大！ 反射光呈指数级增长！）

#### 3.1.2光线与对象表面求交计算

![](https://feishu.cn/file/CExkbRaLVoCpkSxjLS5c7znbnif)

![](https://feishu.cn/file/Yqnsbkp7eoYGd0xTWkIcdsNNntg)

![](https://feishu.cn/file/I8QobechMoLaxlx9H51c5W2InRf)

> 🐵 例题说明：
> 光线由初始位置P0(0.1.1)和单位向量u(0.0,-1)描述。球心坐标为Pc（1,1.1）,球面半径r为3，判断光线是否与球面相交?若相交,求出交点坐标。

解答：

![](https://feishu.cn/file/KGppbHbptoaBcVx4LwucBP8Zn0e)

 同理：

![](https://feishu.cn/file/JfbFbWa3io9wNkxzHsCcZjpknKb)

![](https://feishu.cn/file/Uv2ibvup3oOg9Xx6RhicMURCn5g)

例题：已知平面法线$x_n$ = (1,1,1)， 平面上一点坐标为(2,4,2)；射线原点为(1,2,2)， 射线方向向量为(1,-1,1)：

(1) 判断该射线是否与该平面相交？      (2) 若相交，求出交点坐标。

答案：

![](https://feishu.cn/file/B7Zybf7mLoNlt9x7mVzcjNkEnfh)

（下面这个好像不咋考，但是也可能）

**减少对象求交计算量**

**方法一**：将相邻对象用一个包围盒（包围球）包起来。

**方法二**：空间分割法

1. 将整个场景包含在一个**立方体**中
2. 将**立方体**逐次分割直至每个**子立方体**所包含的**对象表面**或表面数目小于等于一个预定的最大值。

## 4.纹理映射

### 4.1**纹理映射**

- 定义：纹理模式映射到对象表面上
- 种类：

  - 2D映射（2D Mapping）
  - 3D映射（3D Mapping）
- 方法：

  - 建立像空间和纹理空间映射关系
  - 纹理坐标0到1.0

**2D映射**

![](https://feishu.cn/file/SnL7bHUOjoYHs7xjOVgcImnrncc)

![](https://feishu.cn/file/X0zvbFQLqokbJZxJ5NFc1ADGntb)

**3D映射**

![](https://feishu.cn/file/ALqbb7L4KoSDrBxMbsHcVBPhnEc)

### 4.2柏林噪声(Perlin noise)

Perlin噪声的构造思路非常简单：既然基本随机噪音因为离散性而没有意义，那就人为让噪音连续起来

- 最简单的连续化处理就是插值。

**一维value噪声**

![](https://feishu.cn/file/VIV3bNXHWo9IfDxZXE6cUcWUnh7)

采用线性插值使得数据比起之前已经平滑连续了不少,但是在整数坐标处仍然不够平滑连续

- 整数坐标处不可导，自然也不连续

![](https://feishu.cn/file/HD4EbvNgio6Q16xNGZAcoNxen9c)

![](https://feishu.cn/file/FiIxbHxB8o3Sd8xuLmzci1E5n3f)

**二维Perlin噪声**

Perlin噪声属于梯度噪声，二维Perlin噪声的原理是将坐标系划分成一块一块的晶格，之后在晶格的顶点处生成一个随机的梯度，通过与晶格顶点到晶格内点的向量进行点乘，加权计算后得到噪声。

![](https://feishu.cn/file/GukJbpoGMorOVAxxrUOcrqdNnmg)

![](https://feishu.cn/file/M0SwbzyHboQOfwx0a2sctwNMnLb)

然后进行插值：

![](https://feishu.cn/file/KRM0bMLYgoGy4vxt83HciTXjn9g)

问题：直接使用线性插值（如𝑢 = 𝑎 𝑣 = 𝑏）会导致噪声在网格边界处出现二阶导数不连续（视觉上表现为明显的“网格感”）

解决方案： 通过非线性函数（fade函数）将原始偏移量转换为平滑权重，消除不连续性

![](https://feishu.cn/file/IcVpb27d8oRJ7wxTNfncV8B0nvf)

完整计算过程和例题：

![](https://feishu.cn/file/BEwZblWm7odFB9xTTHJc84JSn5c)

### 4.3**凹凸映射**

- **凹凸映射（bump mapping）**：通过修改物体表面法向量来影响表面阴影的计算， 不需要改变几何形状
- **目标**：在不修改几何体顶点坐标的情况下，通过改变表面法线的方向，模拟微观细节（如凹凸、划痕、褶皱等）

![](https://feishu.cn/file/Zy1UbQ1yQoY4BCx0hVvcDSQPnzf)

![](https://feishu.cn/file/Xtq6bTBoLo8WuPxN2a4cnXuDnid)

![](https://feishu.cn/file/XmZzbtvFloWAe3xr8xzcZzQznHg)

# 5.关节动画

**关节** – 如果两个**刚体**互相连接且能够发生相对运动，则这两个刚体的关联部分称为关节。

![](https://feishu.cn/file/PDbSbba1FoGOJ0xMTcvcsMNQn2c)

• **状态空间** – 关节链结构所有可能形态的向量空间

• **状态向量** – 状态空间中的向量

• **关节链结构的自由度** – 状态空间的维度，完全确定关节链结构状态所需的独立变量个数

• 关节链的各种不同状态可以通过这些独立变量的不同取值来表示

## 5.1正向运动学

- **定义**：研究如何从给定的状态向量计算各个链杆的位置（包括各个关节的位置），尤其是末端影响器的位置
- 动画师通过直接指定关节处的关节运动参数来控制物体的运动

![](https://feishu.cn/file/GKTcbDNQzow2mIxkLtvce4fGnpg)

**单链杆关节链：** 基节点位置固定而且链杆的长度固定，单链杆关节链的链杆只能绕着基节点旋转。

![](https://feishu.cn/file/QjQlbrRH7oeu1yxBtCWcnfu6n3b)

单链杆的状态向量为：𝜃1

𝜃1的所有可能取值范围构成了单链杆关节链的状态空间

单链杆关节链**末端影响器位置**坐标：

![](https://feishu.cn/file/Qqhqbvf06owCHpxcIRIc1ozenAe)

![](https://feishu.cn/file/QBSRbVR7BolOnfx8hbCc2wkSnJc)

![](https://feishu.cn/file/SRzYbO0eYoRlZ5xKblfcbG4tnsh)

• 采用**齐次坐标**，单链杆关节链末端影响器位置坐标为

![](https://feishu.cn/file/Pi0yb3MY5ozLUixs8dac03RqnEd)

• 采用齐次坐标，双链杆关节链末端影响器位置坐标为：

![](https://feishu.cn/file/SgeLboEvdoyAJxxgF5ycaB6nn2f)

• 采用齐次坐标，三链杆关节链末端影响器位置坐标为：

![](https://feishu.cn/file/Ycn8bk8nqoDtIXxFaZ1co1bpnZ6)

## 5.2逆向动力学

- **定义**：**逆向动力学**是一种**目标**驱动技术，即研究如何从**末端位置**计算**状态向量**的位置。
- **意义**：动画设计者只需要控制末端位置，而不需要控制整个关节链结构，系统求解满足要求的关节，从而简化动画设计。

![](https://feishu.cn/file/JLzxbiScRo4dinxhkDPcYybnnBb)

> 🎁 **插值:**
> 1.线性插值
> 2.非线性插值
> 3.多项式插值
> 4.样条插值

**方法：**

**（1）解析法：**设法推导出具体的求解公式，并分析解的合理性，从而选取合理的解 ，只适用于求解简单系统

**（2）优化方法：**如果关节链的逆向求解过于复杂，则直接采用 一些数值计算方法进行求解，如**CCD方案，Jacobian方案。**

### 5.2.1解析法

![](https://feishu.cn/file/WWpgbClpToLD0rxGq1achJbPnHQ)

**解决方法**：

1.判断位置(*X*, *Y*)是否位于该装置的可达空间？

![](https://feishu.cn/file/EgK4bQznooI2LtxFohKchbdJnPi)

![](https://feishu.cn/file/JhxCblKrOoJFrBx0Sa7cRql3nqb)

2.通过计算基本位置至目标位置之间的距离，利用**余弦定理**计算内角，可求解关节角𝜃1和𝜃2

![](https://feishu.cn/file/VuFAbVupHoN9JsxbJAXctvTOnXf)

![](https://feishu.cn/file/KoZ9bF0BloaFbZxhlhjczY8lnxb)

![](https://feishu.cn/file/NKE5bkvufoNdapxHXzTcJM9PnHc)

![](https://feishu.cn/file/QHm8bwxtdoqMG3x2nGqc8Kc7n6c)

### **5.2.2优化方法**

#### 1.CCD

 原理：

1.循环坐标下降

2.通过逐步调整关节角度，实现最小化末端影响器与目标位置之间的距离

 优点： 方便快速

![](https://feishu.cn/file/K9gBbTT9iorZZ2xQcXvc56G7nwf)

![](https://feishu.cn/file/NvUpb1DdpoH6zhxHDifcJwPQnqe)

![](https://feishu.cn/file/ZPmaboY7goFfTRxzmARcudPingb)

![](https://feishu.cn/file/UB5xbiCj0oXD0QxcAMucmkKVn2g)

#### 2.Jacobian方法（牛顿法）

![](https://feishu.cn/file/JxJdbsjUsoMNuEx2TbicSmkLn8g)

![](https://feishu.cn/file/IcDobrvzTo6qUxxPWy6cCQzanhe)

**求解：**

1.三链杆关节链末端影响器位置坐标表达方式求解：

![](https://feishu.cn/file/N9dJbnpkZoiO7YxlMOWc3I19neg)

![](https://feishu.cn/file/N92Cb8BvyoYTPAxN380cetwfnEd)

2.问题如下：

![](https://feishu.cn/file/LwbTbkHPgoXt2AxqmGpc2PLPn1e)

求解：

![](https://feishu.cn/file/F1Isb7Wy4olQ3wxJEqHcBZAxnLc)

![](https://feishu.cn/file/EVa4boClOoCBbix4Anmch1fJnyh)

不断推导迭代的算法实现：

![](https://feishu.cn/file/YrmKb0x8NoghR9xSMhxcSL7anLe)

![](https://feishu.cn/file/MBZNbKHM9oqeCjxx0WEcTLemnAc)

![](https://feishu.cn/file/N2V6bthSPoVnT1x8h9Wc2KgMnkc)

通用形式：

![](https://feishu.cn/file/AMzEbJN0io90OzxFto4ccuISnjd)

![](https://feishu.cn/file/Mv3obPF7SomjWLx4Qz0cnPoynxe)

## 5.3 层次结构建模（感觉不考）

![](https://feishu.cn/file/BaJebEBfHoio7pxZlZJcdlt7nJb)

（就不写了）

补充：

![](https://feishu.cn/file/YZbWbJDY5oH1rRxRk6gcEmu3nzb)

![](https://feishu.cn/file/LWBJbPWCDoTvJPxJ1dGcSnvAnsg)

![](https://feishu.cn/file/TZm3btojmoYgUvxCNTMcRWgMn6c)

# 6.物理动画

**物理动画定义：**

– 追溯现象本身的物理根源，借助其本身较为精确的物理描述才能真实再现其外在的视觉现象

> 🎹 **物理模拟技术**
> – 刚体动力学模拟(rigid body dynamics simulation)
> • 研究刚性物体在外力作用下的运动表现形式
> – 柔体动力学模拟(soft body dynamics simulation)
> • 用于逼真再现变形物体（或软组织）的运动状态
> – 流体动力学模拟(fluid dynamics simulation)
> – 碰撞侦测(collision detection)

**刚体动力学模拟**

• **刚体：**在任何情况下其**形状**和**大小**都**不**发生任何**变化**的物体，即在刚体内任何两点的距离永远保持不变

• 刚体动力学模拟多涉及物体的**平移**、**旋转**以及**碰撞**的效果

**柔体动力学模拟**

• **柔体：**对象上任意**两个点**的**相对距离不固定**，但是相对距离变化通常满足一定的**约束条件**

计算机动画中提供的模拟方法只提供直观可信的仿真，而不涉及精确的科学或工程模拟

![](https://feishu.cn/file/H9cCbUiqzolLCpx85TScEX8FnNe)

**流体动力学模拟**

**流体：**

– 某些物体无法采用刚体或者柔体模拟的方法进行模拟，而这些物体在自然界中颇为常见

– 此类对象的运动规律往往比较难于描述。比如：**水流**、**云彩**以及**火焰**等对象的运动描述

– 如何对这些特殊对象运动建模以及找到其在某些特定条件下的近似运动方案是流体动力学模拟考虑的问题

![](https://feishu.cn/file/JxIKbZIlDoT3DUx6PnTcLNNlnlb)

**碰撞检测**

当物体在环境中运动时，如果该环境并非无限空旷，那么对象迟早会和周围环境的对象发生碰撞。在计算

机动画中，如果未对此采取任何处理，那么就会出现对象**穿越**现象

– 为了使得生成动画真实可信，需要准确模拟对象间交互行为。

> 📍 计算机动画产生原理：
> 要生成一段运动物体的动画，只需要间隔小段时间重新计算这个物体的位置并在画面上绘制物体，当画面连续播放时，就能看到连续运动的物体了
> 生成物体运动状态的信息是计算机动画的关键

## 运动学模拟

![](https://feishu.cn/file/UtIlbQ36toh44zxvLUCcO8u0nrc)

**1.解析法**

![](https://feishu.cn/file/JpgEbl6cXopEdtxF2F6cnuBCn5f)

![](https://feishu.cn/file/B9SEbGT3Qo6KhFxWXpdcNoHsnuh)

**2.多种欧拉**

向前欧拉（显式）：先更新位置后更速度

![](https://feishu.cn/file/KZmgbbVZYouA5nxpi8fc8D3XnBh)

辛欧拉：先更新速度后更新位置

![](https://feishu.cn/file/QyVNbV6kyo7HudxYRRwcukjWnfD)

向后欧拉（隐式）：更新速度位置都需要n+1的数据，解方程求解

![](https://feishu.cn/file/Iw4cbk71LoLvLcxvdyBcv3vSn6c)

改进欧拉：先更新速度，速度取均值，再更新位置

![](https://feishu.cn/file/QD9HbDRj8o3Eawx1Q6WcFmOwnGb)

对比总结：

![](https://feishu.cn/file/CaIubJ1etoCPchxRWEBcWysTnkg)

例题：

![](https://feishu.cn/file/VvB6bL5PFofhvtxg2m9cA0wKnzf)

# 7.粒子系统

> 🦄 需要模拟成为粒子系统的物体具有共同的特征：
> – 在外观上呈现出一定的**不规则性**、**不确定性**和**随机性**
> – 同一物体在**不同时刻**会具有**不同的形状**，甚至差别很大
> – 常用的**欧几里得几何学方法**很难再适用于这一类物体**外观形态**的描述
> – 物体**内部运动规律**具有一定的**复杂性**，其运动过程较难把握和控制，特别是当受到外力作用时，其运动的**不确定性**和**随机性**更加突出

## 1.什么是粒子系统？

粒子系统（ Particle Systems ）

– **粒子系统**可看作由**大量**的**微小物质**组成的系统，这些微小物质（这些微小物质称为**粒子**（particle））**按一定规则运动（变化）**

![](https://feishu.cn/file/K523bYm9Wo7pb0xg3cUckkpJn6g)

## 2.什么是粒子？

粒子特性（抽象）：

> 🐵 – 粒子带有**运动**状态；
> – 粒子是**独立**的，粒子之间互不影响(不碰撞、没有力) 。由于**粒子之间**的碰撞计算量很大并且对于大多数模拟来说没有必要，所以很少使用粒子之间的碰撞；但不是绝对！
> – 粒子有**生命周期**，生命结束后会**消失**；
> – 粒子形状可以设为**任意形状**，比如可设定为球体，三角形等形状

> 🥇 基本属性：
> • **位置**：每个粒子的空间位置
> • **速度**：速度是一个矢量，包括**速率**和**方向**。位置的改变依赖于速度。每一时间间隔，速度用于改
> 变粒子位置
> • **加速度**：和速度作用于位置一样，加速度作用于速度。粒子的加速度通常与粒子所受外力有关。对于粒子系统来说，根据模拟场景不同，**外力**可以是**重力**，**浮力**或者**摩擦力**等等
> • **生命值**：每个粒子都有着自己的生命值，随着时间的推移，粒子的生命值不断减小，直到粒子死亡（生命值为0）。一个生命周期结束时，另一个生命周期随即开始；
> • **粒子颜色**
> • **粒子大小**

![](https://feishu.cn/file/PC9WbcuBOo6YSgx4qpVcKECdnth)

![](https://feishu.cn/file/MJYabnIAAogBvjx0SP9ctasLnPh)

• 粒子系统的**基本思想**:

• 将许多简单形状的微小粒子作为基本元素聚集起来形成一个不规则的模糊物体

• 每个粒子均经历出生、成长、衰老和死亡的过程

• 与粒子有关的每一参数均将受到一个随机过程的控制。

![](https://feishu.cn/file/JVMsb4aiyoZwQdxZuPrcQMwTnLB)

## 3.粒子系统完整流程

**粒子系统基本实现思路：**

1. 生成（发射）粒子
2. 模拟粒子状态变化a) 模拟粒子受力运动b) 模拟粒子老化c) 模拟粒子与环境的交互（如：碰撞）
3. 渲染粒子

**粒子生成：**

对于每一帧，根据一个控制的随机过程生成粒子

![](https://feishu.cn/file/WJ0Mb9wVoo1e00xhmEBccz5enqf)

![](https://feishu.cn/file/JpFJbXPXGoBpYtxJnJPctJkunLc)

**粒子渲染：**

![](https://feishu.cn/file/W7q3bR84YozMsixTVYJcDc1LnDb)

**粒子上的力：**

![](https://feishu.cn/file/PN8kbjmM1olwhUxta8uca3AHnpb)

**粒子的绘制：**

![](https://feishu.cn/file/LKVSbNBdpoBIuixdT86c375Vnqb)

**碰撞检测：**

![](https://feishu.cn/file/FKEwbyhPToeGMhxbWj8cZR7cnHe)

![](https://feishu.cn/file/MQ3qbWdjNoiMd0xsn7wci65dn1b)

**运动模糊：**

- 效果：运动变得更平滑，场景更逼真
- 具体方法：

  - 保留每帧绘图结果
  - 每帧画一个半透明的黑色长方形， 将前面绘图结果变暗

（期中就这样了，至少我这届是的）

# 8.弹性网络

## 1.什么是弹性对象?

1.通过**施加**在对象上的**力**（如挤压或者拉伸），可**改变**物体的**形状。**

2.有可能随着**力**的**消失**返回**初始形态**

3.对象上的**两个点**的**相对距离不固定**，但是相对距离变化**满足**一定的**约束条件**

举例：果冻、布料、头发。

## 2.如何实现弹性对象

![](https://feishu.cn/file/KyxfbJuR6oGNNGxdvROckGmsnch)

将一个弹性对象看作由无数个**质点**构成的物体，**质点之间**有**边**作为**连接，**连接质点的**边**具有发生**弹性形变**的性质。

### 弹簧-质量模型

> 🍰 – 将对象的**顶点**作为**质点**，连接质点的**边**作为**弹簧**进行建模
> – 质点一般具有质量，**质点质量大小总和**等于**对象质量大小**
> – **弹簧静止**时**长度**可定义为**原始边长**
> – **弹性系数**由用户设定

弹簧-质量-阻尼系统（mass-spring-damper）

 – 由于弹簧在没有**阻力**的情况下，会持续**摆动**，那么这就会造 成弹性对象在受到外力作用后不断发生形变，**永不停止 ，**为了防止这种现象出现，我们在弹簧上另外附加一个**阻尼**系 统，使得**弹簧弹力逐渐减弱**

![](https://feishu.cn/file/IZfGbuIUwoMTVwxrWv7c3LcBnre)

![](https://feishu.cn/file/LzJPbNd1WosTxYxu3uic15lDned)

## 3.简单弹性对象的实现 – 摆动的绳子

![](https://feishu.cn/file/E5VVbCRQLoAyb0xb7GPcuxHdn0f)

![](https://feishu.cn/file/D9yobfmaxozD8mx4X1jcN4CEnke)

## 4.弹力、阻力分析

![](https://feishu.cn/file/JJkBb6YmdoNksXxvNRJcNReGn2b)

![](https://feishu.cn/file/SQpcbTXvmoyCYMxhhW3cigrln8c)

**（对于三维空间中要实现对于三维到一维空间的投影）**

![](https://feishu.cn/file/PmGfbYa2Jo6oeoxgFoCcYYh5nbb)

![](https://feishu.cn/file/GiqUbwwgDoQD0CxRG2hcGtVrnwe)

![](https://feishu.cn/file/XR4TbavMHokZf9xVAQKcF6z3nrg)

## 5.其他的力

1.重力

![](https://feishu.cn/file/YAO9bm8quoY6Y5xRnErchcmFnIg)

2.空气摩擦

![](https://feishu.cn/file/Vagabak8PoHGbBx5O1hc1Revnvb)

3.地面摩擦

![](https://feishu.cn/file/Fa9qbzRyWoQtfaxRVp9cUImIn1b)

![](https://feishu.cn/file/YxgobgJGToB4IOxFy7Bcf8xWnVg)

![](https://feishu.cn/file/Oytjbr4rWoS94yxg3zGcfgPWn8N)

![](https://feishu.cn/file/Y9VabCumzoUx5qxxSEtcJlQ1nae)

## 6.改进方法

### **6.1改进的弹簧-质量模型**

三种弹簧对应三个方面的计算

![](https://feishu.cn/file/Bdl7bgwH0olgZlx4Gy2czytBnBh)

### **6.2显示欧拉（辛欧拉）方法**

![](https://feishu.cn/file/K6OybCQemoE64YxeCyZcWnjrnIc)

**为了保证算法稳定，必须采用很小的时间步长或者减小方程组的刚度，也即是弹簧的刚度，取小的计算步长意味着计算次数增加，取小的弹簧刚度则会形成一种Provot称之为超弹性的问题，即布料产生了现实中不可能发生的伸长，使得算法的真实感明显下降**

### 6.3大步长隐式方法

**隐式方法具有比显式方法高得多的稳定性**

![](https://feishu.cn/file/OZVvbpfvho6FoaxNXRHcyf01nAe)

一维泰勒公式（补充）：

![](https://feishu.cn/file/R0bRbW3q6ozColxyVRgco1YNnAb)

推导过程：

![](https://feishu.cn/file/L6m7bO2vloPkBpxuRZScOYbfnYl)

![](https://feishu.cn/file/E2MKbYPpbotoP4xDMQacq9Ocnqh)

多维情况：

![](https://feishu.cn/file/SJn8bHaDXoicpBxIrH1cWuB1n5c)

# 9.高级角色物理（布料模拟）

![](https://feishu.cn/file/StoTbp1PuoAOvjxz4eKcEyUVntF)

第一步：

![](https://feishu.cn/file/Kgj9bau5so31jLxHdetcdalXnug)

第二步：

## **韦尔莱法（**Verlet**）积分**

![](https://feishu.cn/file/Wn4BbQ2VWoEZgexAqcPcNddlnlb)

公式：

![](https://feishu.cn/file/DjKtbO8jaoFBfUxmVAYco5o4nvc)

推导过程：

![](https://feishu.cn/file/ISyHbF6hvo3WE5xwSVocIImEnkh)

![](https://feishu.cn/file/CexEbc7W1oa6u6x38nLckscFnwg)

与显式欧拉、隐式欧拉对比：

![](https://feishu.cn/file/ERRdbYlDeoHGwGxQcxDcMhbYnGd)

## 约束

![](https://feishu.cn/file/NEPebbywiowmY7x2rPMcrqcznUf)

![](https://feishu.cn/file/MqUmb4aAboYXjCxCI3CcEdqMnMc)

更新位置公式的推导过程：

![](https://feishu.cn/file/Er2jbBKSho9eovxzfjlcDOhknJc)

![](https://feishu.cn/file/VTOhb9ypJoE7uRxkEGhcwVP6nyf)

## 松弛法

![](https://feishu.cn/file/F1XdbjTUGoymFPx4n9YcSOejnuT)

松弛法正确性的证明：

![](https://feishu.cn/file/NLC3bz687ovJZ6xHPGkcZhPgnwd)

二维松弛法：

![](https://feishu.cn/file/LlrTbDNpdoi3bqxz6GGctPLhnGe)

![](https://feishu.cn/file/MtcubrWWLomH3cxta8cci9Xnnob)

![](https://feishu.cn/file/XJKKbiqSyoH72YxjUILcVJcpnSe)

近似处理开方运算：目标是能够不进行开方运算就求出|p|。

两种方法：基于**牛顿迭代法**或**泰勒公式展开，**在这里可以推导出相同的结果。

泰勒公式展开：

![](https://feishu.cn/file/Zo7dbjomDoHjbIxqWjicrugInEe)

牛顿迭代法：

![](https://feishu.cn/file/TvQrbbQCto1nExxqHRvcdDOcnGf)

把这个结果代入到约束的式子中：

![](https://feishu.cn/file/FXaSbumHXorRHJxQiSRc3DIynqd)

考虑弹簧上质点的质量：

![](https://feishu.cn/file/FGBMbDNBronT9Bx4Olkcwtsrnnb)

# 10.FEM Simulation of 3D  Deformable Solids（不考）

![](https://feishu.cn/file/Sn9TbPUmjo0Re7xnsgtcnxC2nnb)

## Deformation map(形变函数)

> ⛱️ Ω: the volumetric domain occupied by the object
> •  x∈ Ω ∶ individual material points in this undeformed shape 未形变的点集
>  •  X∈ Ω ∶ When the object undergoes deformation, every material  point is X being displaced to a new deformed location 发生形变后的点集
> • The relation between each material point and its respective deformed  location is captured by the deformation function:x= Φ （X）

![](https://feishu.cn/file/UK8YbvdlpoM5jMxmNYvcdRcznmc)

![](https://feishu.cn/file/KPvwbIVneoCezUx7HqKcYzuJnPe)

![](https://feishu.cn/file/VqhvbUHoMokhadxyQ3dcXIZsnmg)

![](https://feishu.cn/file/F13ibd5ogoTd4pxXfA4cHDhlnq5)

## **Energy density (能量密度)**

![](https://feishu.cn/file/Nr2gbEPWOoJZFGxqpJycc73onGe)

**能量密度与局部形变梯度相关**

![](https://feishu.cn/file/EJeWbQrZjoBdFexQ57EcnQr7n4J)

![](https://feishu.cn/file/XqdQbP8KhoQys0xFoNWcBj74nQg)

![](https://feishu.cn/file/ZTjkbWfNfoNF4QxHfEvcIVgxnAb)

**计算**

![](https://feishu.cn/file/NPOrblsR7on49cxJh9lcqa8Innb)

![](https://feishu.cn/file/N7j6b57VIoQWbIxaAGIchllknOf)

![](https://feishu.cn/file/CyH6bVrpcoqU0BxC8LLcEizInwg)

# 11.水面模拟

![](https://feishu.cn/file/SAWCbR4H6oDk3qxiX23civwdnxf)

![](https://feishu.cn/file/SbRib9jJzoxhRtxtkyzclRqvnOd)

![](https://feishu.cn/file/Kmprb8spSoW9NExwsq4cT0w7nhe)

## **1.模拟水面运动**

### 1.1一个简单的模型（1D）

![](https://feishu.cn/file/IxrQbTtjVoE5hkxbyRHcq3ZWnDd)

![](https://feishu.cn/file/BzlIbPCdBonPR6xDC4zc5jdynHb)

![](https://feishu.cn/file/Q2OSbkz4Oocz5LxnXZAcitWDnYb)

![](https://feishu.cn/file/UUobbO5fjoSvESxPG93cNiglnUc)

![](https://feishu.cn/file/Jiokbgo5koiQntxYPj2cmksOnef)

![](https://feishu.cn/file/GwP9beCZrouerAx51cAcDMkNnIf)

![](https://feishu.cn/file/HuMhbz4USorrCAxunwxcHogen6b)

### 1.2完整模型（3D）

![](https://feishu.cn/file/JpRCbU7fhoUOB1xQvbec0oS2nne)

![](https://feishu.cn/file/FEEvbiXABo8LRLxMLblcsbjsndf)

### 1.3法向量

![](https://feishu.cn/file/Kt01bnZwRoLmbax7vSFc3FiJnTb)

![](https://feishu.cn/file/IsTDbraCZoi0PSxyv0ZcmBc2ndb)

### 1.4幂指数模型

![](https://feishu.cn/file/TzQJbaHBHoeswpxBTO0cqys8nug)

![](https://feishu.cn/file/Ogzjb4KRdo9ZPbxE1XQcYWefnvg)

### 1.4Gerstner Waves模型

![](https://feishu.cn/file/HIeVbCJOno2VAcxwiDzc9wQSnBc)

![](https://feishu.cn/file/TT87bW02uoeCu7x2GwYcJB3knOd)

![](https://feishu.cn/file/ImZabQa72orwxjxf618cii8Mn3c)

## 2.波浪分类

![](https://feishu.cn/file/IjkwbZ3MSonmLjxtVhbceX6VnBc)

**定向波浪： – 波的传播方向D为定值 （适合大面积水面）**

**圆形波浪： – （适合小面积水面）每一点处波浪传播方向需要重新计算 – 若已知振源位置向量C，位于网格点(x, y)处的 波浪传播方向D为：**

![](https://feishu.cn/file/UXXObg5iVoR8uDxAI2RcwE80nyb)

![](https://feishu.cn/file/A5DXbOLYGow3KexxFZAcKUOCnch)

补充：

![](https://feishu.cn/file/FPjVbmbYcoy1MUxCidxcIjeSned)

# 12.流体模拟

> 🐵 - 流体的模拟满足**特性**（任何局部区域）：
> -  ‒ 不可压缩特性 流体体积不变
> - ‒ 均匀特性 流体密度不变

## **1.欧拉方法与拉格朗日方法**

![](https://feishu.cn/file/UTDcbLe7Fog5q7x3z8RcQiu4njc)

![](https://feishu.cn/file/XMDqbvvvvoS5m9x7ynQcb13An1b)

![](https://feishu.cn/file/UKYqbDY9Loguuvxv7Q9chP7Tn4l)

## 2.流体动力学相关的物理和数学背景知识

![](https://feishu.cn/file/GsLNbNCPtoXLdVxDKFqc2Zwentd)

### 2.1流体速度网格

![](https://feishu.cn/file/SpUsb87OfoMxsHxhlTUcs1YNnJf)

![](https://feishu.cn/file/CZl8bkJuzo0QFhxDoLFcrrnknVg)

![](https://feishu.cn/file/NnbLbgCwxoEEptxdlKdcP6psnlb)

![](https://feishu.cn/file/FbBqb1T2Bo3LIfxQPrTcsX6Dnny)

**模拟流体运动的关键：** 在每一个时间步内，找到每个网格内流体的速度场

### 2.2Navier-Stokes流体动力学方程

> 🥛 Navier-Stokes流体动力学方程**前提假设**：
>  ₋ 不可压缩(体积不变)：流体的体积在任意时刻保持不变
> ₋ 均匀(密度不变)：流体密度在空间任意位置不变
> ₋ 流体密度在时间和空间范围内保持不变
> ₋ 流体动力学中普遍的假设，适用于液体、气体等流体的模拟

![](https://feishu.cn/file/RLBtbm8VcotgDPxQRKycnuSznoV)

![](https://feishu.cn/file/PK0gbRJnAoeBv8xWqATcqweznwh)

![](https://feishu.cn/file/H7XcbjA91o9bZ5xeOemc3fQUnCh)

![](https://feishu.cn/file/SzcFbcIsAoFgMRxWJHwcW0lznVd)

![](https://feishu.cn/file/I00PbAGLIodzT0xHzQlcseFNnVf)

![](https://feishu.cn/file/IhuKbP1mKoFORGxLEd7cSHtGnA6)

## 3.求解Navier-Stokes方程

![](https://feishu.cn/file/BvCBbm1wUoIaAyxjIC8ca6DhnMf)

![](https://feishu.cn/file/Gpbob4aDCoWsgZxE8mtcd7zsnvh)

![](https://feishu.cn/file/MXucbfeFDor2tpxIkKecQrLsnqf)

![](https://feishu.cn/file/Z4eDbs9Urol3aixQXkDc1v4HnbO)

![](https://feishu.cn/file/SrwMbnas8o1dQ9xRlbocSzavnfd)

**计算W方法——————投射**

![](https://feishu.cn/file/KpWNbcP9GodrBPxTp9GczNiKnzd)

![](https://feishu.cn/file/VkU8bKC3kocjI4xuse7cM3sZnXb)

![](https://feishu.cn/file/CW30bVjofoxwRdxGHiMcN0r7nce)

![](https://feishu.cn/file/PNrBbFczPoyjM2xWUTpc8nennrc)

![](https://feishu.cn/file/NAzzbR9lEoQs0cxM2RscnAahnTg)

![](https://feishu.cn/file/QtdRbCcMMotUDaxpRw2cjppNnRK)

![](https://feishu.cn/file/U7bgbeyzsoeT1cxomkucm5YZnEB)

![](https://feishu.cn/file/Avp2bzaV1o9cGvxFl90cJQzonzd)

![](https://feishu.cn/file/Up0hbsDlKo9CO4x1bu7cdK0yn1e)

![](https://feishu.cn/file/AY3pb8oddoy2LAxv6Tdc124gn4g)

**但是显式不稳定，一般是隐式的（泊松方程）**

![](https://feishu.cn/file/YY4abgsY0oGcwtxqY3Kc5wq5nQe)

![](https://feishu.cn/file/TZwUbG6PgoHLy2xBJ9BcIbBQnad)

![](https://feishu.cn/file/AB5UbfA7Eojb8dx9qWxcFdYlnmF)

![](https://feishu.cn/file/U4PkbNN8goTzWTxmwc1c4KrdnWg)

![](https://feishu.cn/file/OIktbvvkOogo05xGllnctvk2nMd)

![](https://feishu.cn/file/TYXyb1R4co7YXRxhytNcelwAnWh)

![](https://feishu.cn/file/SRs0bXQHHo7EDJxuVeDcMdYAn7b)

![](https://feishu.cn/file/ELoCbsJrlo4h8GxciCVcYXoLnXg)

![](https://feishu.cn/file/La7ibfsrLokPSuxVSdFc1IH9nJf)

![](https://feishu.cn/file/W6sPbHULXoXYrExWIm9cFcZ6n2u)

![](https://feishu.cn/file/X5HjbGHc4o2g00xd6CXc4KnMnpb)

## 4.光滑粒子流体动力学

- **光滑粒子流体动力学**（**Smoothed Particle Hydrodynamics，SPH**）是一种**基于粒子**的**无网格方法**， 广泛应用于基于物理的动画中，用于模拟流体（如水、熔岩、烟雾）和其他连续介质的行为。
- **核心思想**：通过**离散的粒子**表示流体， 并通过**核函数**对局部物理量进行**插值**，从而计算流体的动力学特性。

### 4.1模型推导

一个简单模型：

![](https://feishu.cn/file/QKjMb2OwLob6dIxL5ClcfJ0inGe)

简单模型存在问题：不区分粒子的类别、属性或特征，仅靠位置做均值，平滑程度低，会导致不合理的结果。

![](https://feishu.cn/file/MQmybtUWkoN6kexi2tycYk9Nnyf)

一个改进模型：

![](https://feishu.cn/file/RhGFb1YBNoAJ55xBczpc9BsDnld)

改进模型仍然存在问题：平滑程度不足。

![](https://feishu.cn/file/V2DabEkLho0gHTxb47qcNPD8nFg)

![](https://feishu.cn/file/DTTNbQEFBojfL9xVVwXchsPTnlh)

![](https://feishu.cn/file/TGHybrFVMouP5Hxc9VjcfUSSnbc)

粒子i的体积$V_i$和物理属性$A_i$的推导：

![](https://feishu.cn/file/Xru9b2XC2oGnQsxXk2Fcs2ebnNf)

![](https://feishu.cn/file/LFmSbFrPqojmYbxFI8Bc2Hg4nlj)

- 在 SPH 方法中，核函数将离散的粒子数据平滑地插值到连续的场中
- 核函数的导数计算优势：核函数的导数计算易于实现，物理意义明确，并且能够提高数值模拟的稳定性和效率

### 4.2导数计算

![](https://feishu.cn/file/Q7G5brnt6oYQZkxGq3mctuuAneH)

![](https://feishu.cn/file/LBMXbums3ogzshx1fK6cL0SBnpc)

![](https://feishu.cn/file/Etqmbv67zoASkYxktM6c6LH1nme)

基于SPH的方法来模拟流体：

![](https://feishu.cn/file/HpMqbbcYDoJpFHxBwQichFKmnDf)

### **4.3流体动力学**

通过在粒子𝑖 上施加三种力来模拟流体动力学：

- 外部力（如重力）
- 压力梯度力（Fluid Pressure）
- 粘性力（Fluid Viscosity）

**1.外部力（重力）**：计算非常简单，就是将每个粒子的质量乘以重力加速度。

![](https://feishu.cn/file/HrlxbEnwjoLuxaxhZoecsjConYg)

**2.压力梯度力**：

计算步骤：

- 计算密度：首先，通过对周围邻近粒子的质量进行加权求和，来计算每个粒子 i 的局部密度 ρi。粒子越密集，密度就越高 。
- 计算压力：然后，使用一个状态方程，根据密度 ρ , 计算出压力 Pi
- 计算压力梯度力

![](https://feishu.cn/file/OhQwbe9sBoFAvlxgKl7cIYr5nGc)

![](https://feishu.cn/file/ZhdJbXcCNorlqPxlRBtcN8aEn9g)

![](https://feishu.cn/file/WOcQb9BNIo94kxxMkQ6cVQ5bnwe)

**3.粘性力**：

- **粘性效应**：粘性是流体内部的摩擦力，它阻碍流体的流动。粘性效应使得流体中的粒子倾向于以相似的速度运动，而不是出现剧烈的速度差异，即最小化粒子速度与其邻近粒子速度之间的差异。

![](https://feishu.cn/file/TTjQbdyUQoUUlzxNl9xczLidnYb)

### 4.4SPH稳定性问题

• 在SPH中，每个粒子的属性（如密度、压力）是通过周围粒子的贡献加权平均得到的

• **稳定性问题**：如果粒子之间的相互作用力不是对称的，可能会导致非物理的结果，比如动量不守恒，从而影响模拟的真实性

• **对称公式**和**反对称公式**在SPH中被提出来，主要是为了保证计算过程中的某些物理守恒性质，比如动量守恒和角动量守恒

• 对称公式通常指的是粒子𝑖和𝑗之间的相互作用力是对称的以确保在计算时能够确保动量守恒:

$$𝐹_{𝑖𝑗}=−𝐹_{𝑗𝑖}$$

• 反对称公式可能指的是在计算某些梯度项时保持反对称性，以避免数值上的问题

**反对称公式推导：**

![](https://feishu.cn/file/ZBh3bz2gloxaFrxzGPAc3psUnHi)

![](https://feishu.cn/file/SCNzbQLWioN6jsxk50JcLZwLn3e)

**对称公式推导：**

![](https://feishu.cn/file/Ex21b3l1jov1asxbsvecJGp7nDf)

![](https://feishu.cn/file/AzI0bNKeUoHG31xHRRLcY5wlnLf)

![](https://feishu.cn/file/F1HwbtycHoIZTUxUodNcP7Xsnyb)

**应用：**

- 反对称公式用于计算粘滞力
- 对称公式用于计算压力梯度力

![](https://feishu.cn/file/FyaybLI2ooxHnCxLxXYcynRBngd)

### **4.5边界条件**

- 存在问题： smooth length内样本不足，根据$ρ_i=Σ_jm_jW_{ij}$, 密度计算值会偏低，进一步引发压力计算错误，从而产生一系列问题。
- 如：free surface, solid boundary

![](https://feishu.cn/file/ZckhbwJHdoY5hcxbN6Ec3dBkn3e)

**1.free surface**

**问题**：

- 在自由表面的粒子，其邻居数量天然就少了一半（空气中没有粒子），密度计算值偏低，导致压力计算值偏低，产生向外的压力
- 水滴飞溅时，粒子分散导致局部 ℎ内邻居不足，密度被低估为接近零，压力计算为负值，引发粒子非物理聚集

**解决方案**：限制压力的下限

- 在计算压力时，强制其不能为负，例如使用公式：$p=max(0,k(ρ−ρ_0))$ 。（$ρ_0$是静止密度，ρ是计算出的密度）
- 这样一来，即使表面粒子的密度被低估，其压力也最多为零，不会产生吸引力。

**2.solid boundary**

**问题：**

- 和自由表面类似，靠近固体墙壁的流体粒子密度也会被低估，导致其与墙壁之间的排斥压力不足 。
- 最主要的问题是**流体泄漏 (Fluid Leakage)** 。由于排斥力不够强，流体粒子可能会直接“穿透”墙壁。

**解决方案1**：

当检测到有粒子即将穿过边界时，将其速度矢量进行翻转。

![](https://feishu.cn/file/HLqobs367oyBvzxAl5Jcr2Lynqe)

**解决方案2**：

在边界下方铺设一层或多层固体粒子，防止流体穿透边界并维持物理量（如密度、压力）的连续性。

- 固体粒子密度设为参考密度：$ρ_{solid}=ρ_0$
- 固体粒子速度设为：$v_{solid}=0$

![](https://feishu.cn/file/L9PXbAmRFogKnyxxM2hcwwlknlq)

### **4.6邻域搜索**

SPH算法的核心是基于一个粒子周围的邻居来计算其物理属性（如力计算）。

**直接的想法**：传统暴力搜索需遍历所有粒子对，筛选出平滑核半径 h 内的邻居。

**问题**：这种方法的计算复杂度高达 $O(N^2)$。对于大规模模拟，无论是计算时间还是内存占用都是无法接受的。

**解决方案：空间网格法（Uniform Grid）**

**原理**：

- 将空间划分为均匀的立方体网格，网格边长等于h（SPH的平滑核半径）。
- 每个粒子根据其位置被分配到对应的网格单元中，邻域搜索仅需检查相邻网格内的粒子（二维情况下需要搜索9个网格单元，三维情况下需要搜索27个网格单元）。

![](https://feishu.cn/file/VT5TbNsFqobNKixnyLfc71HTnkf)

当粒子分布极不均匀时，还可以使用更高级的空间划分结构，如八叉树、二叉空间划分树等**。**

### 4.7SPH算法

![](https://feishu.cn/file/FgJCbh659oB38AxzaRTcS95An4d)

## **流体模拟未来发展方向**

![](https://feishu.cn/file/TTuDbrepfoWFjSxrHnKcXKRSnNd)

# 题型讲解

**本人手写笔记很丑，因为是自己看，没认真写，大家参考就是了**

![](https://feishu.cn/file/MNhXb7k0eo41t1xaES5clm9KnBf)

![](https://feishu.cn/file/ISevb2NPqoLVuZxByzocFu6Tnpc)

![](https://feishu.cn/file/XNfobfyV4oniZRxKWj0cYNWyn4c)

![](https://feishu.cn/file/YsUGbeImqoaThBxyMc4c8wnTnCQ)

![](https://feishu.cn/file/FlqYbgCvTob0lnx8KlScoE00ntg)

![](https://feishu.cn/file/VpubbSEico3ZkgxUQz6cs7MRnZf)

![](https://feishu.cn/file/UbXQblIZroul9Cxpelkck6KDnJc)

![](https://feishu.cn/file/ZfOhbpI7BoCNy0xkg8scmVt4npd)

![](https://feishu.cn/file/Wzzpb9MAIopD0Pxw3NRcdtRGnSd)

![](https://feishu.cn/file/HaMEbuxYLoUyu2xZZHtcxEKjnJg)

![](https://feishu.cn/file/K2C5bjO0xoJ2XfxwEnBcVQeCnie)

![](https://feishu.cn/file/VFqnbT5a4oWlLXxPjRncdvVBnGh)

![](https://feishu.cn/file/TDPMbGUCGoHkKvxQApIcuhVTnvz)

![](https://feishu.cn/file/WlYmbdX5XoPm5SxyaFVc6eIinGh)

![](https://feishu.cn/file/XBrpbsKlYo1SrIxJwVPcV3WJn2b)

![](https://feishu.cn/file/WdW3bSKZtodEPVxNcufccUKonDe)

![](https://feishu.cn/file/E6gDbn4eZoxFH7xSSuVc5sYhnef)

![](https://feishu.cn/file/TjhWbUYvRo4n2RxwOd2cLHjwnVe)

![](https://feishu.cn/file/Rs9vb5trMoK4Zax00eec1cD3nnL)
