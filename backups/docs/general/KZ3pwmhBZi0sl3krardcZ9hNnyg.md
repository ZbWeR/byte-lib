---
title: 微积分
id: KZ3pwmhBZi0sl3krardcZ9hNnyg
college: general
collegeName: 公共必修课
wikiUrl: "https://my.feishu.cn/wiki/KZ3pwmhBZi0sl3krardcZ9hNnyg"
objToken: HdOvdQtlboSw73x5a2BclwqonTf
objType: docx
source: catalog
---

# 微积分（上）

# 微积分（下）

## 预备知识

在学习微积分II之前，应当熟习第一学期中《线性代数与空间解析几何》课程所学的面的性质。主要内容如下：

1. 熟习以下定义：空间直线、空间曲面、法向量、切平面、向量的内外积、向量的混合积
2. 熟习直线的方程及其几何意义：$\dfrac{x-x_0}{m}=\dfrac{y-y_0}{n}=\dfrac{z-z_0}{p}$（其中$(x_0,y_0,z_0)$代表直线上一定点，$(m,n,p)$代表直线的方向向量）
3. 熟习平面的方程及其几何意义：$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$（其中$(x_0,y_0,z_0)$代表平面上一定点，$(A,B,C)$代表平面的法向量）
4. 熟习以下常见曲面的图形与方程，以及其图形变化（几何图形可使用Geogebra或Desmos等辅助理解）

   1. 椭圆柱面$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（当$a=b$时为圆柱面）
   2. 椭圆锥面$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=z^2$（当$a=b$时为圆锥面）
   3. 旋转抛物面$x^2+y^2=2pz$
   4. 椭球面$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$
   5. 单叶双曲面$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=1$
   6. 双叶双曲面$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=-1$
   7. 椭圆抛物面$z=\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}$
   8. 双曲抛物面$z=\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}$

#  $\star\text{\textbf{未经说明，均默认二元函数}}z=f(x,y)\text{\textbf{的定义域为}}D_f\textbf{，给出的点皆是}D_f\textbf{的聚点}\star$

## 多元函数微分学及其应用

### 多元函数

**二元函数的极限/二重极限**：【$\varepsilon - \delta$定义】$\exists A \in \mathbb{R},\text{使}\forall \varepsilon >0,\exists \delta >0,\text{在}\sqrt{(x-x_0)^2+(y-y_0)^2}<\delta\text{时},|f(x,y)-A|<\varepsilon\Leftrightarrow$

$$\lim\limits_{\substack{x\rightarrow x_0\\y\rightarrow y_0}}f(x,y)=\lim\limits_{(x,y)\rightarrow (x_0,y_0)}f(x,y)=A$$

**二元函数的连续性：**

二元函数$z=f(x,y)$的定义区域为$D_f$，$P_0(x_0,y_0)$为一聚点，$P_0\in D$，  $\lim\limits_{\substack{x\to x_0\\y\to y_0}} f(x,y)=f(x_0,y_0)\Leftrightarrow f(x,y)$在$(x_0,y_0)$处连续。

又【$\varepsilon - \delta$定义】

$$\forall \varepsilon >0,\exists \delta >0,\text{当}\sqrt{(x-x_0)^2+(y-y_0)^2}<\delta \text{时,有}|f(x,y)-f(x_0,y_0)|<\varepsilon$$

**多元函数连续性定理：**

【有界性定理】若函数$f(x,y)$在有界闭区域$D$上连续，则其在$D$上有界.

【介值定理】若函数$f(x,y)$在有界闭区域$D$上连续，则其在$D$上必有最大值与最小值.

【连续+有界】若函数$f(x,y)$在有界闭区域$D$上连续，则其在$D$上必能取得介于最大值$M$和最小值$m$之间的任何值.

### 偏导数

**偏增量、偏微分**：

（以$z=f(x,y)$对$x$为例）$\Delta_xz=f(x+\Delta x ,y)-f(x,y)$

**偏导数**：

（以$z=f(x,y)$对$x$为例）设函数$z=f(x,y)$在点$P_0(x_0,y_0)$的某一邻域内有定义，

若极限$\lim\limits_{\Delta x\to 0}\frac{\Delta_xz}{\Delta x}=\lim\limits_{\Delta x\to 0}\frac{f(x_0+\Delta x ,y_0)-f(x_0,y_0)}{\Delta x}$存在，

则记为$z=f(x,y)$在$P_0(x_0,y_0)$处对$x$的偏导数，写作$\left.\frac{\partial z}{\partial x}\right|_{(x_0,y_0)}\text{或}\left.\frac{\partial f}{\partial x}\right|_{(x_0,y_0)}$

**高阶偏导数**：

$$f_{xx}(x,y)=\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial x}\right)=\frac{\partial ^2z}{\partial x^2}$$

           $f_{xy}(x,y)=f_{yx}(x,y)=\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)=\frac{\partial ^2z}{\partial x \partial y}=\frac{\partial ^2z}{\partial y \partial x}$（二阶混合偏导数，且仅在$f_{xy}(x,y)$与$f_{yx}(x,y)$均连续时等号全部成立）

$$f_{yy}(x,y)=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial y}\right)=\frac{\partial ^2z}{\partial y^2}$$

## 多元函数积分学及其应用

### 积分性质

1. 线性性质(1)： $\int_{(\Omega)}kf(M)\mathrm d \Omega = k\int_{(\Omega)}f(M)\mathrm d \Omega$， $k$为一常数
2. 线性性质(2)：

3. 对积分区域的可加性：如果

1. 积分不等式

### 二重积分的计算

对于如下的二重积分的计算

$$\iint_\Omega f(x,y)\,\mathrm d x\mathrm d y$$

的计算，我们常见的方法就是先对一个变量进行积分，另一个变量看作“常数”。（插入图6.4），此时就有

$$I= \int$$

## 无穷级数
