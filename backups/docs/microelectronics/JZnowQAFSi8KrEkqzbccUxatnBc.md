---
title: Matlab客户端急救
id: JZnowQAFSi8KrEkqzbccUxatnBc
college: microelectronics
collegeName: "电子&集电"
wikiUrl: "https://my.feishu.cn/wiki/JZnowQAFSi8KrEkqzbccUxatnBc"
objToken: FeiVdRcmkobVJzx91Fyc18fLnec
objType: docx
source: catalog
---

> ❤️ 致谢：

考完matlab就去玩！

文档**子页面**附上彭小帆课程的6次作业题以及写的答案，可用于数值积分、最优化与随机模拟部分的复习对照，结果不保证100%准确。

感谢对本文档代码资源做出的突出贡献！

若有更好的解法以及其他老师的作业题，欢迎向提出，我会放到文档里！

注意：客户端将于7月3日夜关闭。本文档旨在让大家在客户端关闭后仍可对照复习，且不用来回切换软件。

\*上传时，请将题目截图和正确答案一并粘贴在这里，感谢各位的支持！

# ICers help ICers

![](https://feishu.cn/file/HvombKgU8oymYoxj405cSNtln8f)

### 第一套（port2023）

1.

![](https://feishu.cn/file/LTnsbB1qWoLtEVxImxjcmGlQnuh)

```MATLAB
function p=myfun1
x=rand(10000,1)*5;
y=rand(10000,1)*5;
f=@(x)exp(0.3*x);
p=sum(y<f(x));
p=p/10000;
end
%不考画图，偷个懒先（
```

2.

![](https://feishu.cn/file/ZwUZb71WTo5hIixFXjPcp9fFnAm)

```MATLAB
function [val,x]=myfun
rand('seed',11);
goodvalue=-inf;%值要存在
N=10000;
goodx=[];
for i=1:N
    x(1)=-5+10*rand;
    x(2)=-5+10*rand;
    x(3)=-5+10*rand;
 if cons(x)<=0 & fun(x)>goodvalue
     goodx=x;
     goodvalue=fun(x);%即符合f函数值最大（fun（x））且在范围内的x值（点）
 end
end
x=goodx;
val=goodvalue;
end
function r=fun(x)
r=10*(x(1).^3)+x(3)*(x(1).^2+x(2).^2);
end
function c=cons(x)
c=zeros(1,2);
c(1)=x(1)^2+x(2)^2-x(3)-10;
c(2)=x(1)^2+x(2)^2+x(3)-3;
end

%fmincon（见评论）
function [val,x]=myfun
rand('seed',11);
x0=[1,1,1];%初始迭代点
A=[];b=[];Aeq=[];beq=[];
lb=[-5,-5,-5];ub=[5,5,5];
[x,val]=fmincon(@fun,x0,A,b,Aeq,beq,lb,ub,@nonclon);
val=-val;
function f=fun(x)
f=-(10.*x(1).^3+x(3).*(x(1).^2+x(2).^2));
function [c,ceq]=nonclon(x)
c(1)=x(1).^2+x(2).^2-x(3)-10;
c(2)=x(1).^2+x(2).^2+x(3)-3;
ceq=[];
```

3.

![](https://feishu.cn/file/JeRzbwmEjo3zT1xGq4ac7wMmnhd)

```MATLAB
function idx=myfun3(v)
index1=(v>0.6);
idx=[];
for k=1:length(v)
    if index1(k)==1
        idx=[idx k];
    end
end
end
```

4.

![](https://feishu.cn/file/Pn0nbNSuno2AlOxnDNTcXSFznUe)

```MATLAB
function s=calculate()
i=1:15;
values=f_xy(i,i);
s=sum(values);%避免使用循环语句，那么可以使用sum实现所有项相加
end
function result = f_xy(x,y)
    result = sin(x .* y) + x .* y + exp(cos(y));
end

%也可以一个for都不用
function s=myfun4
f=@(x,y)sin(x.*y)+x.*y+exp(cos(y));
x=linspace(1,15,15);
y=linspace(1,15,15);
s=sum(f(x,y));
end
```

5.

![](https://feishu.cn/file/QpTCbQotZoHsjPxtRi9clMPHnfc)

```MATLAB
function A= myfun
B = [1.037 1.098 1.213 1.121 1.17];%从第一行开始迭代
A= B;
for i = 2:15
    A = [A; B.^i]; % 将每次迭代的结果添加到 B 中
end
end
```

6.

![](https://feishu.cn/file/WcCFbeVWnoSYdtxRjj5cvJyenUb)

```MATLAB
function v = testmain
    x = -2:0.1:2;
    v=[];
    for i=x
v=[v,fun(i)]%可以不用for循环转而使用v=arrayfun(@fun,x);
    end
end
function r = fun(x)
    if x < -1
        r = x.^2 + 2*x + 1;
    elseif x <= 2
        r = 3 * x;
    else
        r = 2 * sqrt(x);
    end
end
%另一种表示方法是r=@(x)((x<-1).*(x.^2+2*x+1)+(x>=-1 & x<=2).*(3*x)+(x>2).*(2*sqrt(x)));
%就是打字挺痛苦的
```

7.

![](https://feishu.cn/file/ZjJPbA42vofyjMxj6Snc9CvRnOh)

```MATLAB
function A=myfun
rand('seed',1567)
A=fix(20*rand(6,5));
A(1,:)=A(1,:).^2;%注意.嗷
B=A(2,:);
A(2,:)=A(3,:);
A(3,:)=B;
A(5,:)=A(4,:)+A(5,:);
A(6,:)=[0 0 0 0 0];
end
```

8.

![](https://feishu.cn/file/Of4hbgrvio1t5uxK2wgcKDd2nIh)

```MATLAB
function x_opt = myfun8(x)
    % 初始猜测值
    x0 = [5.5; 3.5];%这里括号内无论是“，”还是“；”均可
    % 定义目标函数
    fun = @(x)(6*x(1)^2 + 5*x( 1)+20*x(2)^2 + 11*x(2) + 7*x(1)*x(2));
    % 使用 fminsearch 优化目标函数
    x_opt = fminsearch(fun, x0);%返回值x_opt为列向量，请记得转置
    x_opt=x_opt';
end
```

9.

![](https://feishu.cn/file/LmL4bXltGo8oAixcgXCc0gXjnQg)

```MATLAB
function r=myfun9
m=1;
for i=0:10%因为是非负整数，其实ijk最大都到不了10，这里颅内计算规定了上限
    for j=0:10
        for k=0:10
            if (3.9*i+4.5*j+3.9*k)<=22
                r(m,:)=[i,j,k];
                m=m+1;%每储存一行就更新到下一行
            end
        end
    end
end
%for循环真好用，耶！
```

10.

![](https://feishu.cn/file/VDJybZOuCoWOdWxdT9ycuEL4nsc)

```MATLAB
%读题，多变量有约束极值问题选用fmincon（）；多变量无约束极值问题选用fminunc()
function [xmin,fmin]=myfun10
A=[5 ,10;-9, -4];%不等式左边的参数
B=[190;-30];%不等式右边的参数，以<=为准，相反的符号记得转变并加负号
Lb=[0;0];
Ub=[27;13];
x0=[5,4.5];
[xmin,fmin]=fmincon(@fun,x0,A,B,[],[],Lb,Ub,@nonlcon);
%@fun是目标函数句柄；Aeq和Beq是等式系数，此处为空；Lb和Ub是变量本身的上下界；
%@nonlcon是非线性约束函数（一个函数不等式）
%把这个背下来！考试的时候help很浪费时间！

function f=fun(x)
f=8*x(1).^2+2*x(1)+2*x(2).^2+10*x(2)+9*x(2).*x(1);

function [c,ceq]=nonlcon(x)
c=5*x(1).^2+2*x(2).^2-2090;
ceq=[];
%或者直接nonlcon=@(x) (5*x(1).^2+2*x(2).^2-2090);
%fun= @(x) (8*x(1).^2+2*x(1)+2*x(2).^2+10*x(2)+9*x(2).*x(1));依此代替两个function
%那么在fmincon的括号中就不用加@了，直接fun和nonlcon即可
```

11.

![](https://feishu.cn/file/NyBBbgYJRoaZqmxY7Wzc52uwnUf)

```MATLAB
function [x0,y0]=myfun11
fun=@(x)x.^2.*exp(-x).*sin(x);
ezplot('x.^2.*exp(-x).*sin(x)',[0,8]);%ezplot会自动选择最合适的范围和视图
[x0,y0]=fminbnd(fun,3,5);%这里的范围自己确定，写0，8最终结果是一样的
%fminbnd的第一个参数必须是函数句柄，因此必须使用@（x）形式
end
```

12

![](https://feishu.cn/file/TBJNb1CovoibpMxRnYvcAGuonnc)

```MATLAB
function y=myfun(x)
for i=1:length(x)%要同时计算各个元素处的函数值，因此需要用到length，遍历每一个x
    if x(i)>=10
        y(i)=8*x(i)^8+3;
    elseif x(i)<8
        y(i)=2*x(i)^2+3;
    else
        y(i)=9*x(i)+3;
    end
end
```

13.

![](https://feishu.cn/file/AFG6bQGTqox0i4xt6jgcL3wynWh)

```MATLAB
function Q=myfun13
fun=@(x)(3*x+2)./(x.^3+2*x+5);
Q=quad(fun,0,3);
end
```

14.

![](https://feishu.cn/file/M7DEbewW8oDe4TxjBVPcmz5qnOf)

```MATLAB
function p=myfun14
for k=1:99999%计算99999次p并在最后取平均值
    X=normrnd(20,1,1,100);%产生100个正态分布X值
    x=rand(1,100);%每个p都要用100对X和Y来计算
    for i=1:100
        if x(i)<0.2
            Y(i)=16;
        elseif x(i)<0.3
            Y(i)=17;
        elseif x(i)<0.6
            Y(i)=18;
        else
            Y(i)=19;
        end%Y由x随机单一产生
    end
    z=X+Y;%上面产出100个Y，与normrnd产生的100个X相对应
    q=find(z<=40);
    p=length(q)/100;
    P(k)=p;
end
p=mean(P);
end
```

15.

![](https://feishu.cn/file/E6zybLwTMoTl3ix5qaCc8WnAnSf)

```MATLAB
function I=myfun15
fun=@(x,y)exp(2*x.^2+3*y.^2);
I=dblquad(fun,0.5,1,0,1);
end
```

16.

![](https://feishu.cn/file/P2w9bZ9S3oj5zux7ZP7ctCY1nid)

```MATLAB
function a=myfun
i=0:0.01:4;
f=@(x)(x.^3+1).*sin(x);
ezplot('(x.^3+1).*sin(x)',0,4);
a=f(i);
end
```

17.

![](https://feishu.cn/file/XrAnbDgYHo3A6fxIZJwcTEBnnRc)

```MATLAB
function [q, r] = myfun17
    xdata = [10.03, 20.04, 30.23, 40.37, 50.16, 60.4, 70.3, 80.66, 90.69, 100.16, 110.94, 121.18, 130.66, 141.23, 150.88, 160.24];
    ydata = [50.44, 82.95, 133.07, 202.76, 286.39, 381.34, 467.36, 540.54, 591.7, 624.28, 647.62, 660.77, 668.06, 672.83, 675.36, 676.82];

    fun = @(c, xdata) c(1) ./ (1 + ((c(1) / c(2)) - 1) * exp(-c(3) * xdata));
    %此处c1c2c3分别对应abc

    q = lsqcurvefit(fun, [1, 1, 1], xdata, ydata);
    %lsqcurvefit(fun, xdata, ydata, p0, lb, ub)，此处[1,1,1]为初始参数猜测，如题干最后一句
    %返回c1，c2，c3的行向量
    s = 150:0.5:190;
    r = fun(q, s);
end

```

18.

![](https://feishu.cn/file/YRIVb5pZBoWq9kxdLoecVrGjnad)

```MATLAB
function r=myfun18
r=[];
for i=3000:10000
    if mod(i^2,324)~=0 && mod(i^2,156)==0%mod功能是取余，&&表示“同时成立时才...”
        r=[r,i];
    end
end
r=sort(r);%递增啦
end
```

19.

![](https://feishu.cn/file/NtGWbe94LorrPEx8dMkc16fEnTf)

```MATLAB
function [x,fval]=myfun
C=[3 -4 2];
A=[1,-1,1;3,2,4;3,2,0];
B=[10;22;10];
lb=[0 0 0];
ub=[];
[x,fval]=linprog(C,A,B,[],[],lb,ub);
end
%linprog挺死板的，就不解释了喵
```

20.

![](https://feishu.cn/file/R7VlbYwzSoi3oRx1J4Ncqw3JnSg)

```MATLAB
function r=myfun20
syms x y z t;%定义符号变量
s=solve(x+y-z+2*t==-3,-x-2*y+z-3*t==1,x+y+z-3*t==-7,2*x+y-3*z+t==4,x,y,z,t);
x=double(s.x);
y=double(s.y);
z=double(s.z);
t=double(s.t);%使用double函数将符号解转换为数值解
r=[x;y;z;t];
end

%更简便的做法
function s=myfun20
A=[1 1 -1 2;-1 -2 1 -3;1 1 1 -3;2 1 -3 1];
B=[-3;1;-7;4];
s=A\B;
end
```

21.

![](https://feishu.cn/file/O6P9bUKpNoGlpqxI36bcLB6JnJg)

```MATLAB
function r=myfun
t=[1.0 6.0 11.0 16.0 21.0 26.0 31.0 36.0];
R=[5.35 10.51 15.64 20.76 25.94 30.08 35.22 40.36];
p=polyfit(t,R,1);%多项式数据拟合使用polyfit，阶数n=1
x=50;
r=polyval(p,x);%polyfit的配套函数，p包含斜率和截距，自动计算
end
```

22.

![](https://feishu.cn/file/DtN1biZbXonfQxxtEowcDvoinqf)

```MATLAB
function y=myfun22
[x,y]=ode23(@fun1,0:0.01:1,1);%1是初始条件，表示x=0时y=1
end
function dfun=fun1(x,y)
dfun=(2/3)*x.*y.^(-2);
end
```

23.

![](https://feishu.cn/file/Ej6MbVuSjooLpDxGd7JcX2HVn2b)

```MATLAB
function xp=myfun23
f=@(x)x.^3+8*x-20;
xp=fzero(f,2);%fzero用于在指定区间寻找函数零点。这里的2是搜索区间的起始点。
end
```

24.

![](https://feishu.cn/file/Jh4PbcMayo1HsexRBbQcTmQ2nAd)

```MATLAB
function z=myfun24
x=-3:0.1:3;
y=-3:0.1:3;
f=@(x,y)x.*y.*exp(sin(x.^2+y.^2));
[X,Y]=meshgrid(x,y);
z=f(X,Y);
end
```

25.

![](https://feishu.cn/file/NRlBbODjRoVD2hxjSbscA5Uan3e)

```MATLAB
function r=myfun
xdata=[1.5 2.1 2.1 3.1 5.2 5.4 5.8 7.1 8.1 8.6 9.5 9.8];
ydata=[9.77186 16.9977 16.6977 36.1556 89.9146 97.0256 109.951 169.57 205.997 230.587 278.855 298.05];
f=@(c,xdata)c(1)*xdata.^2+c(2)*log(xdata);
c=lsqcurvefit(f,[1 1],xdata,ydata);
s=3:0.2:24;
r=f(c,s);
end
%和上面的lsqcurvefit原理相同
```

26.

![](https://feishu.cn/file/O4G7b9HdcoJwFsxApHEcNllPntb)

```MATLAB
function s = myfun26
    p = 1.08; % 定义 p 的值
    s = 0;    % 初始化 s 为 0
    for i = 1:32
        s = s + p^i; % 累积计算 p 的各次幂的和
    end
end
```

27.

![](https://feishu.cn/file/Rv1pbBSEyovkDuxIUyxc230mn6f)

```MATLAB
function p=myfun27
m=[];
for i=2:10
    x(1)=2;
    x(i)=3*x(i-1)+1;
    m=[m,x(i)];
end
p=[2,m];%记得把x1=2放进去哦
end
```

28.

![](https://feishu.cn/file/RlgTbiYqFocp44xOsqScHgepnec)

```MATLAB
function r=myfun
rand('seed',1667)
v=97+fix(25*rand(1,50));
v=char(v);
v(v=='a')='1';
v(v=='h')='2';
v(v=='v')='3';
r=v;
end
```

29.

![](https://feishu.cn/file/QLBSbpnnZoIWhgxzICecaUAHnth)

```MATLAB
function xp=myfun29
xp=fsolve(@myfun,[0 ,0]);
end
function F=myfun(x)
F=[x(1).^2-x(2)-1
    (x(1)-2).^2+(x(2)-0.5).^2-1];
end
```

30.

![](https://feishu.cn/file/NpMWbvFgGoBg5vxMUUJca7B0nxd)

```MATLAB
function r=myfun30
t=[4.13 4.4 4.64 5.25 7.16 7.62 7.63 8.22 8.29 10.3];
R=[163.068 182.55 200.237 248.857 434.249 481.171 485.728 557.479 565.999 841.92 ];
p=polyfit(t,R,2);
r=polyval(p,3:0.5:40);
end
```

### 第二套（port2025）

↑这个是端口2025的解答，老师信息发错了

1.

![](https://feishu.cn/file/V205bu9Osoe5WpxZYEQc3qgdn1R)

```Plain Text
function r=myfun1
r=[];
for a=1:9
    for b=0:9
        for c=0:9
            for d=0:9
                t=a*1000+b*100+c*10+d;
                if t>(4*a+3*b+c)^3
                    r=[r t];
                end
            end
        end
    end
end
end
```

2.

![](https://feishu.cn/file/EqM8bY9z1o90F7xdTAwcEohWngc)

```SQL
function A=myfun2
rand('seed',1787);
A=fix(10*rand(10,10));
A=sum(sum(A~=0));
end
```

3.

![](https://feishu.cn/file/GUUZbmZRxo9U9FxPhTTcXCHEnfb)

```SQL
function A=myfun3
a=1.037;
b=1.098;
c=1.213;
d=1.121;
e=1.17;
n=15;
m=[a b c d e];
A=[];
for i=1:n
    A=[A
       m.^i ];
end
end
```

4.

![](https://feishu.cn/file/DA2vbRZvjopYusxXtFFc6uz4nPf)

```MATLAB
function r=myfun4
rand('seed',59);
v=fix(60*rand(1,50));
r=sum(v(v>=52&v<=56));
end
```

5.

![](https://feishu.cn/file/JVcvbEKDsoJqYqxBoKicYIbTnTe)

```MATLAB
function [ymax,ymean]=myfun5
rand('seed',757);
v=fix(8*rand(1,50));
f=0.5.^(v)+2;
ymax=max(f);
ymean=sum(f)/length(f);%直接mean（f）结果一致
end
```

6.

![](https://feishu.cn/file/OR6ZbCZftoqNjSxfxpMc8Gq9n2c)

```MATLAB
%本题对应testmain
function B=myfun6
rand('seed',2539);
B=fix(20*rand(11,12));
B(:,3)=B(:,3).^2;
temp=B(3,:);
B(3,:)=B(4,:);
B(4,:)=temp;
B(:,12)=B(:,12)+B(:,4);
B(6,:)=0;
end
```

7.myfun7与端口2023题目相同，此处略，请查看上方：）

8.

![](https://feishu.cn/file/GvSObIiIhonpFMxsl4PcGBWlnHe)

```MATLAB
function ff=myfun8
rand('seed',2346);
gg=600;
e=fix(unifrnd(97,123,1,gg));
pp=fix(unifrnd(65,91,1,gg));
p=round(rand(1,gg));%round四舍五入为了0或1
idx=find(p==1);
e(idx)=pp(idx);%在小写序列中对应位置插入大写字母
e=char(e);
e(1:100)=(e(1:100)-32).*(e(1:100)>=97&e(1:100)<=122)+e(1:100).*(e(1:100)<97|e(1:100)>122);
e(101:length(e))=(e(101:length(e))+32).*(e(101:length(e))>=65&e(101:length(e))<=90)+e(101:length(e)).*(e(101:length(e))<65|e(101:length(e))>90);
ff=e;
end

%from @李治霖
function ff=myfun8
rand('seed',2346);
gg=600;
e=fix(unifrnd(97,123,1,gg));
pp=fix(unifrnd(65,91,1,gg));
p=round(rand(1,gg));%round四舍五入为了0或1
idx=find(p==1);
e(idx)=pp(idx);%在小写序列中对应位置插入大写字母
e=char(e);
e(1:100)=upper(e(1:100));
e(101:end)=lower(e(101:end));
ff=e;
end
```

9.

![](https://feishu.cn/file/JpBybvXvEoMTZGx95c5c4hkAnhg)

```MATLAB
function s=myfun9
s=0;
for n=10:200
    if mod(n,4)==0&mod(n,14)==0
        s=s+n^2;
    end
end
end
```

10.

![](https://feishu.cn/file/SewzbBGhYoceB3xSGuncc2Aande)

```MATLAB
function a=myfun
f=@(x)(exp(x)-2*x.^3+1).*sin(x);
ezplot('(exp(x)-2*x.^3+1).*sin(x)',[-5,5]);
v=-5:0.02:5;
a=f(v);
end
```

11.

![](https://feishu.cn/file/G890bBzOGofsh2xrhKkc0GwOnKf)

```MATLAB
function a=myfun
f=@(x)(2*x)./(1+x.^2);
ezplot('(2*x)./(1+x.^2)',[-2,2]);
v=-2:0.01:2;
a=f(v);
end
```

12.

![](https://feishu.cn/file/EphkbNPbEoIQzExootacEF4GnDf)

```MATLAB
function idx=myfun(v)
idx=sort(find(v>=0.85));
end
```

13.

![](https://feishu.cn/file/VblRbkwydo6NvXxHKmOcf32anJc)

```MATLAB
function ff=myfun
rand('seed',2284)
hh=fix(14*rand(1,33));
ff=hh(:,2:8);
end
```

14.

![](https://feishu.cn/file/GUa7bAniXoqmGdxXybBc1IULnXd)

```MATLAB
function s=myfun14
f=@(x,y)exp(sin(x.*y));
i=1:30;
s=sum(f(2.*i,i.^2));
end
```

15.

![](https://feishu.cn/file/Wb4PbnJ5SoIkEUxfoDacqgE7nJh)

```MATLAB
function [maxidx,minidx]=myfun15
rand('seed',1367);
v=round(unifrnd(100,201,1,2000));
vmax=max(v);
vmin=min(v);
maxidx=find(v==vmax);
minidx=find(v==vmin);
maxidx=maxidx(1)
minidx=minidx(1)
end
```

16.

![](https://feishu.cn/file/KqtRbtPDro7LZVxC3NYckw1an8g)

```MATLAB
function [s,m]=myfun16
f=@(x)11*sin(x).*cos(x)+26*exp(-2*x);
v=0:0.2:50;
s=sum(f(v));
m=max(abs(f(v)));
end
```

17.

![](https://feishu.cn/file/IuRAbMIm9oscHox6Xp0cR7LanXe)

```MATLAB
function s=myfun17
s=[];
for abcd=1656:5754
    if mod(abcd.^3,10000)>=2222
        s=[s,abcd];
    end
end
s=sort(s);
end
```

18.

![](https://feishu.cn/file/OFptbUYS2oyGRvxLLPAcyvjmnDf)

```MATLAB
function D=myfun
U=ones(45,15);
A=10.*eye(45,15);
D=U+A;
end
```

19.

![](https://feishu.cn/file/NSMEb1uQAogLa7xF9ZfcIVHHnhe)

```MATLAB
function n=myfun
n=0;
for i=0:500
    for j=0:100
        for k=0:50
            if 0.1*i+0.5*j+k==50
                n=n+1;
            end
        end
    end
end
```

20.

![](https://feishu.cn/file/RiILb8d0nouhH1xmSE1c6p9snGb)

```MATLAB
function  hh=myfun20
c=1.04579;
hh=0;
for i=5:26
    hh=hh+c.^i;
end
end
```

21.

![](https://feishu.cn/file/HT6dbQCc5oVE3fxmgcjcD3OPnDh)

```MATLAB
function q=myfun
dd=[-61 -14 -3 -75 17 -54];
q=dd/97;
end
```

22.

![](https://feishu.cn/file/WSv2bpk6UoGGqVxCjOucEwPAnuc)

```MATLAB
function D=myfun
rand('seed',1377)
M=fix(13*rand(18,40));
D=M(:,5:6);
end
```

23.

![](https://feishu.cn/file/AXS2b7tvooy6DsxWTH1co1plnYj)

```MATLAB
function Z=myfun23
x=-5:0.2:5;
y=-5:0.2:5;
[X,Y]=meshgrid(x,y);
f=@(x,y)(x.^3+2*x.*y+y.^3).*exp(cos(x.*y));
Z=f(X,Y);
end
```

24.

![](https://feishu.cn/file/MD0MbeJdqoFVdaxTZlWcfWnZn0b)

```MATLAB
function  [C,D,E]=myfun
rand('seed',1321)
B1=fix(20*rand(8,8));
B2=fix(20*rand(8,8));
C=B1^2*B2';
D=B1*B2;
E=B1'-B2';
end
```

25.

![](https://feishu.cn/file/GjU8bF1TFozBQ9xzA1Yc1whjnng)

```MATLAB
function a=myfun
rand('seed',1553)
a=char(97+fix(26*rand(1,300)));
a(a>='a' & a<='h')=[];
a=sort(a);
end
```

26.

![](https://feishu.cn/file/Wx5ybwjYmowXsWxpxVRcWtkBnqg)

```MATLAB
function c=myfun
c=linspace(6,50,200);
end
```

27.

![](https://feishu.cn/file/VJfabmmwno8PyOxwpvBcIiIunqe)

```MATLAB
function idx=myfun(v)
fix(10*rand(1,1000));
idx=find(v>=1.5 & v<=2);
end
```

28.

![](https://feishu.cn/file/YQa8bOspsoaneSx6Xl3ccrInnp3)

```MATLAB
function [r1,r2,r3,r4]=myfun
randn('seed',1231)
A=randn(6,4);
r1=mean(A);
r2=var(A);
r3=mean(A(:));
r4=var(A(:));
end
```

29.

![](https://feishu.cn/file/IuCXbPF9Bo0nDux9dpMc0T6Fnvf)

```MATLAB
function m=myfun29
m=[];
for i=2:20
    x(1)=1;
    x(i)=1./((1+i).*x(i-1));
    m=[m,x(i)];
end
m=[1,m];
end
```

30.

![](https://feishu.cn/file/YpT6bNr5zoSiXAxN4azcsBXqnGb)

```MATLAB
function s=myfun
s=0;
for i=100:600
    if (mod(i,6)==0 || mod(i,14)==0) && mod(i,34)~=0
        s=s+i;
    end
end
end
```

31.

![](https://feishu.cn/file/XU6jb1qABocbV8xZV7Ycp8pDnld)

```MATLAB
function y=myfun(x)
for i=1:length(x)
    if x(i)>=5
        y(i)=3*x(i).^2+8;
    elseif x(i)>=3
            y(i)=4*x(i)+6;
    else
        y(i)=4*x(i).^2+7;
    end
end
end
```

32.

![](https://feishu.cn/file/IGHWbmz1coK00xxfhs5cf9kznag)

```MATLAB
function r=myfun
rand('seed',2162)
d=97+fix(20*rand(1,31000));
d=char(d);
r=[];
for i=1:31000
    if d(i)=='d' && d(i+1)=='b'
        r=[r,i];
    end
end
end
```

33.

![](https://feishu.cn/file/EmXbbMq1co0gczxfNg4c3ZGPnvb)

```MATLAB
function r=myfun
x=linspace(0,2*pi,100);
f=@(x)(2+(4*cos(x))./(1+x.^2)).*exp(x);
r=sort(f(x));
end
```
