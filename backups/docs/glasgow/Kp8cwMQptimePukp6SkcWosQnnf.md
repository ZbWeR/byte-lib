---
title: Micro and Nano Tech
id: Kp8cwMQptimePukp6SkcWosQnnf
college: glasgow
collegeName: 格拉斯哥
wikiUrl: "https://my.feishu.cn/wiki/Kp8cwMQptimePukp6SkcWosQnnf"
objToken: KUh7dadm0oaD0px1v4WcZzRhnad
objType: docx
source: catalog
---

1. Nano tech

   - Nanotechnology

     - The application of nano-scale materials / devices and nano processing technologies in design, fabrication and operation of electronic devices and systems
   - Lithography

     - Define:the process that defines and transfers a pattern onto a thin film layer on the wafer
     - Type

       - Photolithography
       - E-beam lithography
       - Nanoimprint lithography
2. Photolithography

   - Define:a light source is typically used to transfer an image from a patterned mask to a photosensitive layer (photoresist or resist) on a substrate or another thin film.
   - Process Flow

     - Schematic

     ![](https://feishu.cn/file/Xwqxb7gCGoYCQdxUlaEcYhlVn8b)

     ![](https://feishu.cn/file/ViPGbj5ljoJVZ7xOFgkcH9CQnOd)

     - Surface preparation

       - Wafer Cleaning

         - Typical contaminants

           - dust from scribing or cleaving切割 (minimized by laser scribing)
           - atmospheric dust (minimized by good clean room practice)
           - abrasive particles 研磨颗粒(from lapping or CMP)
           - lint from wipers (minimized by using lint-free wipers)
           - photoresist residue from previous photolithography (minimized by performing oxygen plasma ashing)
           - bacteria (minimized by good DI water system)
           - films from other sources:

             - solvent residue
             - H2O residue
             - photoresist or developer residue
             - oil
             - silicone
         - Cleaning Ways

           - 高压氮气吹扫
           - 湿法化学清洗
           - 转动刷洗
           - 高压水喷洗
           - Standard degrease（标准脱脂）

             - 2-5 min. soak in acetone with ultrasonic agitation用超声波搅拌在丙酮中浸泡2-5min
             - 2-5 min. soak in methanol with ultrasonic agitation用超声波搅拌在甲醇中浸泡2-5min
             - 2-5 min. soak in DI H2O with ultrasonic agitation用超声波搅拌，在DI H2O中浸泡2-5min
             - 30 sec. rinse under free flowing DI H2O 30秒，在自由流动的DI H2O下冲洗
             - spin rinse dry for wafers; N2 blow off dry for tools and chucks旋洗干燥硅片; N2吹干工具和卡
             - For particularly troublesome grease, oil, or wax stains:

               - Start with 2-5 min. soak in 1,1,1-trichloroethane (TCA) or trichloroethylene (TCE) with ultrasonic agitation prior to acetone

                 - Hazards

                   - TCE is carcinogenic; 1,1,1-TCA is less so acetone is flammable
                   - methanol is toxic by skin adsorption
           - RCA clean:use for new silicon wafers out of the box

             - 1. APW: NH4OH (1) + H2O2 (3) + H2O (15) @ 70°C for 15 min.
             - 2. DI H2 O rinse for 5 min.
             - 3. 10:1 BOE for 1 min.
             - 4. DI H2O rinse for 5 min.
             - 5. HPW: HCl (1) + H2O2 (3) + H2O (15) @ 70°C for 15 min.
             - 6. DI H2O rinse for 5 min.
             - 7. Spin & rinse dry
       - Wafer Baking

         - After the wafer is cleaned (rinsed冲洗/dried) and prior to applying a primer (HMDS), water molecules present on the wafer surface must be removed.
         - Way:

           - heat the wafer to 100° C, the boiling point of water.
           - 15 minutes in 80-90°C convection oven
         - Place :

           - 1.in a small vacuum chamber
           - 2.on a hot plate
         - 保持hydrophobic方法

           - 保持室内湿度<50%，尽可能快涂胶
           - 存储在用干燥且干净的氮气净化过的干燥器中
       - Wafer Priming

         - Adhesion promoters are used to assist resist coating.
         - Resist adhesion factors

           - – moisture content on surface
           - – wetting characteristics of resist
           - – type of primer
           - – delay in exposure and prebake
           - – resist chemistry
           - – surface smoothness
           - – stress from coating process
           - – surface contamination
         - Wafer Primers

           - For Si

             - primers form bonds with surface and produce a polar (electrostatic) surface
             - most are based upon siloxane linkages (Si-O-Si)

               - HMDS:1,1,1,3,3,3-hexamethyldisilazane, (CH3 )3 SiNHSi(CH3 )3
               - TCPS:trichlorophenylsilane, C6 H5 SiCl3
               - BSA:bistrimethylsilylacetamide, (CH3 )3 SiNCH3 COSi(CH3 )3
           - For GaAs

             - GaAs already has a polar surface

               - monazoline C
               - trichlorobenzene 三氯苯
               - xylene 二甲苯
       - Wafer Cooling

         - After the wafer is primed, it is cooled to room temperature (sometimes using a chill plate). This brings the wafer to the same temperature as the resist for the subsequent resist dispense step.(时间不能过长)
     - Resist coating

       - Photoresist

         - type

           - Positive: Originally insoluble, exposure makes it soluble. (见光溶) 对T敏感
           - Negative: Originally soluble, exposure makes it insoluble.（见光不溶）更难去除，在黄光下生产
           - Comparison

           ![](https://feishu.cn/file/HlB3bAlHJoxr33xUp37cIKYZnmb)

           ![](https://feishu.cn/file/DTbtbmQFSoE1tzx4tG0cfKw0nQf)

           - LOR(not an imaging resist)

             - based on polydimethylglutarimide(PMGI) rather than light sensitive polymer(不会与光刻胶混合)
             - used in combination with positive resist to create undercut profile for clean lift-off.
             - Bi-layer resist structure is used to create an undercut profile

             ![](https://feishu.cn/file/KO99bAyakoZZn7xycysc1Nt1nIg)

             - Application

             ![](https://feishu.cn/file/A1wSbl2I3oYLaXxJOq7ciPcinwb)
         - Property

           - Contrast

             - The Larger the resist contrast, the steeper the resist profile

             ![](https://feishu.cn/file/NVEIbx6ptod2BpxzOONcqgwMn2g)
       - Wafer Spinning

         - Wafer is held on a spinner chuck by vacuum and resist is coated to uniform thickness by spin coating.

         ![](https://feishu.cn/file/DiVXbEZ7xoZAK4xNEGZccVxNnUh)

         - Steps

           - Wafer is held onto the chuck using vacuum pump
           - Dispence Resist that covers 2/3 of the wafer surface area
           - Usually start by slow spin to distribute the resist evenly (500 rpm)
           - Followed by Faster Spin (3000 –5000 rpm)  for 15-30s

           ![](https://feishu.cn/file/Q3qmbXDr7oHZdexDnnVc99JyniE)
         - Resist thickness is set by

           - primarily resist viscosity
           - secondarily spinner rotational speed
           -  given by t=kp^2/w^(1/2)

             - k = spinner constant, typically 80-100
             - p = resist solids content in percent
             - w = spinner rotational speed in rpm/1000
           - Most resist thicknesses are 1-2 μm for commercial Si processes.
         - Stages of Resist Coating

         ![](https://feishu.cn/file/VqSfbzwWkoUTu6xqVOycjLZUnic)

         - Spinning Artifacts

           - Striations

             - \~ 30 nm variations in resist thickness due to non-uniform drying of solvent during spin coating
             - \~ 80-100 mm periodicity, radially out from center of wafer
           - Edge Bead

             - – residual ridge in resist at edge of wafer
             - – can be up to 20-30 times the nominal thickness of the resist
             - – radius on wafer edge greatly reduces the edge bead height
             - – non-circular wafers greatly increase the edge bead height
             - – edge bead removers are solvents that are spun on after resist coating and which partially dissolve away the edge bead

             ![](https://feishu.cn/file/JEQHb1fsFo3F01xnf7mcocAlnoy)
           - Streaks

             - radial patterns caused by hard particles whose diameter are greater than the resist thickness
     - Pre-baking/Soft-baking

       - Used to evaporate the coating solvent and to densify the resist after spin coating

         - used to remove the residual solvents of the photoresist.（蒸发掉光刻胶的一部分溶剂）

           - –Improves adhesion
           - –Improves uniformity
           - –Improves etch resistance
           - –Improves linewidth control
           - –Optimizes light absorbance characteristics of photoresist
           - –Densifies photoresist
       - Typical thermal cycles

         - 90-100°C for 20 min. in a convection oven
         - 75-85°C for 45 sec. on a hot plate
         - Commercially, microwave heating or IR lamps are also used in production lines
       - A narrow time-temperature window is needed to achieve proper linewidth control.
       - The thickness of the resist is usually decreased by 25 % during prebake for both positive and negative resists.
       - Less prebake increases the development rate:

       ![](https://feishu.cn/file/WnP6bPqXPovLdXxweU6cmldjnvg)

       - 软烘焙方法很多，主要由热传递3种方式与设备组合

       ![](https://feishu.cn/file/W4Tgb0A6SoBlk3x3lQEc7WaXnZe)

       - 热传递

         - Convection对流（ovens对流烘箱）

           - Solvent at surface of resist is evaporated first, which can cause resist to develop impermeable skin, trapping the remaining solvent inside
           - Heating must go slow to avoid solvent burst effects（结壳效应）

           ![](https://feishu.cn/file/TaCtbSq2moHon0x1Tx3cowxAn8f)
         - Conduction传导（hot plate热板）

           - Need an extremely smooth surface for good thermal contact and heating uniformity
           - Temperature rise starts at bottom of wafer and works upward, more thoroughly evaporating the coating solvent
           - Generally much faster, more controllable, and more suitable for automation（does not trap solvent like convection oven baking.）

           ![](https://feishu.cn/file/F2wubgb9goLwU9xETDwcRoH3nMh)
         - Radiation辐射（微波或红外）

           - 更快、均匀、不结壳
           - 由内至外
       - 设备

         - 移动带式
         - 烘箱
     - Alignment and Exposure

       - Alignment

         - Types

           - Top side alignment (front to front alignment)

             - A new lithographic pattern is aligned and printed on the same side of existing pattern.

             ![](https://feishu.cn/file/UZ1lbMdoRoY5kHxYaAhcglfHnae)
           - Bottom side alignment (back to front alignment)

             - A new lithographic pattern is aligned and printed on different side of existing pattern.

             ![](https://feishu.cn/file/EpmLbV1nRote4jxPfCJccEfBn0b)
         - Misaligned

           - Type of misaligned

             - x-y方向位置错误
             - 转动
             - 伸入/伸出
           - Reason of misaligned

             - Equipment issue: Lens aberration, wafer chuck irregularities, thermal expansions, etc.  all introduce alignment errors.
             - Design issue: careful design to prevent the failure caused by misalignment. e.g. overlaps and spacing that structures need for device to operate.

               - 经验方法：对具有微米/亚微米特征图形尺寸的电路，必须满足最小特征图形尺寸1/3的套准误差
         - Aligner

           - Tpyes

           ![](https://feishu.cn/file/OuMabNJkSoRhF3x1rwxc22l1nbc)

           - For simple contact, proximity, and projection systems, the mask is the same size and scale as the printed wafer pattern. I.e. the reproduction ratio is 1:1.
           - Projection systems give the ability to change the reproduction ratio. Going to 10:1 reduction allows larger size patterns on the mask, which is more robust to mask defects.
           - Mask size can get unwieldy for large wafers.
           - Most wafers contain an array of the same pattern, so only one cell of the array is needed on the mask. This system is called Direct Step on Wafer (DSW). These machines are also called “Steppers”. e.g. GCA-4800 (original machine)

             - Advantages: only 1 cell of wafer is needed
             - Disadvantage: the 1 cell of the wafer on the mask must be perfect-- absolutely no defects, since it gets used for all die.
           - Higher end research systems go one step further and use Direct Write on Wafer (DWW) exposure systems. \*No mask is needed

             - Excimer lasers for geometries down to 1-2 mm
             - Electron beams for geometries down to 0.1-0.2 mm
             - Focused ion beams for geometries down to 0.05-0.1 mm
         - Photomasks

           - Definition:Master patterns which are transferred to wafers

             - A photolithography mask is an opaque plate or film with transparent areas that allow light to shine through in a defined pattern.
             - commonly used in photolithography processes but is also used in many other applications by a wide range of industries and technologies.
             - Different kinds of masks exists for different applications namely based on the resolution needed.
           - Dimensions

             - – 4” x 4” x 0.060” for 3-inch wafers
             - – 5” x 5” x 0.060” for 4-inch wafers
           - Polarity

             - – “light-field” = mostly clear, drawn feature = opaque
             - – “dark-field” = mostly opaque, drawn feature = clear

             ![](https://feishu.cn/file/KZGPb5pPHoN94SxZez6cCtpWnwf)
           - Types

             - Photolithography Masks

               - Plastic Mask

                 - properties

                 ![](https://feishu.cn/file/XDgsb9WJroMuOGxVflIcHEfDnib)

                 - Low price
                 - Low resolution (> 6µm)
                 - Weak stability
                 - Easy to handle
                 - Wavelength > 350 nm
               - Glass Mask(Soda lime碱石灰)

                 - properties

                 ![](https://feishu.cn/file/ElVGbvqQaoBbXbxt5pJcvj80nrY)

                 - Good price/quality ratio
                 - High resolution (>=2µm)
                 - Stable
                 - Easy to clean but can break
                 - Wavelength > 350nm
               - Quartz Mask

                 - properties

                 ![](https://feishu.cn/file/MITGbIhIAoIE9TxWTYucklJsnXc)

                 - Quite expensive
                 - High resolution (>=2µm)
                 - Very stable
                 - Easy to clean but can break
                 - Wavelength > 180nm
               - Photolithography mask are most commonly made using Quartz which is silicon dioxide SiO2, (also known as silica) covered with patterned chromium layer.

               ![](https://feishu.cn/file/LeM2b8AU1oWtx0xZrZqcNxuoncg)
             - Electron-beam Lithography Mask

               - basically a CAD design file most commonly GDSII format. Other formats include OASIS.
             - Nano Imprint Lithography Mask

               - a patterned silicon wafer

               ![](https://feishu.cn/file/IktMblNr3oRtLUxBGmRcyItWnHg)

               - a mold using SiO2

               ![](https://feishu.cn/file/CqEDbSbrhoha0uxCw7VcCTX6nOf)
           - Design Steps

             - process

             ![](https://feishu.cn/file/BRoKbCN3hornikxykP5ccKYPnne)

             - important parameters

               - Power handling capability
               - Breakdown voltage
               - Thermal dissipation
             - CAD tools

               - L-Edit
               - AutoCAD
               - KLayout
               - LayoutEditor
         - Mask to Wafer Alignment

           - 3 degrees of freedom between mask and wafer: (x,y,θ)
           - Use alignment marks on mask and wafer to register patterns prior to exposure

           ![](https://feishu.cn/file/P5AVbMiVyobXgfxMLd8cnb8Mnob)

           - Modern process lines (steppers) use automatic pattern recognition and alignment systems.

             - Usually takes 1-5 seconds to align and expose on a modern stepper.
             - Human operators usually take 30-45 seconds with well-designed alignment marks.
           - Normally requires at least two alignment mark sets on opposite sides of wafer or stepped region
           - Use a split-field microscope to make alignment easier:

           ![](https://feishu.cn/file/QvfGbEkHuoPE3Ax812Oc0wtmnRg)

           - Visual alignment:

             - – Process of getting wafer coarsely centered under mask
             - – All that is needed for the first mask of the set, since no patterns on the wafer exist yet
             - – Accomplished by special windows on a dark field mask

             ![](https://feishu.cn/file/QS1ibW63nogqinxqM9icS094nph)
           - Oriel Alignment Fixture

           ![](https://feishu.cn/file/WLzPbLHaQoSsqExi56Hc3k6Fncg)
       - Exposure

         - Definition: Subjecting a sensitive material (photoresist) to light or other radiant energy (such as Deep UV (Ultraviolet), Near UV or x-ray).
         - 目标：减少衍射
         - 方法

           - 使用狭波/单一波长曝光光源
           - 准平行光
           - 严控光源和物体距离
         - 曝光光源

           - 种类

           ![](https://feishu.cn/file/YPPybnZEuo3CbgxeLdOcpJ4pnXf)
         - Exposure tool: MA6 mask aligner

           - Sturcture

           ![](https://feishu.cn/file/HSXKb6boXognouxLykucXcWunwb)

           - Light Source:Hg arc lamp at wavelength of  365 nm (i-line)

           ![](https://feishu.cn/file/PrqXbBh4UoXGdXxPn0QcNPL8nXe)

           - Working Mode

             - Proximity

               - A preselected gap is programmed between mask and substrate.
               - The damage of mask is reduced, but resolution is reduced too.
               - Resolution is 2.5 µm.
             - Soft contact

               - A slight mechanical pressure is used to produce contact between mask and substrate.
               - Resolution is 2 µm.
             - Hard contact

               - Similar to soft contact with additional force applied to the substrate. Resolution is improved.
               - Resolution is 1 µm.
             - Vacuum contact

               - The contact between mask and substrate is optimized by evacuating the gap.
               - This mode performs the highest resolution level. Resolution is 0.7 µm.
             - Comparison

             ![](https://feishu.cn/file/ACkQb51MmomyyXxfGhKckS0hnxb)
           - Capaility

             - TSA(top side alignment):alignment error down to 0.5 µm
             - BSA(bottom side alignment):alignment error down to 1 µm

             ![](https://feishu.cn/file/SDqKbB0Hkoe34sxEPrhcSZkJnfg)
     - Softbake(Optional,看具体制备器件)
     - Development

       - Wet Development

         - 沉浸式显影
         - 喷雾式显影
         - 混凝式显影
       - Dry Development/Plasma Development
       - Developer concentration and selectivity

         - Development rate: dissolution rate of exposed resist
         - Dark erosion rate:  dissolution rate of unexposed resist in the developer
       - Photoresist Profile

         - Type

         ![](https://feishu.cn/file/CYIubnWX5onxYkxrP10cQ5Yhnaf)

         - Undercut/ Lift-off Profile

         ![](https://feishu.cn/file/Em93bM5jho55r0xWCF9cDgTxn0w)

         ![](https://feishu.cn/file/NdebbbkuvoxVDZxxs2PclXi3nCh)

         - Overcut Profile

         ![](https://feishu.cn/file/AqLtbjsjDoGVA0xXmh3cEvpinuc)

         - Vertical Profile
     - DI Rinse（去离子水冲洗）

       - 目的：用于去除在显影步骤后可能残留在样品表面的显影剂等化学物质。去离子水的使用是为了防止在冲洗过程中引入任何可能对样品造成污染的离子或杂质。
     - Nitrogen Dry（氮气干燥）

       - 目的：使用氮气将样品彻底干燥，去除水分。
     - Post-baking/Hard-baking

       - Postbake removes any remaining traces of the coating solvent or developer. This eliminates the solvent burst effects in vacuum processing.

         - T of the hardbake is higher than that of the softbake after coat.
         - T for positive resist is approximately 120°C to 140°C.
       - Aim: Used to stabilize and harden the developed photoresist prior to processing steps that the resist will mask.
       - Postbake introduces some stress into the photoresist. Some shrinkage of the photoresist may occur.
       - Firm postbake is needed for acid etching, e.g. BOE.
       - Postbake is not needed for processes in which a soft resist is desired, e.g. metal lift-off patterning.
       - Longer or hotter postbake makes resist removal much more difficult.
       - Main parameter is the plastic flow or glass transition temperature.

         - Photoresist will undergo plastic flow with sufficient time and/or temperature

         ![](https://feishu.cn/file/GjxvbiQxno78JFxx5bWcPwyEn0d)

         - This may cause Resist reflow(maybe destroy pattern), which can be used for tailoring sidewall angles.
     - Inspect under microscope
     - Etching

       - Definition:  The process of removing material from a wafer (such as oxides or other thin films) by chemical, electrolytic or plasma (ion bombardment) means. Examples: nitride etch, oxide etch.
       - Wet Etching

         - The dip method
         - The spin/spray method
       - Dry Etching

         - Chemical reaction processes
         - Physical removal processes
         - A combination of the two above
     - Stripping

       - Want to remove the photoresist and any of its residues.
       - Wet Stripping

         - Simple solvents are generally sufficient for non-postbaked photoresists

           - Positive photoresists:

             - acetone
             - trichloroethylene (TCE)
             - phenol-based strippers (Indus-Ri-Chem J-100)
           - Negative photoresists:

             - methyl ethyl ketone (MEK), CH3 COC2 H5
             - methyl isobutyl ketone (MIBK), CH3 COC4 H9
       - Dry Stripping/Ash

         - Plasma etching with O2 (ashing) is also effective for removing organic polymer debris.
     - 最终检查
   - Microfabrication processes

     - Subtractive:etching

       - Wet etching
       - Dry etching
     - Additive:deposition

       - CVD(化学气相沉积)
       - PVD(物理气相沉积) /Metallisation
     - Modifying: doping, annealing, or curing
     - Two primary techniques for patterning additive and subtractive processes

       - Etch-back:

         - photoresist is applied overtop of the layer to be patterned
         - unwanted material is etched away
         - Schematic

         ![](https://feishu.cn/file/KqISbZWUQoa7SfxyAj1cYc1dnaf)
       - Lift-off:

         - Definition: A method for patterning films that are deposited. A pattern is defined on a substrate using photoresist. A film, usually metallic, is blanket-deposited all over the substrate, covering the photoresist and areas in which the photoresist has been cleared. During the actual lifting-off, the photoresist under the film is removed with solvent, taking the film with it, and leaving only the film which was deposited directly on the substrate.
         - patterned layer is deposited over top of the photoresist
         - unwanted material is lifted off when resist is removed
         - Schematic

         ![](https://feishu.cn/file/DJlybUew8oWzZgxTa0ccTfYsnHc)
   - Example: BJT

     ![](https://feishu.cn/file/YQIEbk83FoXXQWxUneCcx1mCnUf)
3. Other Lithography

   - E-beam lithography

     - Definition:a direct writing technique that uses an accelerated beam of electrons to pattern features down to sub-10 nm on substrates that have been coated with an electron beam sensitive resist.

       - The purpose is to create very small structures in the nano-scale for various applications
       - To avoid discontinuities or overlaps between write fields (known as field stitching errors), an electron beam lithography system has a laser interferometry stage position system that allows stitching of fields with nanometer scale precision.
     - Figures of Merits

       - Resolution: What is the smallest feature that can be obtained with high fidelity?
       - Alignment accuracy: How accurately can we register (align) successive masks on top of one another?
       - Throughput: The number of wafers that can be exposed per hour.
     - Structure

       - Schematic

       ![](https://feishu.cn/file/Ci4sbGxVPoNv2zxIXWfcVyaCnSc)

       ![](https://feishu.cn/file/Dp89bFKPdo34Gjx8VzTcETwFnLg)

       - An electron gun or electron source that supplies the electrons.

         - Thermionic emissionelectron sources
         - Field emission electron sources
         - Simplified cross-sectional schematics

         ![](https://feishu.cn/file/PpCMbchl7oRt1Vx0nMXcXQ5tnyb)
       - An electron column that 'shapes' and focuses the electron beam.

         - Schematic

         ![](https://feishu.cn/file/TnT3b6ZmooJibvxxSeZcnOxsn2c)
       - A mechanical stage that positions the wafer under the electron beam.
       - A wafer handling system that automatically feeds wafers to the system and unloads them after processing.
       - A computer system that controls the equipment.
       - A Pattern Generator(VB Pattern Generator)

         - Can only write rectangles and trapezia
         - Sorts incoming shapes into subfield order
         - Splits large shapes into subfield-sized sub-shapes

         ![](https://feishu.cn/file/CdcZbhstPovWjIxDJetcXvHtnle)
     - E-beam Process Flow

       - Schematic

       ![](https://feishu.cn/file/GUmybQnlBoNHaBxQCTCcGZWCnXc)

       ![](https://feishu.cn/file/S10Cb2QrqoIao5xtTeGceEd1nZe)
     - E-beam Resists

       - Table

       ![](https://feishu.cn/file/Eo8hbZpGgo1dHFxXBJScJfv8nCf)

       - Positive Tone: Chain Scission

         - Poly (methyl methacrylate)
         - Breaks bonds in polymer chain

         ![](https://feishu.cn/file/XT81b4GL4o813vx86jNcymTrnwh)
       - Negative Tone: Crosslinking

         - Poly (glycidyl methacrylate)
         - Crosslinks polymer together

         ![](https://feishu.cn/file/YjNpb9hZ2oNp0pxzoAFcOkKQnEd)
       - Photoresist Profile

         - schematic: positive & negative

         ![](https://feishu.cn/file/MaiHbvFoMoVNJzxG5zvcD27Ln2e)

         - schematic: a bi-layer process

         ![](https://feishu.cn/file/GSkGbUzsUomqCzxFh3zcoupQn3d)
     - E-beam Exposure of resist

       - schematic

       ![](https://feishu.cn/file/Xqr9bVUEsosA9ZxJnUNcbCAVnyg)

       - E-beam Registration

       ![](https://feishu.cn/file/KntkbTY3uodxzNxGKhxcKfbDnCf)

       - Marker Scan

       ![](https://feishu.cn/file/AyOMbbla0otOHUxp0gHchYrEnAf)

       - Errors

       ![](https://feishu.cn/file/ZpDqbpU6ooU3epxRGaScXZjKnIL)

       - Single Mark Alignment removes offset error only
       - Three Mark Alignment removes offset, scale and Rotation errors
       - Four Mark Alignment removes offset, scale, Rotation and Keystone errors
       - The four marks must be positioned in the corners of a square in order to remove keystone

       - Pattern Block Fracturing

       ![](https://feishu.cn/file/GAPqbQlpao9kWLxSLb5cnpjPnOd)

       - Large patterns such as mask plates are fractured into blocks
       - Default block size is 1200x1200 μm for 1.25 nm resolution
       - Block size can be adjusted to prevent strategic features such as gates lying on a field boundary
       - The smaller the block size the more stage movement time and the longer Patterning will take
       - Schematic representation of scanning methods (a) raster scan(栅格扫描) (b) vector scan(矢量扫描)

       ![](https://feishu.cn/file/BcCsbEXf3o7VmzxYMhwcyODTnkf)

       - Simplified schematics of (a) variable shape aperture(可变形状孔径) (b) cell projection approach with a stencil mask(用模板掩模的单元投影方法)

       ![](https://feishu.cn/file/QvGjb9Owoonv5SxNtl5cTtqOnQg)
     - Proximity Effect

       - Pattern fidelity(图案保真度) is limited by electron-matter interactions especially in layouts with a high feature density. The electron scattering within the resist and the from the substrate results in undesired exposures of the resist in regions adjacent to the primary incident beam.
       - Due to proximity effects, corners in the desired patterns are rounded, gap spacings and linewidths are modified, and certain features may even merge together or disappear completely(桥连).

       ![](https://feishu.cn/file/Pf3Zbert9oOp4GxUzVAcnNzTnlx)
     - Proximity Correction

       - Using proximity correction, the resist clears from within the rectangles more or less at the same time (instead of centre first).
       - At the correct dose the lines in the centre collapse because they lack support.
       - Could fix with thinner resist.
       - The corner of the larger grating are correct at this point.

       ![](https://feishu.cn/file/Svnmbph3To4syrx6XFAcvyetnhg)

       ![](https://feishu.cn/file/AQ2kbattooj1K6xBGqvcCtR1nig)
     - Contours for Different Doses

       - Shot-to-shot, or pixel-to-pixel, dose variation during electron-beam lithography is a significant practical and fundamental problem.
       - Dose variation来源

         - Charging
         - Electron source instability
         - Optical system drift
         - Shot noise in the e-beam itself
       - Dose variation结果

         - Dimension variability
         - Line width/edge roughness
         - Limited throughput
       - It would be an important improvement to e-beam based patterning technology if real-time feedback control of electron-dose were provided so that pattern quality and throughput would be improved beyond the shot noise limit.
     - Calculating the Dose

       - Start off with a base dose. (the dose required to clear out the resist when there is no substrate)

         - similar to the dose required for an isolated 1μm square. Such a shape is much smaller than the back scatter radius, but bigger than the nanoscale.
         - independent of the substrate type, but depend on the process.
       - Centre of Large Square

         - At the centre of the square the resist receives abackscattered dose from all directions.
         - Also receives the forward dose, which is the givendose (the one you specify in belle).
         - Actual Dose = Forward Dose + Backscattered Dose

           - D0 = Df + Db

             ![](https://feishu.cn/file/ASqLb5TO7ohaZZxbJMucNV0KnSh)

             ![](https://feishu.cn/file/CJ3rbbRuPo849Kxe0PSceW0onpe)

             ![](https://feishu.cn/file/N2SQb0goLonrz5xdxFpckArcnne)

             ![](https://feishu.cn/file/OIqjblMq6oCfTUxwPzZcEsLAnFd)
       - Dose: Some numbers

         - A standard resist process is 8 % 2010 followed by 4 % 2041 resist (both PMMA), both spun at 5k. This gives a 100 nm layer on top of a 200 nm layer. Develop using 2.5:1 IPA:MIBK for 30s at 23°C.
         - On silicon the base dose is 640 μC cm-2. The clearing dose is 365 μC cm-2 and the corner dose is 540 μC cm-2.
         - For GaAs the base dose is the same, but the clearing and corner doses are 309 and 505 μC cm-2.
       - Dose for 1 : 1 Grating

         - Suppose we have equal lines and spaces. In the centre of a large pattern there are backscattered electrons from 50 % of the surrounding area. Thus, we get

         ![](https://feishu.cn/file/GtTQbqREOoEs2RxIsuJc2ONdnbf)

         ![](https://feishu.cn/file/Lbx7bgI1wo4ZPNxYT1Ucd5rlniq)
       - Dose for a Small Line

         - Bias: a small difference between the design width and the actual width of the line.

         ![](https://feishu.cn/file/Qo1sbpo0uoA5oHxrIsBcWeZxngY)

         - The line grows on each side by an amount called b (for bias). Typically, b\~2.5nm.
         - The bias depends on the processing conditions (resist, developer, beam current etc).
         - Use a line of width w-2b in order to get a line of width w. So the required dose increases.
       - Dose for Narrow Lines : BSS

         - be careful when the beam step size is similar to the designed width, w

           - because the w must always snap to an integral multiples of beam step size units(光束步长单位的整数倍).
         - If w < Step size, by default, lines are not thrown away. So, the line is kept, but its width is set to one beam step size (the minimum possible).
         - Charge per unit length is more appropriate for narrow lines than charge per area, so we end up with a line dose in nC cm-1.

           - Line Dose = Area Dose × Line Width
         - BSS = Res × VRU

           - BSS= Beam step size
           - Res=resolution
           - VRU=Variable resolution unit
     - Applications

       - Applications of e-beam lithography span a wide range of nanostructured devices including but not limited to electronic devices, opto-electronic devices, quantum structures, metamaterials(超材料), transport mechanism studies of semiconductor/superconductor interfaces, microelectromechanical systems(MEMS微机电系统), optical、and photonic devices.
       - used for mask making and direct writing on non-planar substrates.
       - Cryo-electric devices (低温电器件), Magnetism, Biological Applications, Nano-MEMS,Nanofluidic
       - Future opportunities for electron beam lithography:

         - 1. Double gate FinFET devices
         - 2. Single electron transistors
         - 3. Photonic crystals

       ![](https://feishu.cn/file/QfodbYPDeomkWUxKjq6cN7IJnRg)
     - Advantages

       - It allows the printing of difficult and complex patterns directly on different surfaces.
       - A quite useful technology with the elimination of diffraction problems
       - The machine has a high resolution of about 20nm.
       - Ensures a flexible technique to get different patterns done without any problems.
     - Disadvantages

       - The electron systems are a lot slower than the Photolithography
       - This machine and technology are expensive
       - This method is associated with backscattering
     - Comparison

       - Photolithography vs E-beam lithography

       ![](https://feishu.cn/file/IG9FbfBMoo0zsrxRCJ6cAc5Jned)
   - Nanoimprint lithography

     - Definition: a method of fabricating nano-meter scale patterns. It creates patterns by mechanical deformation of imprint resist and subsequent processes.
     - Features

       - a simple process
       - low cost
       - high throughput
       - high resolution (\~100nm)
       - parallel processing of the polymer layers
     - Applications

       - (using Silicon stamps) for fabrication of nanoscale polymer optical devices (gratings, waveguides, splitters, interferometers)
     - NIL Work Flow

       - Schematic

       ![](https://feishu.cn/file/KTx3boIUNoygGbxsQGSczZK6nee)

       - (a) sample and rigid stamp(刚性压印) are heated
       - (b) stamp and sample are pressed together
       - (c) imprinted sample after cool-down and separation
       - (d) residual layer removal by Reactive Ion Etching (RIE)
     - NIL Types

       - UV - Imprinting

       ![](https://feishu.cn/file/JQ82b09FroAPtgx4r3ccx8zcncg)

       - Step1: A substrate is spin-coated/drop-dispensed with a UV-curable resist.
       - Step2: A stamp is pressed into the resist and cross-linked by UV light while still in contact.

       - μ - Contact

       ![](https://feishu.cn/file/Ypw6bmQo8oqxpbxI9xqcJkT4nQb)

       - A pre-inked stamp is used to transfer materials onto a substrate in a distinct pattern.
       - Used for local modification of surface chemistry / precise placement of capture molecules in biosensor fabrication.

       - Hot Embossing 热压花

       ![](https://feishu.cn/file/MXf3bte2wo8U1dxjqr5cTTQUnyb)

       - Step 1: A polymer sheet / spin-on-polymer is heated above its glass transition T, transforming the material into a viscous state.
       - Step 2: A stamp is then pressed into the polymer with sufficient force.
     - NIL Tools

       - EVG 520
       - Compact CNI v3.0

         - Capable of replicating structures from < 40 nm to structures > 100 μm
   - Laser lithography

     - Definition: a technique that takes advantage of the periodicity of the interference pattern between two or more light (laser) waves, using this as a way to expose a photoresist which is effectively similar to optical lithography.
     - Work Flow

       - Schematic

       ![](https://feishu.cn/file/NQ6kbIUnsoZlzmxv4IIcoTWsnbf)

       - Using LASER Lithography, the resist is exposed by scanning a submicron UV laser spot over the substrate surface while turning the laser on and off to expose the desired pattern
     - Tool: PicoMaster 100

       - A UV laser writer with laser wavelengths of 405 or 375 nm
       - Support resolution down to 300 nm
   - Exreme Ultraviolet lithography

     - Definition: a lithography technique that uses a range of extreme ultraviolet (EUV) wavelengths.

       - mainly used for mass production
       - round 50 EUV units are being produced each year with a cost of \~\$150M each
     - UV region: overs the wavelength range100-400 nm and is divided into three bands

       - UVA (315-400 nm)
       - UVB (280-315 nm)
       - UVC (100-280 nm)
       - For sub 100nm, EUV (13.5-193nm)
     - EUV Tools ASML

       - weigh 180 tons
       - Consume more than 1 MW of electrical power
     - Issues in generation, transmission and patterning

       - – Most matter will absorb light in the EUV region (13.5 nm). Therefore the optics used in directing and focusing the EUV light have to be reflective (mirrors) not transmissive (lenses).
       - – Even the best multilayer coated mirrors (Mo-Si layers) are 72% reflective at 13.5 nm.
       - – Since the wavelength is very short, small imperfections in surface flatness, etc. can lead to image deterioration. The required tolerances are less than 2 nm over 30 cm.
       - – Since air absorbs EUV, the entire light path has to be in vacuum.
       - – Due to high absorption losses, the sources have to be high power (>100 W).
       - – The closest candidate is a CO2 laser generated tin plasma which emits EUV radiation.
       - – New masks have to be designed (again reflective not transmissive)
4. Etching Process

   - Definition: The process of removing material from a wafer (such as oxides or other thin films) by chemical, electrolytic or plasma (ion bombardment) means. Examples: nitride etch, oxide etch.
   - Figure of Merits

     - Isotropic / Anisotropic

       - Isotropic material: has the same properties in all directions.
       - Anisotropic material: has different properties in different directions.
       - Schematic

       ![](https://feishu.cn/file/GFKJbZ0jKoSQUSxnpfVc3P9sn2e)
     - Selectivity

       - Explanation

       ![](https://feishu.cn/file/VF42by3yFo68acxfvCzch5dbnAg)
     - Etch Rate
     - Etch rate uniformity
   - Classifications

     - Dry Etching

       - Definition: parts of the wafer are removed using a chemical or physical reactive plasma

         - Plasma: the fourth state of matter. It is an ionized gas, a gas into which sufficient energy is provided to free electrons from atoms or molecules and to allow both species, ions and electrons, to coexist.

           - Way to Make Plasma

             - Capacitive RIE

               - -Low density plasmane ≈ 109 [electron/cm3]
               - -Ionization efficiency ≈ 10-7

               ![](https://feishu.cn/file/WOaybFlnLorEkexULw4c2PTjnke)
             - Inductive RIE

               - -High density plasmane ≈ 1013 [electron/cm3]
               - -Ionization efficiency ≈ 10-3

               ![](https://feishu.cn/file/CTKXbbyyBoUGKbxhwfEcCc4knob)
         - Electron(e-)
         - Positive ion (Ar+,Cl+,SiF4+, CF3+)

           - Positive ion mass in RIEs>>mass of electron
         - Radical 自由基 (F,Cl,O,CF3):Uncharged atoms with unsatisfied chemical bonding
         - Free path: The actual distance a particle, such as a molecule in a gas, will move before a collision
         - Pressure : 1 atmosphere = 760 Torr = 1\*105 Pa
         - Pumping speed(S) [liters/sec]
         - Gas flow rate(Q) [Torr-liters/sec] or [sccm]

           - mean free path: average distance an object will move between collisions
           - 1 cm ≈ 5 / P (mT)        (Dependent on the species)
       - Dry etching uses high kinetic energy beams to etch off regions of a material or part. Those beams contain high-energy particles (in the form of ionized gases in the plasma phase) that knock off atoms from the substrate surface, resulting in the evaporation of that specific region. The etched area is then controlled via masked patterns. The process allows for high aspect ratio geometry creation.
       - A flexible process preferred due to its smaller undercut capability and the tendency toward anisotropism.
       - Etching uniformity depends on the gases used and the distance to the substrate. Etching shape can be heavily influenced, depending on the technique used.
       - Dry etch takes place in a plasma

         - \- low pressure ionised gas
         - \- requires a vacuum
       - Typical gases:

         - oxygen, fluorocarbons(碳氟化合物), chlorines(Cl) and bromine(Br) species (in the plasma phase).
         - Hydrogen plasma etching (due to the highly reactive properties of the gas).
         - Oxygen plasma[etching activities of non-metals (such as glass and plastics),  used in metals if combined with other reactive species (argon for example)].
         - \*Typically requires dangerous Gases: - safety precautions are very important
       - Types

         - Chemical reaction processes / Plasma Etching – those that use plasma or reactive gases.

           - a subclass of the dry etching process, capable of creating isotropic etch profiles.
           - The plasma etching process is used to remove whole film layers (especially relevant to silicon substrate manipulation).
           - The accelerated plasma is held off at extraction grating, meaning that only neutral atoms pass into the etching chamber.
           - Those then hit the part surface, causing chemical abrasion.
           - \*Since all dry etching processes are variations of plasma etching, those two terms may erroneously be used interchangeably.

           ![](https://feishu.cn/file/ZTmFbo518ohfSFxNLebcgO31ncd)
         - Physical removal processes / IBM(Ion beam etching) /Sputtering Etching(溅射蚀刻) / Ion milling(离子铣) / physical bombardment – that make use of momentum transfer to knock off material

           - the most straightforward of the dry etching processes.
           - This involves argon ions(in the plasma phase) that are radiated onto the surface of the part in the form of an ion beam at energies of 1-3 keV (kilo electronvolts).
           - These energies are enough to strike out material from the surface, momentum transfer

           ![](https://feishu.cn/file/K2pWbrBVKovXe4xCov8cnkTUngf)
         - A combination of the two above (RIE 和 ICP)

           - RIE(反应离子蚀刻)

             - Definition：a type of plasma etch technology used in specialty semiconductor markets for device manufacturing. Chemically reactive species (ions) are accelerated toward the substrate (usually a silicon wafer), to remove a specific deposited material.
             - Inside the etching chamber, the part is placed on an HF electrode used to influence the ions that form inside the chamber and thus control directionality. This allows highly anisotropic channels to form.
             - By increasing pressure in the etching chamber, the mean free path of particles can be reduced, which translates into a less directional etching resulting in a more isotropic channel.
             - RIE uses chemically reactive plasma to remove material deposited on wafers. The plasma is generated under low pressure (vacuum) by an electromagnetic field. High-energy ions from the plasma attack the wafer surface and react with it.

             ![](https://feishu.cn/file/HESGbcr1Co0p1WxeAmDclnwNnje)
           - ICP(ICP-RIE)

             - Definition: an etching technique where the gases are introduced above an Inductive coil, placed around a ceramic tube. RF is applied to both the coil, and chuck to create a plasma.

             ![](https://feishu.cn/file/Bd2WbI4UEot5HExF1SlcQyOdnEc)

             - makes use of an inductively coupled plasma source. The plasma in this case is generated with the help of an RF-powered magnetic field. This source is added on top of the existing etching system necessary to conduct normal RIE operations, allowing for more control over the properties of the dry etching process.
             - The key difference between ICP-RIE and RIE is the separate ICP RF power source connected to the cathode that generates DC bias and attracts ions to the wafer. Thus, with ICP RIE technology it is possible to decouple ion current and ion energy applied to the wafer, enlarging the process window.
             - ICP-RIE Equipment

               - Features

                 - run at low pressures
                 - use two independent RF sources

                   - Ion Density Control: A 2 MHz RF generator applies power to the ICP coil which controls ion fluxes
                   - Ion Energy Control: Bias power is applied to the lower electrode using a 13.56 MHz RF generator to extract and accelerate ions and radicals from the plasma towards a substrate surface
                 - Advantages: This configuration results in independent control of ion density and ion energy for higher etch rates, greater process flexibility and profile control, and reduced damage of the sample.
               - a planar ICP source
               - a cylindrical ICP source.
         - Comparison

         ![](https://feishu.cn/file/VIa7b8DpCocPwexRlvUcl6dInyg)

         - Example: Dry etching of Gallium Nitride, two processes can be used

           - \- Purely chemical: BCl3/Cl2

             - Low damage, low etch rate
             - Typically < 100 nm/min
           - \- A mixture of chemical and physical: BCl3/Cl2/Ar

             - High damage, Fast etch rate
             - Typically > 100 nm/min
       - End Point Detection

         - Decide to Stop By timing

           -  \- Calibrate the etch rate in nm/minute and then simply use a clock.
           -  \- Usually aim to over etch a little.
         - The Reflectometer(反射仪) - an optically based method we can use in the JWNC

           - \- This measures the laser reflection from the surface
           - \- When a boundary is reached, the reflection has a clear change, which can be modelled.

           ![](https://feishu.cn/file/V8YBbc1iRoTw4NxtHBGcWPzqnDg)

           ![](https://feishu.cn/file/FlmgbVbNYoU4i7xCzpscXs9qneS)
       - Sample Preparation

         - Sample needs to be clean before a dry etch step
         - Rinse with water, not IPA (异丙醇).
         - An ash may be necessary if the selectivity is high
         - –Not appropriate with HSQ(硅氧烷) resist since an oxygen plasma does not attack HSQ
       - Dry Etch Inspection

         - Inspect after every step in optical microscope
         - Measure depths as follows

           - \- Use Dektak before the etch to measure resist thickness
           - \- Use Dektak after etch to measure etch depth + remaining resist thickness
           - \- Use Dektak after resist strip to measure etch depth
           - \- This way you can determine the selectivity as well as the etch depths.
       - General Process Trends

         - How to Increase Etch Rate?

           - \- Increasing Main Coil Power
           - \- Increasing P laten or Bias Power
           - \- Increasing Process pressure
           - \- Increasing etching flow
           - \- Increasing Etch cycle time (for Bosch process)
         - How to Reduce Side wall Roughness/Scallops?

           - \- Keep etch and deposition cycle times to minimum,(for Bosch process)
           - \- Reduce process pressure
           - \- Reduce etch gas flow
           - \- Increase deposition component, time, power, or flow (for Bosch process)
         - How to Increase Selectivity?

           - \- Increasing the pressure
           - \- Reducing platen power
     - Wet Etching

       - Definition: Wet etching refers to the use of liquid chemicals to remove or dissolve material from a substrate.
       - Advantage: the ability to conduct surface removal on a part-wide scale.
       - Depth of etch-controlled by the etch duration and rate
       - Width of channel can be reasonably estimated by the mask opening plus twice the channel depth.
       - Basic Principles

         - a chemical process that involves the selective removal of material from a substrate using liquid etchants. These etchants are typically composed of a mixture of chemicals, such as acids (hydrofluoric acid, nitric acids, phosphoric acids, and hydrochloric acids), bases(碱), or solvents, which react with the substrate material to form soluble products that can be easily washed away.
         - The etching process is driven by chemical reactions at the substrate-etchant interface, with the etching rate determined by the reaction kinetics and the concentration of the reactive species in the solution.
         - The basic principles of wet etching involve controlling the etchant composition, concentration, and temperature to achieve the desired etching characteristics.

           - etchant composition determines the reactivity of the solution and the types of materials that can be etched
           - concentration of the reactive species influences the etching rate and selectivity.
           - temperature of the etchant affects the reaction kinetics, T越高=> etching rates越快、 chemical activity越高.
       - Application：etch a wide range of materials, including metals, semiconductors, dielectrics, and polymers. widely used in the manufacturing and treatment of wafers in semiconductor fabrication
       - The choice of etchant and process parameters can be tailored to achieve high selectivity, meaning that the etching process preferentially removes one material over another. This is particularly important in semiconductor manufacturing, where multiple layers of different materials are often patterned on a single substrate.
       - Patterning - this corrosion is controlled via masks

         - Photoresist(soft mask)
         - SiOx or SiN(hard mask)  (+ Photoresist to define hard mask )

           - During the early days of IC development, this was the only kind of etchant in use.
           - Some of the most frequently utilized wet etchants

             - hydroxides (e.g., KOH)
             - tetramethylammonium hydroxide(四甲基氢氧化铵)
             - ethylenediamine pyrocatechol(乙二胺邻苯二酚)
             - Hydrogen Fluoride(氢氟化物)
             - Nitric acid(硝酸)
         - Some mask materials include gold, titanium, chromium, oxides, and nitrides, depending on which material is subjected to etching (for example, metal or silicon as the etching piece).
       - Wet Etch Process

         - Step1: Mass transport of reactants (through a boundary layer) to the surface to be etched.
         - Step2: Reaction between reactants and the film to be etched at the surface.
         - Step3: Mass transport of reaction products from the surface through the surface boundary layer.
         - schematic

         ![](https://feishu.cn/file/LD6QbwcQ7ozlnIxHifhcIopTnhb)
       - Chemistry Table

         ![](https://feishu.cn/file/TTtPbRi1worww2xMr6SclAJanme)

         ![](https://feishu.cn/file/Gb50bvlbkoxgyWxjNKlcSsctnW0)
       - Isotropic Wet Etching

         - Si

           - Silicon is etched by nitric acid and hydrofluoric acid mixtures (HNO3 may be replaced by other strong oxidants like H2O2)
           - HNO3 partially decomposes to NO2, which oxidizes the surface of Si.                                Si + 2NO2 + 2H2O → SiO2 + H2 + 2HNO2
           - The HF then dissolves the SiO2. The overall reaction is:                                              Si + HNO3 + 6HF → H2SiF6 + HNO2 + H2O + H2
           - Excess nitric acid results in a lot of silicon dioxide formation and etch rate becomes limited by HF removal of oxide CH3COOH (acetic acid) or H2O can be added as diluent but etch differently.
           - Acetic acid is preferred because it prevents HNO3 dissociation(解离).
         - SiO2

           -                            SiO2 + 6HF → H2SiF6 + 2H2O
           - Etch is isotropic and easily controlled by dilution of HF in H2O.
           - Thermally grown oxide etches

             - \- 120 nm/min in 6H2O:1HF
             - \- 1 𝜇m/min in 49% HF (i.e. undiluted as purchased HF).
           - Faster etch rate for doped or deposited oxide.
           - High etch selectivity (SiO2/Si) > 100
           - Buffered HF (BHF) or buffered oxide etchant (BOE) provides consistent etch rate

             - \- In regular HF etches, HF is consumed and the etch rate drops.
             - \- HF buffered with NH4F to maintain HF concentration, typically     6NH4F : 1HF                                                                                                                      NH4F→NH3↑+ HF
           - \*HF is very dangerous! Although not a strong acid (you don’t feel the pain for diluted HF), looks just like water, but penetrates skin and attacks slowly the flesh and the bone.
           - schematic

           ![](https://feishu.cn/file/DjrDb5i6Wo0VDlxxUUMcIzlwn5b)
         - Si3N4(Silicon Nitride)

           - Silicon Nitride is etched very slowly by HF solutions at room T, eg. 20:1 BOE @ 20℃

             - Etch rate of SiO2: 30 nm/min
             - Etch rate of Si3N4: 1 nm/min
             - wery good selectiitty of oxide to nitride
           - Phosphoric acid at 150 ℃ etches Si3N4 at a relatively fast rate

             - Reaction Function

             ![](https://feishu.cn/file/BHf5bBEv8onG2Mx0IWEcpellndg)

             - Etch rate of Si3N4: 10 nm/min
             - Etch rate of SiO2: 1 nm/min
             - Selectivity of Si3N4 over SiO2: 10
             - Selectivity of Si3N4 over Si: 30
             - Schematic

             ![](https://feishu.cn/file/ZN31bmrKIosTX6xknRice7rgn3M)
       - Anisotropic Wet Etching

         - Crystal Lattice

         ![](https://feishu.cn/file/AaDcbG2tkozXrHxHGL6cnYXinGb)

         - {100} and {110} have 2 bonds below  surface & 2 dangling bonds that can react.
         - {111} plane has 3 of its bonds below surface & only 1 dangling bond to react → much slower etch rate.

         - 1. Orientation selective etch of silicon occur in hydroxide solutions partly because of the closer packing of some orientations relative to other orientations

           - \- Density of planes: <111> > <110>, <100>
           - \- Etch rate: R(111) << R(110), R(100)
         - 2. <100> direction etches faster than <111> direction, with etch rate

           - \- R(100) = few 100 x R(111)
           - \- It is reaction rate limited
         - 3. Used very widely in MEMS (micro electro-mechanical systems), since it is inexpensive, fast etching and easy to control.
         - Table

         ![](https://feishu.cn/file/QHAAbpqvOo4WEBxecyncgdsbnSb)

         - Example: KOH

         ![](https://feishu.cn/file/HFUJbYvLjoeKfZxTUBiccieCneb)

         - Example: For a <100> wafer

         ![](https://feishu.cn/file/JxPfbBc74oGwTYxrEofcIixvnkq)

         ![](https://feishu.cn/file/FX1VbRrrEonAl0xs8Utceorcn3d)

         - Other Anisotropic Silicon Etchants

         ![](https://feishu.cn/file/Rn8SbT9jAoq7PNxu9rycCu6bn3d)

         ![](https://feishu.cn/file/G21ibJGm5oRGaixT7yJcPZ3SnRf)
       - Types

         - The dip method

           - When the part is laid into a tank full of chemical solutions of the type mentioned above.
           - This is considered the ‘classic’ wet etching method - the one that involves a chemical bath
         - The spin/spray method(更常用)

           - relies on the etchant being sprayed on the material that’s being processed. At the same time, the part is rotated while being connected to an absorption mechanism.
           - The rotating part of this system is optional, as the erosion of the material is heavily dependent on the crystal planes of the atoms that make up the part subjected to treatment.
       - Etch Stop

         - Boron Doping

         ![](https://feishu.cn/file/PgghbK1crouLG7xTbNqcNwOunwf)

         - Electrochemical

         ![](https://feishu.cn/file/UktebqDd7onFEHxISi2cB67Nnpi)

         - When silicon is biased with a sufficiently large anodic potential relative to the etchant, it gets oxidized due to electrochemical passivation, which then prevents etching.
         - For passivation to occur, current flow is required.
         - So if current flow can be prevented, therewill be no oxide growth and etching canproceed.
         - Current flow can be prevented by adding areverse-biased diode structure.
         - When n-type exposed to solution, oxide forms and etch stops.

         ![](https://feishu.cn/file/H8BObuaDLolRnKxp27qcVU28ntf)
     - Comparison btw Dry & Wet

     ![](https://feishu.cn/file/EA8vb0HjCotiTYxm7lGcqeAQnvg)

     - Both techniques are used heavily in activities/industries such as:

       - Semiconductor fabrication
       - PCB etching
       - Metal etching
       - Transistor gate manufacturing
     - Both techniques also require etchants in either the gas phase or liquid phase to remove material from part surfaces. Silicon processing is the most common use case. With anisotropy being a quality of particular interest in microelectronic systems (i.e. printed circuit boards), dry etching offers many advantages over wet etching, even though the latter is the simpler process.
   - Patterned / Blanket

     - Patterned etch –etches areas defined by resist mask.

       - the usual case
       - Etch follows lithography
     - Blanket etch –etches the whole of the surface

       - No mask
       - Ensure surface layer is thinned
   - Post Etch Resist Stripping

     - The resist is often affected by the etch

       - Etch residuals can coat the resist
       - Etch gases can impregnate(浸渍) the resist
     - Removing the resist after an etch is often harder than before the etch
     - Typically: warm acetone(丙酮)
     - other options

       - Oxygen plasma (ash)
       - More aggressive chemicals (e.g., sulphuric acid –hydrogen peroxide “pirhana” etch).
       - Dilute HF is used for removing residual HSQ.
   - Common Etch Faults

     - Resist not thick enough during dry etch (poor selectivity)
     - Resist loses adhesion during wet etch
     - Dry etch “grass” –presence of contamination with high selectivity
     - Over‐ or under-etch (endpoint detection not working)
     - Uniformity across wafer, and across window
     - Rate: fast enough to be practical, slow enough to be controllable
     - Selectivity: rate of etching target material relative to mask-etch rate (should be large)
     - Anisotropy: directional dependence of etch rate
     - By-products: volatile or otherwise easily removed, and are they safe
5. Deposition

   - Definition: 一种材料以物理方式沉积在晶圆表面上的工艺过程
   - Classification

     - CVD(化学气相淀积)

       - Definition

         - a vacuum deposition method used to produce high quality, and high-performance, solid materials.
         - The process is often used in the semiconductor industry to produce thin films.
         - CVD is a well-established technique for deposition of a wide variety of films with different compositions and thicknesses down to a single layer of atoms.
       - Features

         - Substrate sits directly on electrode which can be heated up to 1200˚C
         - Gas injected into process chamber via “showerhead” gas inlet in the top electrode
         - Solid/liquid precursor delivery system for novel processes such as 2D materials MOCVD, ZnO nanowire CVD etc.
         - Automatic load lock to transfer sample directly on to a hot table and save time on heating and cooling.
         - Plasma enhancement options for lower temperature deposition or plasma assisted conversion or functionalization as well as chamber cleaning.
         - Wide range of processes possible in the same chamber

         ![](https://feishu.cn/file/K73dbiRHmopnkBxKPXqcphoGnqf)
       - Work Flow

         - Solid formed depends on chemical reaction (pyrolysis热解, reduction还原, oxidation氧化, hydrolysis水解,  nitridation氮化, carbidization碳化, combinations化合)
         - Transport processes are critical:

           - diffusion of reactants to surface
           - surface event
           - removal of products
         - Silicon dioxide(SiO2)

           - Common source gases for Silicon dioxide are silane and oxygen
           - SiH4 + O2 → SiO2 + 2 H2
         - Silicon nitride(Si3N4)

           - Silicon nitride is often used as an insulator and chemical barrier in manufacturing ICs
           - 3 SiH4 + 4 NH3 → Si3N4 + 12 H2
           - 3 SiCl2H2 + 4 NH3→ Si3N4 + 6 HCl + 6 H2
       - Types

         - APCVD常压

           - Structure

           ![](https://feishu.cn/file/BHiSbsbYXoygemxRf7Uc1JkgnTb)
         - LPCVD低压(Low pressure CVD)

           - Features

           ![](https://feishu.cn/file/WoIdbvqkboTaeqxmLMFcH71nnIf)
         - PECVD(Plasma Enhanced CVD)

           - Definition

             - a fabrication method for depositing thin films on a wafer. PECVD is used to deposit SiO2, Si3N4 (SixNy), SixOyNz and amorphous Si films.
             - In this method of CVD, plasma is added in the deposition chamber with reactive gases to create the desired solid surface on the substrate.
             - Typical temperatures between 100 – 400 ºC
             - SiNx                        SiHx + NHx → SiNx (+H2 )                                                               or  SiHx + N → SiNx (+H2 )
             - SiOx                        SiHx + N2O → SiOx (+H2 + N2 )
             - SiONx            SiHx + N2O + NH3 → SiONx (+H2 + N2 )
             - a-Si:H                                 SiHx → Si (+H2 )
             - SiC                           SiHx + CHx → SiCx (+H2 )
           - PECVD trends

             - SiH4 based process

             ![](https://feishu.cn/file/Y7bkbFESzonYTBxqV0jcdDNOnjc)
           - Refractive index

             - a good indicator of film composition, i.e. Si : N ratio or Si : O ratio.(If Si content is high, the refractive index will be high)
             - It can be easily measured by ellipsometer or prism coupler(椭偏仪或棱镜耦合器), allowing rapid evaluation of film composition (and uniformity of composition).
           - SiNX – NH3 free Process

             - Table

             ![](https://feishu.cn/file/O7nVbHpqBokAV0x6y1vc51uunvb)
           - Film Stress

             - Definition

               - The causes of film stress can be visualised by imagining what happens when too many atoms are packed into the film-bond lengths are pushed shorter than normal–the film tries to relax back to its normal bond length–pushing outwards and forcing a convex ‘compressive stress’ curvature of the wafer.
               - The opposite happens for tensile stress–too few atoms per cm3–tensile films are usually less dense than compressive films.
               - The convention is: negative sign for compressive stress, positive sign for tensile.

               ![](https://feishu.cn/file/OYCFbM1WTo4TTcxQo2PcgD0Pn7f)
             - Calculation

               ![](https://feishu.cn/file/Nz5tbRuGCof6Xqx3OHAcXqFFnfb)

               ![](https://feishu.cn/file/IvsJbpwAqo5YmJxo1bFcaTG8nHe)

               ![](https://feishu.cn/file/Hfsgb0JeooCvbVxVa1bcCnPAnCg)
           - Mixed frequency PECVD

             - At 13.56MHz, ions do not respond to RF field
             - At 100-350kHz, ions can respond and give ion bombardment of growing film
             - Mixing of High and Low frequency power allows control over ion bombardment and hence control over film stress and film density
           - Common PECVD Problems

             - Poor adhesion–change chemistry of, or lengthen, surface preclean step
             - Surface interactions–deposit SiNx at <300C on InP to avoid rough/lumpy films –or use NH3-free SiNx
             - Particles–if seen as silica dust in shower head pattern on wafers then need to search for air leaks in gas lines or behind shower head Or increase pump/purge cycle after chamber cleaning.
             - Particles–if random scattering of particles check chamber/showerhead condition–may need plasma cleaning or sandblasting clean.
             - Pinholes–as for particles above.
             - Poor uniformity
           - Examples

             - e.g.1

             ![](https://feishu.cn/file/QPJbbD0xdoLtX7xgWiAcCNpInfe)

             - e.g.2

             ![](https://feishu.cn/file/Nh2LbHvxPovPb3xM7a0cTzw6nvf)

             - e.g.3

             ![](https://feishu.cn/file/G9IUbNbiMoLLGkx9WYsc0L2XnOb)
           - CVD vs PECVD, PECVD特点

             - Complex combination of chemical reactions and gas kinetics
             - Uses hazardous precursors
             - Gas-phase and surface reactions both must be controlled
             - Typically operated at high temperatures T>300°C

             ![](https://feishu.cn/file/N9pMbPdNNoDEMGxSRIDcQzEAnIh)
           - Chamber cleaning

             - If the high pressure, high power clean process has been run for too long then attack of showerhead could occur forming a brown film/powder on showerhead. This can be removed by:

               - -wipe off with a dry clean room wipe
               - -Eventually may need to be beadblasted, but after beadblasting ensure that the holes are clear by using compressed air and a ‘paper clip’
           - Typical cleaning intervals

             ![](https://feishu.cn/file/Rh6EbIHuYo9AUzxyiHBcxctzn0c)
           - Typical ‘wet clean’ interval: Every 500-1000µm of film it will be necessary to perform a ‘wet clean’ as follows

             - 1) Plasma clean chamber
             - 2) Cool down of electrode (advisable to avoid hot surface hazard)
             - 3) Examine chamber – vacuum any flakes/particles
             - 4) IPA wipe of chamber walls if necessary
             - 5) Dry wipe of showerhead, or beadblast showerhead if necessary
             - 6) Re-install showerhead, pump/purge chamber, and condition
         - ICPCVD(Inductively Coupled Plasma CVD)

           - 使用的是感应耦合等离子体
         - HDPCVD

           - 等离子体激发技术通常包括高密度射频（RF）等离子体或者微波等离子体
           - 具有淀积多种材料的潜能，用于IMD层，刻蚀终止层，钝化层等
         - ALD(Atmoic Layer Deposition)

           - Definition

             - an advanced deposition technique that allows for ultra-thin films of a few nanometres to be deposited in a precisely controlled way.
             - Not only does ALD provide excellent thickness control and uniformity but 3D structures can be covered with a conformal coating for high-aspect-ratio structures
             - Uses Sequential Reagent Exposures and Surface Limited Reactions to Yield Highly Conformal Coatings with Exquisite Control of Film Thickness
             - Oxides

               - \- Low-temperature processing with high material quality
               - \- Doping and mixing
             - Nitrides

               - \- Low resistivity
               - \- Low oxygen content, high refractive index
             - Metals

               - \- Low nucleation delay with plasma
               - \- Low-temperature deposition
             - Schematic

             ![](https://feishu.cn/file/NK8abq21XoITQ8x0kI7cT3ACnde)

             ![](https://feishu.cn/file/Wie7bZBuXotRz0xnbxGcmCIonRe)
           - Example Step

             - schematic

             ![](https://feishu.cn/file/TlPSbtteQoBGDuxs62wcMmdQnGh)

             - Step 1) Dosing of the substrate with a precursor vapour of Trimethylamine (TMA三甲胺), which adsorbs on and reacts with the surface. With the correct choice of precursor and parameters, this reaction is self-limiting.
             - Step 2) Purging(清除) of all residual precursor and reaction products.
             - Step 3) Low damage remote plasma exposure to the surface with reactive oxygen radicals which oxidize the surface and remove surface ligands, this reaction is self-limiting due to the limited number of surface ligands.
             - Step 4) Reaction products are purged from the chamber.
         - Summary of CVD

           - CVD: Material deposited by line of site for the gas phase at atmospheric pressure.
           - PECVD: Can be done at relatively lower temperatures (100 –400 ºC). More complicated than LPCVD so batch sizes are small
           - ICP-CVD: Could be done at room T
           - LPCVD: Offers great film quality but can only be done at high temp, slow deposition rate. Incompatible with materials sensitive to high temperature. Mass manufacturing
           - ALD: Advanced deposition technique that allows for ultra-thin films of a few nanometres to be deposited. There are thermal and plasma enhanced ALD.

           ![](https://feishu.cn/file/F8okbkGTWoe6xnxJLWnc7NODnfh)
     - PVD(物理气相沉积) --- Metallisation的主要方法，详见下节

       - Evaporation
       - Sputtering
       - 电镀等
     - Epitaxy(外延生长)

       - VPE(气相外延生长)
       - MBE(分子束外延生长)
6. Metallisation

   - Definition：Process in which a thin layer of metal is formed which is used to make interconnections between the components on the chip as well as interconnections between the components and the outside world.
   - Metallization Layers

     - 单层金属

       - Sequence of Steps

       ![](https://feishu.cn/file/EoQdbYa54ouuGaxVlxFczZHXnsd)
     - 双层金属

       - Structure

       ![](https://feishu.cn/file/GGq8bPT7tort4lxbniRcj2AdnkH)
     - 多层金属 - 重复IMD/塞(plug或孔via)/金属淀积或图形化工艺

       - 4 layers

       ![](https://feishu.cn/file/QQqjbcYT2o2hqExnjZccrE3Cn5e)

       - IMD/IML：金属间介质层/绝缘层
       - PMD:金属前绝缘层
       - STI:浅绝缘沟槽
       - USG:无掺杂玻璃
       - PSG:磷化玻璃
       - FSG:氟化玻璃

       - 11 layers

       ![](https://feishu.cn/file/To6Dbgz3hosMF9xd89AcZC5Xn4g)
   - Metallization Materials

     - Al

       - 与Cu相比

         - 1.与Si接触电阻不高
         - 2.对SiO2有优异的黏附性
         - 3.可用传统光刻工艺进行图形化
         - 4.高纯度
       - Problem

         - 1.晶圆表面浅结，Al与Si共焙，无法形成良好的电接触

           - schematic

           ![](https://feishu.cn/file/XMIpbNXuYojUtBxzF1dcmkhsnee)

           - (a)Excess alloying leads to melting of the Al
           - (b) Silicide formation in the metal layer, by using a Al-Si alloy
           - (c)Barrier metal is usually deposited to prevent reaction between Al and Si
         - 2.Electromigration 电迁移

           - Electron flow in the metal line, over time, can cause the metal atoms to migratealong crystal grain boundaries or the metal/dielectric interfaces in a quasi-randommanner. Voids may develop in the metal lines as a result and cause the lineresistance to increase or even become open-circuited.
         - 3.接触电阻
     - Cu

       - Problems

         - 1.不容易用湿法和干法技术刻蚀
         - 2.铜与硅有大的接触电阻
         - 3.它容易扩散穿透二氧化硅，并进人硅结构。在那里，它能使器件性能退化并产生结漏电问题
         - 4.铜不能很好地黏附在二氧化硅表面，会引起结构问题
     - Al alloys

       - 铝硅合金 --- 应对Al-problem1

         - 更倾向于与合金内部硅发生作用，而不是晶圆中的硅
       - 铝铜合金和铝钛合金 --- 应对Al-problem2
     - 难溶金属及其硅化物 ---应对Al-problem3
   - Metallization Techniques

     - PVD

       - Evaporation

         - Definition

           - \*Evaporation is based on the concept that there exists a finite “vapor pressure” above any material. The material either sublimes (direct solid to vapor transition) or evaporates (liquid to vapor transition).
           - Vapor Pressure

           ![](https://feishu.cn/file/KeNAbniAaoorKpxVo6fcdFc7nLd)
         - Types

           - Filament

             - A Thermal Evaporator Unit

             ![](https://feishu.cn/file/H2aTbjh0Bobg3axCmLdcPz0WnPb)

             - Advantages

               - Highest purity (Good for -) due to low pressures.
             - Disadvantages

               - Poor step coverage

                 - Reason: the directional nature of the evaporated material (shadowing).  evaporation cannot form continuous films for high aspect ratios AR.
                 - Solution

                   - Higher pressures
                   - Heating (resulting in surface diffusion)
                   - rotating  the substrates  (minimizing the shadowing)

                 ![](https://feishu.cn/file/CXJbbA7yboql1IxoudScanORn1d)
               - forming alloys can be difficult
               - lower throughput due to low vacuum.
           - E-beam

             - An E-beam Evaporator Unit

             ![](https://feishu.cn/file/XJbibQ2LAoEfLdxFZexcdYaDn1c)
       - Sputtering

         - Definition：A plasma at higher pressure is used to “knock” metal atoms out of a “target”. These energetic atoms deposition a wafer located near the target.

           - The process of directing high-energy ions to a target in a vacuum and remove target atoms. The deposition of these emitted atoms on the surface of substrate is called Sputter deposition.
           - This process is initiated by the bombardment(轰击) of positive ions, usually Ar + gas is used due to its low cost, chemical inertness and high sputtering yield provider ability.
           - The higher pressure produces better step coverage due to more random angled delivery.
           - The excess energy of the ions also aids in increasing the surface mobility (movement of atoms on the surface).
           - Takes place in an evacuated chamber with a low pressure of a rare gas such as argon backfilled in. The film is then formed on a substrate with a dc voltage applied between a metal target (the source of the film atoms) and substrate upon which the film is deposited. The voltage causes the gas to break down into Ar + ions and electrons, forming a glow discharge(辉光放电). Positively charged ions are accelerated and collide with the target, to sputter the target atom through momentum transfer. Some of it deposits on the substrate or sample.

           ![](https://feishu.cn/file/VPedbvAXfoCA6lxX3klcFdv8nAD)

           ![](https://feishu.cn/file/TFOzbQxp4oibBgxpECXcJjAlnnd)
         - Requirements

           - Ion beams and potentials

             - Ion beams and potentials extract ions from a plasma by means of a potential applied to the sputtering target. This sprayed plasma can be free when it occupies the entire processing volume.
           - Low Pressure (less than 5 m torr)

             - The pressure in the system must be low enough to prevent the sputtered particles from being subjected to excessive gas phase collisions.
           - Good vacuum

             - In order to maintain clean surfaces and prevent contamination from residual gas molecules, especially on the substrate, a good vacuum is required (< 10−5 Torr).
         - Types

           - 二极管(直流)
           - 二极管(射频RDI)
           - 三极管
           - 磁管控

             - Structure

             ![](https://feishu.cn/file/ELoqblTcoo6jsAxEbCvcYnbHnOb)

             - 优点

               - 最小化靶材料
               - 防止对淀积膜的污染
               - 提高淀积效率
               - 反应室压力更低，有利于淀积膜的清洁
               - 靶温度降低，有利于铝和铝合金的淀积
         - Application

           - Deposition of any solid is possible.
           - The vaporization source is provided by the sputtering target, which is steady and long-lasting.
           - Vaporization can take place from all sides of a solid surface. Sputtering the target in specific ways results in a large area vaporization source.
           - The sputtering target can give specialized vaporization geometries in some setups.
           - Surface preparation on-site is simple to add into the process.
           - Sputtering targets can be adapted to the surface of a substrate such as a cone or sphere.
           - It is a flexible method for producing specialized nanostructures, stable colloidal particles, metallic, semiconductor and magnetic nanoparticles on the liquid surfaces.
           - Films with ion assisted deposition can be used to make films for engineering applications, an appealing end to a product, and such ornamental films soak up a big part of the industry. For example, sanitary objects with a silver or gold finish contribute to the product’s appeal
         - Advantages

           - Better step coverage
           - less radiation damage than E-beam evaporation
           - easier to deposit alloys合金
         - Disadvantages

           - Some plasma damage including implanted argon.
           - Good for Ohmics, not Schottky diodes.
         - Threshold energy

           - Explanation

           ![](https://feishu.cn/file/PlMrbtDS5ogp5XxlL5PcElmInnb)
         - Film stress

           - The change in wafer deflection may be used to measure the stress in a deposited layer. This is typically measured using a reflected laser beam.
           - Calculation(详见PECVD)

           ![](https://feishu.cn/file/PGNhbewUdoCoYgxeKhbczebwn9b)
       - Comparison

       ![](https://feishu.cn/file/JZvCbfxuso9QokxQ1kbc9k0hnof)
     - CVD --- process for growing conformal layers on deep trenches.

       - 掺杂多晶硅

         - 掺杂目的：增强其导电性
         - 掺杂方式

           - 扩散
           - 离子注入
           - LPCVD中原位（in situ）掺杂---用于重掺杂
         - 掺杂首选：P磷

           - 原因：在Si中具有高固溶度
       - CVD难溶金属淀积---LPCVD 300℃ 可与铝金属化工艺兼容

         - 2WF6 + 3Si → 2W + 3SiF4
         - WF6 + 3H2 → W + 6HF
         - WF6 + 2SiH4 → WSi2 + 6HF + H2
         - TiCl4 + 2SiH4 → TiSi4 + 4HCl + 2H2
     - Electroplating(ECP电化学镀膜)

       - schematic

       ![](https://feishu.cn/file/MadIbt0hro1inyxxjuxcpOGfn02)

       - Ffeatures: 低成本， 低温
       - \*Seed种籽层：作为ECP的起始，以产生均匀、无孔洞铜膜
     - Copper Dual-damascene Process

       - Definition

         - 将金属(Cu)嵌入层间介质的嵌入式工艺
         - schematic

         ![](https://feishu.cn/file/BYj4bTlPToqOQax9K43cbEsBnMb)
       - Process

         - schematic

         ![](https://feishu.cn/file/Ui7QbD4Gmotze1xefgxcdtWlnEg)

         - (a) The inter layer dielectric is deposited and then patterned for the metal deposition.
         - (b) Metal is deposited, usually by electro plating.
         - (c) Excess metal is removed by planarization.
       - \*低k介质材料 --- 影响RC

         - SiO2通常为3.9左右，国际要求1.5\~2.0内
         - 低k材料

         ![](https://feishu.cn/file/X7Q4blqOeoQXO6xCdKGctripnAg)

         ![](https://feishu.cn/file/MiP5bTKxxoaIJjx4vPUc5L5fnMe)
       - \*阻挡层/衬垫层  Liner  --- Ta/ TaN

         - 解决Cu易扩散穿过SiO2层，引起器件电性能问题
     - \*Planarization

       - pliyimide Planarization Layers聚酰亚胺平坦化层

         - 增强SiO2膜的绝缘效果
         - 使用与涂光刻胶相同设备
         - 常用于IMD，有平坦性
       - Etchback Planarization反刻平坦化 --- 用于局部平整

         - Process

           - 1.金属线条形成后，在上面淀积一层厚的氧化物
           - 2.在氧化物上涂一层光刻胶
           - 3.使用等离子体刻蚀。首先，较薄的光刻胶先被刻蚀掉，并开始刻蚀氧化物。接着，较厚的光刻胶也被刻蚀掉，而且一些氧化物也被刻掉。这样综合效果是局部表面得以平坦化
           - schematic

           ![](https://feishu.cn/file/CAMcblwRroLjw7xXGEMcXgh2nYc)
       - CMP 化学机械抛光 ---- global planarization

         - 与晶圆抛光使用几乎相同工艺，但精度更高
         - Structure

         ![](https://feishu.cn/file/J6F8bJtvvocHncxxaUmcav7JnSg)

         ![](https://feishu.cn/file/VwuybAaIKo7OszxKFBXcLHSynwc)

         ![](https://feishu.cn/file/KhDRbOytJoiij0x0VswcjpefnAd)

         - Features

           - 可以达到晶圆表面整体平坦化
           - 研磨去除所有表面材料
           - 适用于多种材料的表面
           - 使高质量的大马士革工艺和铜金属层成为可能
           - 避免使用有毒气体
           - 是一种低成本工艺
         - 主要指标

           - 表面平整度
           - 表面机械条件
           - 表面化学性质
           - 表面洁净度
           - 生产率
           - 拥有成本
         - 主要参数

           - 研磨垫

             - 构成
             - 压力
             - 旋转速度
           - 机台旋转速度
           - 磨料浆

             - 流速
             - 化学成分
             - 材料选择
         - Post CMP cleaning: 保证晶圆的洁净
   - Applications

     - (1)控制电路速度：Gate and interconnection metallization controls the speed of the circuit by controlling   the resistance of the interconnection lines. For high speed operation, such resistance should be as small as possible.
     - (2)控制平带电压：The gate and interconnection metallization also controls flat band voltage VFB, which is essential to maintain a flat band condition
     - (3)提供稳定的欧姆接触：The contact metallization gives electrically and mechanically stable ohmic contact having contact resistance negligibly small compared to the device
     - (4)顶层金属提供外界互连：The top level metal is thick as it carries current which provides connection to the outside world.
     - (5)提供整流触点和扩散屏障：The metallization is used to, produce rectifying contacts and diffusion barriers between reacting metallic film
   - Special requirements of any new metallization

     - In VLSI, different new Metallization Process schemes for gate, interconnections, ohmic contacts are introduced. But the application of any new metallization scheme is tested in accordance with certain requirements as given below.

       - low resistivity
       - formation should be easy
       - easy for pattern generation to etched off
       - stable in oxidizing ambients
       - have surface smoothness
       - mechanically stable with low stress and good adherence.
       - not react with final metal.
       - not contaminate devices, wafers.
       - The device characteristics should be good enough.
   - Backside metallization(背金工艺)

     - Definition:一种在wafer背面淀积金属的工艺。目前背金蒸发使用的金属材料为钛（TI）、镍（NI）、银（AG）三种，蒸镀的顺序分别是钛层（1KA）、镍层（2KA）、银层（10KA）。
     - TI和Sl能很好的结合，但是电阻较高，Ti层(黏附层)厚度最薄。Ni作为中间黏合层(阻挡层)，不能太薄，最外一层镀AG层保护Ni层。
     - 工艺步骤为∶ TAPE→GRINDING → Si-Etch → DETAPE → EG-BOE →BACK-METAL
     - Requirements

       - (a) good ohmic contact between the semiconductor and the first metal layer;
       - (b) good physical adhesion between the silicon and the first metal layer and among the different metal layers to prevent detachment effects like peeling;
       - (c) formation of an intermetallic phase of the backside metallization with the solder material during the assembly process in the package.
     - Challenges

       - ensure these basic requirements with high reliability and low yield loss on thin wafers.
     - 背金工艺 - 知乎 ([zhihu.com](http://zhihu.com))
7. Microscopies

   - Human Eye

     - The resolution of a human eye is 200 μm(0.2 mm).
     - Limited field of view, limited light gathering power, limited resolution.
     - Has limited frequency response (visible wavelengths): Blue 435.8 nm, Green 546 nm, Red 700 nm
     - Cannot store an image.
   - Optical Microscope

     - Structure

       ![](https://feishu.cn/file/DGTObqqB3o8aJzxOCEvc920UnXd)
     - Features

       - A light microscope can typically magnify images up to 1000.
       - to resolve details down to 0.2 μm(200 nm).
     - Numerical Aperture

       ![](https://feishu.cn/file/YMhPbQH52oZDpYx1NO8cUWvgnDc)

       ![](https://feishu.cn/file/SJIrbUAaXoZWI6xNpuwcvRAwnzb)
     - Image via light vs electron

       ![](https://feishu.cn/file/Mo4mbxBzoony4zx8UAPcMeFPnHr)
   - SEM (Scanning Electron Microscope)

     - Features

       - an important electron microscopy technique that is capable of achieving a detailed visual image of a particle with high-quality and spatial resolution of 1 nm, that utilizes a beam of focused electrons with relatively low energy as an electron probe that is scanned in a regular manner over the specimen(样品).
       - The action of the electron beam stimulates emission of high-energy backscattered electrons and low-energy secondary electrons from the surface of the specimen.
       - Magnifications: extend up to 300,000 times.
       - largely employed to observe the surface phenomena of the materials.
       - The sample is shot in a SEM using high-energy electron, and the outcoming electrons/X-rays are analysed. These outcoming electrons/X-rays give information about ...... of a material

         - topography: the surface features of an object or “how it looks”, its texture, smoothness or roughness
         - morphology: the shape and size
         - composition: elements and compounds that constitute the material
         - orientation of grains
         - crystallographic information: the arrangement of atoms in the materials
     - Essential components of all SEMs

       - Electron Source ("Gun")
       - Electron Lenses
       - Sample StageDetectors for all signals of interest
       - Display / Data output devices
       - structure

       ![](https://feishu.cn/file/K8BTbKH2Iou0luxk6P5cAV33n3d)
     - Principles

       - An electron source(an electron gun) emits electrons that get accelerated by an applied voltage.
       - Magnetic lenses converge the stream of electrons into a focused beam, which then hits the sample surface in a fine, precise spot.
       - The electron beam then scans the surface of the specimen in a rectangular raster(矩形光栅).

         - Magnification can be increased by reducing the size of the scanned area on the specimen.
       - Detectors collect the backscattered and secondary electrons (SE).
       - The corresponding signals are measured and the values are mapped as variations in brightness on the image display.
       - The secondary electrons are more frequently used as read-out signal. They highlight the topography of the sample surface: bright areas represent edges while dark regions represent recesses(凹槽).
     - Infrastructure Requirements

       - Power Supply
       - Vacuum System
       - Cooling system
       - Vibration-free floor防震地板
       - Room free of ambient magnetic and electric fields
     - Applications

       - Routinely used to generate high-resolution images of shapes of objects (SEI) and to show spatial variations in chemical compositions显示化学成分的空间变化
       - Widely used to identify phases based on qualitative chemical analysis and/or crystalline structure. 定性化学分析和晶体结构识别
       - Precise measurement of very small features and objects down to 50 nm in size
       - equipped with diffracted backscattered electron detectors (EBSD), used to examine microfabric and crystallographic orientation in many materials.检查微结构和晶体取向
     - Advantages

       - 最广泛应用 highest breadth of applications in the study of solid materials
       - 表征材料性质critical in all fields that require characterization of solid materials.
       - 操作简单，界面友好Easy to operate, with user-friendly "intuitive" interfaces.
       - 需要最少样本准备Many applications require minimal sample preparation.
       - 数据采集迅速For many applications, rapid data acquisition
       - Portable digital data.Modern SEMs generate data in digital formats, which are highly portable.
       - No elaborate specimen-preparation techniques are required for examination(不需要详细的样品准备技术)
       - large and bulky specimens may be accommodated(可容纳大而笨重的样品).
     - Limitations

       - Solid Sample
       - Limited sample size

         - Max horizontal dimensions is usually on the order of 10 cm
         - vertical dimensions are generally much more limited and rarely exceed 40 mm.
       - 要求真空下稳定For most instruments samples must be stable in a vacuum on the order of 10^−5-10^−6torr.
       - the viewed object should withstand the vacuum within the chamber and the bombardment by the electrons.
       - Samples likely to outgas at low pressures are unsuitable for examination in conventional SEM’s.  (rocks saturated with hydrocarbons, "wet" samples such as coal, organic materials or swelling clays, and samples likely to decrepitate at low pressure)      However, low vacuum and environmental SEMs also exist, and many of these types of samples can be successfully examined in these specialized instruments.
   - TEM (Transmission Electron Microscope)

     - Features

       - A type of electron microscope.
       - A beam of electrons is transmitted through a specimen (less than 100 nm thick) to form an image.
       - An image is formed from the interaction of the electrons with the sample.
       - image at a significantly higher resolution than light microscopes (smaller de Broglie wavelength of electrons).
       - can capture fine detail, as small as a single column of atoms, which is thousands of times smaller than a resolvable object seen in a light microscope.
     - Structure

     ![](https://feishu.cn/file/ULKQbENrQoucHkxnYeZcgJb3nhg)

     - The image-producing system: which focus the electrons passing through the specimen to form a real, highly magnified image

       - the objective lens
       - movable specimen stage
       - the intermediate lens
       - the projector lenses
     - The electron gun: which produces the electron beam
     - The condenser system: which focuses the beam onto the object
     - The image-recording system section:which converts the electron image into some form perceptible to the human eye.

       - A fluorescent screen for viewing and focusing the image
       - A digital camera for permanent records
     - The Vacuum system section:

       - pumps
       - associated gauges and valves
       - power supplies

     - TEM vs SEM

       - Comparison

       ![](https://feishu.cn/file/WeLObVtgWozrbLxXWTkcQSo1n3c)

       ![](https://feishu.cn/file/EpXJbz82woxvm8xVAV5cNLVSnjg)

       - Similarities

         - Both SEM and TEM have in common some major components:

           - An electron source
           - Several electromagnetic and electrostatic lenses to control the shape and trajectory of the electron beam
           - Electron apertures
           - A sample chamber which is put under high-vacuum
       - Differences

         - TEM uses electrons that pass through the sample whereas SEM uses electrons that are reflected or knocked off from the sample.
         - Whereas SEM gives information about the surface of the analyzed object, TEM allows information to be obtained about the inner structure of the sample.
         - TEM exhibits a better resolution than SEM.
         - Compared to SEM, TEM has tighter requirements in terms of sample preparation and analysis conditions.
   - STM (Scanning Tunneling Microscope)

     - Introduction

       - A type of microscope used for 3-D imaging surfaces at the atomic level.
       - STM senses the surface by using an extremely sharp conducting tip that can distinguish features smaller than 0.1 nm with a 0.01 nm (10 pm) depth resolution.
       - This means that individual atoms can routinely be imaged and manipulated.

       ![](https://feishu.cn/file/Ns6CbRwoVor9xGxdDSZc1Yvvn9c)
     - Features

       - Use a sharpened, conducting tip with a bias voltage applied between the tip and the sample.
       - When tip is brought within a short distance of a surface ( ≈ 1nm), electrons begin to tunnel and a current flows
       - 成像基础：The tunneling current varies with distance of tip from surface
       - Can not image non-conducting materials. Imaging with sub-Angstrom-precision (0.01nm) vertically and atomic resolution laterally (0.1nm).
       - Scanning of samples in constant height (current is the dataset) or constant current (vertical motion of scanner is the dataset) mode.
     - Tunneling Effect

       - schematic

       ![](https://feishu.cn/file/JxRPb2j55oqBxhxi79qc5MDQnib)

       - The basis of STM is the quantum tunneling effect: when energy of an electron exceeds its total energy, it can penetrate regions which are imoossible to classical physics
       - When two conductors are brought close to each other by 1 nm or more, and a potential differences is created between them, the electrons are likely tunnel through the potential barrier between two conductors.

       ![](https://feishu.cn/file/Pxq1bLs7modOqCxHXFMcLS8Mnwg)

       - A tunneling current occurs when electrons move through a barrier that they shouldn't be able to move through in classical physics.
       - In classical physics, if you don't have enough energy to move over a barrier, you won't.
       - In quantum mechanical world, electrons have wavelike properties. These waves don't end suddenly at a wall or barrier but taper off quickly. lf the barrier is thin enough, the probability function can expand into the next region, through the barrier.
     - Evaluation

     ![](https://feishu.cn/file/NDqrbqYDSofofYxBF0acqPMLnPf)
   - AFM (Atomic Force Microscope)/SFM(Scanning Force Microscope)

     - Introduction

       - a high-resolution form of scanning probe microscopy
       - AFM was invented by Binning, Quate, and Gerber in 1986 as an extension of the STM to measure forces and non-conducting samples.
       - AFM follows the concept of a stylus profiler
       - schematic

       ![](https://feishu.cn/file/RlLOb9zqXonhGExbVCTczN01nNd)

       - features

         - AFM performs surface sensing by using a cantilever

           - Cantilever: an element , made of a rigid block like a beam or plate, that attaches to the end of support, from which it protrudes making a perpendicularly flat connection that is vertical like a wall
         - The cantilever has a sharp tip which scans over the sample surface, by forming an attractive force between the surface and the tip when it draws closer to the sample surface.

           - usuually in the form of Van Der Waal forces but also can be a number of others such as electrostatic and hydrophobic/hydrophilic
         - When it draws very close making contact with the surface of the sample, a repulsive force gradually takes control making the cantilever avert from the surface.
         - During the deflection of the cantilever away from the sample surface, there is a change in direction of reflection of the beam and a laser beam detects the aversion(排斥), by reflecting off a beam from the flat surface of the cantilever.
         - Using a positive-sensitive photo-diode, it tracks these changes of deflection and change in direction of the reflected beam and records them.

           - \*(PSPD:a component that is based on silicon PIN diode technology        and is used to measure the position of the integral focus of an incoming light signal)
         - AFM takes the image of the surface topography of the sample by force by scanning the cantilever over a section of interest.
         - Depending on how raised or low the surface of the sample is, it determines the deflection of the beam (monitored by the PSDP).
         - Has a feedback loop that controls the length of the cantilever tip just above the sample surface, therefore, it will maintain the laser position thus generating an accurate imaging map of the surface of the image.
     - Applications

       - AFM is particularly versatile in its applications since it can be used in ambient temperatures and many different environments.
       - It can be used in many different areas to analyze different kinds of samples such as semiconductors, polymers, nanoparticles, biotechnology, and cells amongst others.
       - The most common application of AFM is for morphological studies in order to attain an understanding of the topography of the sample.
       - Since it is common for the material to be in solution, AFM can also give the user an idea of the ability of the material to be dispersed as well as the homogeneity of the particles within that dispersion(粒子在分散中的均匀性).
       - It also can provide a lot of information about the particles being studied such as particle size, surface area, electrical properties, and chemical composition.
       - Certain tips are capable of determining the principal mechanical, magnetic, and electrical properties of the material.

         - For example, in magnetic force microscopy (MFM) the probe has a magnetic coating that senses magnetic, electrostatic, and atomic interactions with the surface. This type of scanning can be performed in static or dynamic mode and depicts the magnetic structure of the surface.
     - Evaluation

     ![](https://feishu.cn/file/WjulbSNSuo92HSxhE6Scb0hKnkd)
   - Conclusion

   ![](https://feishu.cn/file/MQ9MbCPnKoilJjxQEvZcDxTRnjf)
8. Doping

   - Definition

     - Doping refers to the addition of specific impurities to a semiconductor to modify its electrical properties.
     - In microfabrication the commonly used material is silicon. Pure Si (intrinsic Si) is a poor conductor with a negative temperature coefficient of resistance (i.e. resistance decreases with rise in temperature) due to thermal generation of electrons and holes.
     - Doping helps in exponentially increasing the conductivity and also produces a stable, temperature independent, resistance around room temperature.
     - Doped or extrinsic semiconductors can be p or n type depending on the nature of the impurity atom.
     - The starting wafers in IC manufacturing are usually p or n type doped wafers. To form devices like transistors, diodes, or resistors, specific regions of the wafer must be doped with specific amounts and types of impurities.
   - Types of doping

     - Thermal diffusion: the maximum concentration is at the surface and dopants diffuse into the wafer

       - Process

         - Deposition:

           - dopant atoms are introduced at the wafer surface.
           - The dopant atoms are introduced at the wafer surface, and they diffuse into the wafer.

           ![](https://feishu.cn/file/JyvObWkeNo5cPYxknBbc2PF2nwE)
         - Drive-in:

           - the dopant atoms then diffuse into the wafer to create the required concentration gradient.
           - A cross-section schematic showing the final concentration  distribution.

           ![](https://feishu.cn/file/OX3LbEM4MoFoLHxRci8cceJYnee)
     - Ion implantation: the dopants are embedded below the surface

-
