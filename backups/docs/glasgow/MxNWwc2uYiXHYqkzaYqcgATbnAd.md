---
title: tutorial_UESTC3036
id: MxNWwc2uYiXHYqkzaYqcgATbnAd
college: glasgow
collegeName: 格拉斯哥
wikiUrl: "https://my.feishu.cn/wiki/MxNWwc2uYiXHYqkzaYqcgATbnAd"
objToken: RYgjdZeetoCpAgxp2rCc91DWnYe
objType: docx
source: catalog
---

> 🏕️ 原文地址：https://zhangjiayuan.me/tutorial_UESTC3036/  -  Written by [Arnold](https://zhangjiayuan.me) 张家源

# **前言**

同学们好，这是针对UESTC3036课程（AI&ML）的tutorial。在这个tutorial里，我们会带着同学们安装Lab3和Lab4所需的编程工具。

在开始之前，请先阅读以下内容，选择最适合你的安装方式：

## **路线一：简单直接（推荐给希望快速上手的同学们）**

\- **特点**：安装简单，全局只有一个 Python 环境。适合课程任务不复杂，不想折腾环境的同学。

\- **缺点**：如果未来需要做不同的项目，或者库版本冲突，管理起来会比较麻烦。

## **路线二：专业高效（推荐给希望深入学习的同学）**

\- **特点**：使用 Anaconda 创建独立的虚拟环境，为每个项目提供干净、隔离的空间，彻底解决依赖冲突。配合 VSCode 获得最好的编写和调试体验。

\- **缺点**：初始设置稍复杂，需要理解"环境"的概念。

## **选择建议**

如果你不确定该选哪个，**我们推荐你先选择路线一**。万事开头难，没必要上来就对自己严格要求，路线二也并不一定让Lab的内容做起来更简单。如果同学们在之后的学习过程中发现遇到了环境问题，或者受不了简单的GUI带来的折磨，可以再选择路线二。

\> 💡 提示：两条路线**并不互斥**，你当然可以选择先走路线一，然后再走路线二。

Written by [Arnold](https://zhangjiayuan.me)

# **Python and Jupyter Notebook 安装指南**

**前言：** 在实验3和4中，我们将使用 Python 语言和 Jupyter Notebook 工具。这个教程会手把手带你安装 Python 和 Jupyter Notebook。（本指南目前主要针对 Windows 电脑）

## **1. Python 安装**

### **a. 下载安装包**

从 Python 官网下载最新的 Windows 安装包：

[https://www.python.org/downloads/windows/](https://www.python.org/downloads/windows/)

![](https://feishu.cn/file/Nb6DbYny7otJLcxOF7Tc7p3Hnnc)

### **b. 运行安装程序**

双击下载的安装文件。在安装界面上，请务必勾选以下两个选项：

1. `Use admin privileges when installing py.exe` （为安装程序授予管理员权限）

2.  \`Add python.exe to PATH\` (**重要：** 将 Python 添加到系统路径。这是什么？请看文末拓展A）

然后点击 `Install Now`。

![](https://feishu.cn/file/T92EboFNEoKW13xfDJrctXNfn5f)

### **c. 禁用路径长度限制**

安装成功后，会看到一个提示界面，选择 `Disable path length limit`（禁用路径长度限制。为什么要这么做？请看文末拓展B）。

### **d. 验证安装**

打开终端（Command Prompt），输入命令 `python --version`。如果安装成功，终端会显示安装的 Python 版本号（例如 `Python 3.13.0`）。

**或者**，输入命令 \`python\` 会进入 Python 的交互模式（命令行提示符会变成 \`>>>\`）。输入 \`exit()\` 并按回车可以退出该模式。

![](https://feishu.cn/file/Kn1Vb9T9YoAGExxbvyAcJZ6Vnwf)

## **2. Jupyter Notebook 安装**

### **a. 安装 Notebook**

打开终端，输入命令 `pip install notebook`。（这个命令什么意思？请看文末拓展C）。

### **b. 启动 Notebook**

等待下载安装完成。安装完成后在终端输入 `jupyter notebook`。

这个命令会启动 Jupyter Notebook 服务，并自动在你的默认浏览器中打开其界面。此时，浏览器中显示的是你**启动终端时所在的那个目录**的文件列表（图中例子是在C盘用户目录下，但实际路径取决于你在哪里执行的命令）。

你可以在当前目录下创建一个新文件夹来存放实验文件。在文件列表空白处右键即可创建新文件夹，然后双击进入。

**重要：** 运行 Jupyter Notebook 的那个终端窗口必须保持打开状态，它是 Jupyter 的服务器。关闭该终端窗口会同时关闭 Jupyter 服务。

![](https://feishu.cn/file/BKkBbEOqtoVfG5xfycqcxUiVn5f)

### **c. 创建 Notebook**

进入文件夹后，点击右上角的 `New` 按钮，选择 `Python 3 (ipykernel)` 来创建一个新的 Jupyter Notebook 文件。（什么是 kernel？请看文末拓展D）

![](https://feishu.cn/file/WqkIbkTaFochm0xT8vDcjtNXnab)

### **d. 完成！**

好了！你已经成功搭建好了 Jupyter Notebook！运行一个简单程序试试看吧！

```Python
print('Hello World!')

x=3
x+=3
print(x)
```

![](https://feishu.cn/file/Rta5by2YOoPB5GxIYGfckPoun9g)

## **3. NumPy 库安装**

Python 本身功能强大，但它的更多能力来自于丰富的第三方库（也称为“包”），这些库需要额外安装。在 Lab 3 和 4 中，我们会用到 `numpy` 库。

### **a. 安装 NumPy**

打开终端（**一个新的终端窗口，或者已经关闭了Jupyter的终端**），输入命令 \`pip install numpy\`。

### **b. 使用 NumPy**

等待安装完毕。安装后，**如果 Jupyter Notebook 已经在运行，你需要重启它的内核（Kernel -> Restart）或完全退出 Jupyter 后重新启动**，才能识别新安装的库。

在 Jupyter Notebook 的单元格中，输入 \`import numpy\` 来引用这个库。NumPy 是 **Numeric Python** 的缩写，它可以帮助我们快速地进行数学运算。

### **c. 试试看！**

我们来试试吧！在单元格中输入以下代码，然后按 `Shift + Enter` 运行

```Python
import numpy #引用numpy库
x = numpy.array([[1,2,3],[4,5,6],[7,8,9]]) # define a matrix
print(x)

y = x - 1 # minus 1 to all elements in this matrix
print(y)

x_dot_y = numpy.matmul(x, y) # do dot multiplication
print(x_dot_y)
```

![](https://feishu.cn/file/SAoNbAl4PoI4fwxuw64cse9NnOU)

## **拓展阅读**

### **拓展A：什么是 PATH？为什么要勾选？**

PATH 可以理解为电脑的“程序通讯录”或“地址簿”。当我们不将 `python.exe` 加入 PATH 时，电脑就不知道去哪个文件夹找这个程序。当你在终端输入 `python` 时，电脑就会报错“找不到命令”。将它加入 PATH，就相当于把 Python 的地址告诉了电脑，这样你在终端的任何位置都能快速找到并运行它。

### **拓展B：为什么选择 disable path length limit？**

老版本的 Windows 系统有一个限制：文件或文件夹的完整路径长度不能超过 260 个字符。在编程时，我们很容易创建出深层嵌套的文件夹（例如一些库的依赖文件），这可能会导致一些意想不到的 `FilePathTooLongException` 错误。选择禁用此限制可以一劳永逸地避免这类问题，是一个安全且推荐的操作。

### **拓展C：\`pip install notebook\` 命令什么意思？**

`pip` 是 Python 的**包管理器** (Package Manager)，你可以把它理解为一个“软件库”或“应用商店”。它的主要任务是从网上（主要是 PyPI，Python Package Index）下载、安装和管理第三方库（Package）。\`pip install notebook\` 的意思就是：指挥 \`pip\` 这个工具，去软件库中找到名为 \`notebook\` 的软件包，并把它下载和安装到你的电脑上。

### **拓展D：什么是 Kernel？**

**内核 (Kernel)** 是 Jupyter Notebook 背后真正运行代码的“引擎”或“大脑”。

\-   **前端 (Frontend):** 你看到的浏览器界面，负责显示代码和结果，并接收你的输入。

\-   **内核 (Kernel):** 负责接收前端的代码，执行计算，并将结果返回给前端显示。

选择不同的内核（如 Python、R、Julia）就意味着用不同的编程语言来解释和执行单元格中的代码。我们选择 `Python 3 (ipykernel)`，就是告诉 Jupyter 使用 Python 来作为执行引擎。

# **Anaconda and VSCode 安装指南**

**前言**: 欢迎来到可选进阶教程部分。本节将介绍两款功能更强大、也更实用的工具：**Anaconda 环境管理器**和 **VSCode 集成开发环境**。虽然它们的初始设置稍复杂，但能极大地提升你的开发效率和管理能力。本节分为两部分：

\-   **Anaconda 部分**：介绍如何使用 Conda 环境管理器来创建和管理独立的项目环境。

\-   **VSCode 部分**：介绍如何在 VSCode IDE 中运行和调试 Jupyter Notebook。

## **1. Anaconda Tutorial**

Anaconda 是一个专为 Python 和数据科学打造的强大平台，其核心是 **Conda** 环境与包管理系统。Python 的强大离不开丰富的第三方库，但由于这些库由不同的团队独立维护，它们之间的版本依赖往往错综复杂。例如，特定版本的 PyTorch 可能依赖特定版本的 NumPy。若将这些版本不兼容的库安装在同一环境中，极易引发难以调试的依赖冲突和运行时错误。

Anaconda 通过**虚拟环境**解决了这一问题。你可以为每个项目创建一个个完全隔离的独立环境，每个环境都拥有自己独立的 Python 解释器、包安装目录和依赖库集合。环境之间互不干扰。例如，你可以为数据可视化项目创建一个包含 Matplotlib 和 Seaborn 的环境，同时为深度学习项目创建另一个仅安装 PyTorch 的干净环境。这种方式既确保了每个项目依赖项的精确性和纯净性，也从根本上杜绝了项目之间的环境冲突。

### **a. 安装 Anaconda**

1. 访问 Anaconda 官方下载页面：[https://www.anaconda.com/download/success](https://www.anaconda.com/download/success)
2. 下载并运行适用于你操作系统的安装程序。
3.   在安装过程的 **“Advanced Options”** 步骤中，**建议只勾选最后一项**：\`Clear the package cache upon completion\`（安装完成后清除包缓存）。这可以帮助节省磁盘空间。

![](https://feishu.cn/file/NQS8b6zlcoPbWxxFehVc7iCanXd)

### **b. 创建环境**

1.  Anaconda 安装完成后，通过开始菜单打开 **\*\*\`Anaconda Prompt\`\*\***。这是一个专为 Conda 配置的命令行工具。

![](https://feishu.cn/file/Z90obaspEou6Qcx8Zovc3ahZnVb)

1. 在 `Anaconda Prompt` 中，直接输入以下命令：

```Plain Text
conda init
```

命令会**自动检测**你的系统设置并完成初始化。完成后，**关闭你当前打开的所有终端窗口**（包括这个 Anaconda Prompt）。

1. 在 `Anaconda Prompt` 中，使用以下命令创建新环境：

```Plain Text
conda create --name your_env_name
```

1. 请将 your_env_name 替换为你喜欢的任意环境名称（例如：conda create --name arnold）。
2. 当提示 Proceed ([y]/n)? 时，输入 y 并按回车确认。
3. 恭喜！至此你已成功创建了一个全新的隔离环境。

### **c. 在环境中安装 Python 和所需库**

首先，必须激活你的新环境，否则后续安装的包将会被安装到默认的 (base) 环境中，从而失去使用独立环境的意义。

使用以下命令激活环境：

```Plain Text
conda activate your_env_name
```

激活后，请注意观察命令行提示符的开头，此时应显示你当前所在环境的名称（在本教程示例中为 (arnold)）。

![](https://feishu.cn/file/EAN0b8xvgoQDABx69B4cvxN6nte)

新创建的环境初始为空。接下来，为你的项目安装特定版本的 Python：

```Plain Text
conda install python
```

你也可以通过 `conda install python=3.11` 这样的命令来安装指定版本（将 3.11 替换为你需要的版本号）。

Python 安装完成后，你就可以像之前一样，使用 \`pip install [package_name]\` 在该环境中安装项目所需的所有第三方库了。所有这些库都将被隔离在此环境内部。**请注意：**即使同学们之前安装过python，我们仍然需要再次在新的环境中安装，因为新创建环境之后这个环境中是什么都没有的。

**请安装 Jupyter Notebook：**

```Plain Text
pip install notebook
```

## **2. VSCode Tutorial**

还记得IP课程用到的Dev C++吗？Visual Studio Code (VSCode) 比他强百倍。对于 Python 和 Jupyter Notebook 开发而言，VSCode 提供了出色的编辑、运行和调试体验，能够在一个统一的界面中高效地管理你的代码、环境和项目。

### **a. 安装 VSCode 和 Python 扩展**

1. **下载并安装 VSCode**:

    访问 [VSCode 官方网站](https://code.visualstudio.com/)，下载并安装适用于你操作系统的版本。

1. **安装 Python 和 Jupyter 扩展**:

    \-   启动 VSCode。

    \-   点击左侧活动栏中的 **扩展** 图标 打开扩展视图。

    \-   在搜索框中输入 `Python`。

    \-   找到 **Python** 扩展，点击 **Install** 按钮。

    \-   同样方式，安装 **Jupyter**。

![](https://feishu.cn/file/Xhk6bcxOloYOk4xVPBVcj0VLnne)

### **b. 在vscode中使用Jupyter notebook**

为了让 VSCode 正确使用你创建的 Anaconda 环境，你需要为其设置正确的 Python 解释器。

1. 创建新的jupyter notebook文件（文件名以.ipynb结尾）。
2. 点击右上角\`Select Kernel\`，然后点击\`Select Python Environment\`，选择我们刚创建好的环境。我们可以看到，使用Anaconda创建的环境会被标注为\`Conda Env\`，而如果不使用Anaconda，而是直接安装python和库的话，会被标注为\`Global Env\`。如果大家跟着基础教程走，而没有安装Anaconda，则选择\`Global Env\`。**注：**Kernel 就是运行代码的引擎，这里我们要选择刚刚在 Anaconda 里创建好的那个环境作为引擎。

![](https://feishu.cn/file/UonqbDfEKoxe1kxAxWmcUBIVnic)

![](https://feishu.cn/file/X27ubNZ32o4HNnxWstXc9Ebancd)

1. 选择完Kernel之后，Jupyter就知道你在写的是Python语言了，语法高亮就会显示出来了。
2. 现在，你就可以在代码单元（Cell）中编写代码了。将光标置于某个 Cell 中，点击左侧的 **运行** 三角图标。运行结果会直接显示在 Cell 下方。

![](https://feishu.cn/file/PO3Ab6U3jomgLLxHyMicnHwNnJh)

# **拓展阅读**

授人以鱼不如授人以渔，计算机科学这个领域有着极为丰富的开源资料，善用这些资源本身就是一项无价的技能。为辅助大家深入学习，我整理了一些与本实验相关且有用的资料:

1. [K-nearest neighbors, Clearly Explained](https://www.youtube.com/watch?v=HVXime0nQeI)
2. [Support Vector Machines](https://www.youtube.com/watch?v=efR1C6CvhmE&t=41s)
3. [Support Vector Machines Advance (Stanford CS229)](https://www.youtube.com/watch?v=lDwow4aOrtg&list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU&index=6)
4. [Get GitHub Copilot for free](https://www.youtube.com/watch?v=LVe4JwL6C9w)
5. [Use GitHub Copilot in VSCode](https://www.youtube.com/watch?v=vdBxfFVXnc0)
6. [Many educational materials for Computer Science](https://csdiy.wiki)

如果你对这个tutorial有任何意见或者建议，亦或者你想要为维护这个tutorial做出贡献，我们都非常的欢迎。请联系[xm24@uestc.edu.cn](mailto:xm24@uestc.edu.cn)或者[jiayuan.zhang@std.uestc.edu.cn](mailto:jiayuan.zhang@std.uestc.edu.cn)。

> 🏕️ 原文地址：https://zhangjiayuan.me/tutorial_UESTC3036/
