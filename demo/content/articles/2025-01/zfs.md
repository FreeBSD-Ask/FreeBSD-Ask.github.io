+++
title = "zfs 速查手册"
template = "page.html"
weight = 4
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/zfs.md"
nav_key = "articles/2025-01/zfs"
edit_path = "2025-01/zfs.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "FreeBSD 特色开发项目（滚动更新）", path = "@/articles/2025-01/di-1.7-jie-freebsd-zi-xiang-mu.md" }
next = { title = "FreeBSD 16.0 开发计划", path = "@/articles/2026/16.0.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "zfs 速查手册\nzfs 速查手册 { zfs 速查手册} 原文链接：OpenZFS Cheat Sheet 作者：Benedict Reuschling (benedict@reuschling.org) 原发布时间：2025 年 3 月 存储池配置 { 存储池配置} 单个磁盘 无冗余，挂载为 ，无需在 中添加条目。 条带（RAID 0） 无冗余，任意一块磁盘损坏都会导致数据全部丢失。性能高，所有磁盘的容量都可使用。 镜像（RAID 1） 可容忍 1 块磁盘故障，VDEV 在 的输出中显示为 ，读取时所有磁盘并行工作，写入较慢，总容量低于 RAID 0。 单奇偶校验（RAID Z1） 至少需要 3 块磁盘，可容忍 1 块磁盘故障。奇偶校验信息分布在所有磁盘上，读写速度快，性能相当，总容量的 66% 可用。在 的输出中显示为 VDEV 。 双奇偶校验（RAID Z2） 每个 VDEV 可容忍 2 块磁盘故障，比 RAID Z1 慢，需要 4 块磁盘，可用容量为 50%。 RAID10 至少需要 4 块磁盘，可容忍 2 块磁盘故障（每个 VDEV 各 1 块）。读取速度快，写入速度是读取速度的一半，容量为 50%，在冗余性、容量和性能之间取得了良好的折中。 三奇偶校验（RAID Z3） 比 RAID Z2 稍慢，每个 VDEV 可容忍 3 块磁盘故障，至少需要 5 块磁盘，可用容量为 40%。 显示存\nzfs 速查手册 {#zfs-速查手册}\n存储池配置 {#存储池配置}\n显示存储池状态 {#显示存储池状态}\n特殊 VDEV {#特殊-vdev}\n**二级 ARC（L2ARC）** {#二级-arc-l2arc}\n**ZFS 意图日志（ZFS intent log, ZIL）** {#zfs-意图日志-zfs-intent-log-zil}\n**备用盘（Spare）** {#备用盘-spare}\n**存储池扩展** {#存储池扩展}\n**将单磁盘存储池转换为 RAID1** {#将单磁盘存储池转换为-raid1}\n**替换故障磁盘** {#替换故障磁盘}\n**存储池导入/导出** {#存储池导入-导出}\n**导出存储池** {#导出存储池}\n**导入存储池** {#导入存储池}\n**ZFS 数据集** {#zfs-数据集}\n**创建数据集** {#创建数据集}\n**显示数据集信息** {#显示数据集信息}\n**显示存储池可用空间** {#显示存储池可用空间}\n**重命名数据集** {#重命名数据集}\n**销毁数据集** {#销毁数据集}\n**属性管理** {#属性管理}\n**显示属性** {#显示属性}\n**修改属性** {#修改属性}\n**自定义属性** {#自定义属性}\n**数据完整性检查（Scrub）** {#数据完整性检查-scrub}\n**卷（Volumes）** {#卷-volumes}\n**创建卷** {#创建卷}\n**创建稀疏卷（Sparse Volume）** {#创建稀疏卷-sparse-volume}\n**配额（Quota）** {#配额-quota}\n**定义配额** {#定义配额}\n**用户和组配额** {#用户和组配额}\n**显示配额信息** {#显示配额信息}\n**移除配额** {#移除配额}\n**预留空间（Reservation）** {#预留空间-reservation}\n**定义预留空间** {#定义预留空间}\n**显示预留空间** {#显示预留空间}\n**移除预留空间** {#移除预留空间}\n**快照（Snapshots）** {#快照-snapshots}\n**创建快照** {#创建快照}\n**显示快照** {#显示快照}\n**显示自上次快照以来的写入数据量** {#显示自上次快照以来的写入数据量}\n**比较快照** {#比较快照}\n**快照回滚（Snapshot Rollback）** {#快照回滚-snapshot-rollback}\n**挂载快照（Snapshot Mounting）** {#挂载快照-snapshot-mounting}\n**删除快照（Snapshot Deletion）** {#删除快照-snapshot-deletion}\n**模拟删除（Dry Run）** {#模拟删除-dry-run}\n**递归删除快照** {#递归删除快照}\n**删除快照范围（Delete Range）** {#删除快照范围-delete-range}\n**快照保护（ZFS Holds）** {#快照保护-zfs-holds}\n**创建快照保护（Hold）** {#创建快照保护-hold}\n**递归列出快照的所有 Holds** {#递归列出快照的所有-holds}\n**解除快照保护（Release Hold）** {#解除快照保护-release-hold}\n**克隆（Clones）** {#克隆-clones}\n**创建克隆** {#创建克隆}\n**解除克隆对原快照的依赖（Promote Clone）** {#解除克隆对原快照的依赖-promote-clone}\n**删除克隆（Clone Removal）** {#删除克隆-clone-removal}\n**加密（Encryption）** {#加密-encryption}\n**创建加密数据集（Create Encrypted Dataset）** {#创建加密数据集-create-encrypted-dataset}\n**查看加密状态（Load Status）** {#查看加密状态-load-status}\n**加载密钥（Load Key）** {#加载密钥-load-key}\n**权限委派（Delegation）** {#权限委派-delegation}\n**授权用户（Delegate Permission to User）** {#授权用户-delegate-permission-to-user}\n**查看现有权限（Display Delegations）** {#查看现有权限-display-delegations}\n**撤销用户权限（Remove Delegation）** {#撤销用户权限-remove-delegation}\n**授权给用户组（Delegate Permission to Group）** {#授权给用户组-delegate-permission-to-group}\n**允许用户委派权限（Delegate Permission to Delegate）** {#允许用户委派权限-delegate-permission-to-delegate}\n**创建权限集合（Create a Set of Permissions）** {#创建权限集合-create-a-set-of-permissions}\n**应用权限集合（Use Permission Set for Delegations）** {#应用权限集合-use-permission-set-for-delegations}\n**快照发送与接收（Sending and Receiving Snapshots）** {#快照发送与接收-sending-and-receiving-snapshots}\n**将快照写入文件（Write Snapshot to a File）** {#将快照写入文件-write-snapshot-to-a-file}\n**从快照创建数据集（Create Dataset from Snapshot）** {#从快照创建数据集-create-dataset-from-snapshot}\n**不经中间文件复制（Replication Without Intermediary File）** {#不经中间文件复制-replication-without-intermediary-file}\n**通过 SSH 复制（Replication via SSH）** {#通过-ssh-复制-replication-via-ssh}\n**发送与接收权限（Send and Receive Permissions）** {#发送与接收权限-send-and-receive-permissions}\n**发送权限（Send Permissions）** {#发送权限-send-permissions}\n**接收权限（Receive Permissions）** {#接收权限-receive-permissions}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# zfs 速查手册 {#zfs-速查手册}

- 原文链接：[OpenZFS Cheat Sheet](https://freebsdfoundation.org/blog/openzfs-cheat-sheet/)
- 作者：Benedict Reuschling (benedict@reuschling.org)
- 原发布时间：2025 年 3 月

![](https://github.com/user-attachments/assets/5e63f6dd-1e88-40d8-af30-dbfc9f83c56d)


### 存储池配置 {#存储池配置}

**单个磁盘**  
无冗余，挂载为 `/mypool`，无需在 `/etc/fstab` 中添加条目。  

```sh,label=sh
zpool create mypool disk1
```

**条带（RAID-0）**  
无冗余，任意一块磁盘损坏都会导致数据全部丢失。性能高，所有磁盘的容量都可使用。  

```sh,label=sh
zpool create mystripe disk1 disk2
```

**镜像（RAID-1）**  
可容忍 1 块磁盘故障，VDEV 在 `zpool status` 的输出中显示为 `mirror-0`，读取时所有磁盘并行工作，写入较慢，总容量低于 RAID-0。  

```sh,label=sh
zpool create mymirror mirror disk1 disk2
```

**单奇偶校验（RAID-Z1）**  
至少需要 3 块磁盘，可容忍 1 块磁盘故障。奇偶校验信息分布在所有磁盘上，读写速度快，性能相当，总容量的 66% 可用。在 `zpool status` 的输出中显示为 VDEV `raidz1-0`。  

```sh,label=sh
zpool create paritypool raidz disk1 disk2 disk3
```

**双奇偶校验（RAID-Z2）**  
每个 VDEV 可容忍 2 块磁盘故障，比 RAID-Z1 慢，需要 4 块磁盘，可用容量为 50%。  

```sh,label=sh
zpool create myraidz2 raidz2 disk1 disk2 disk3 disk4
```

**RAID10**  
至少需要 4 块磁盘，可容忍 2 块磁盘故障（每个 VDEV 各 1 块）。读取速度快，写入速度是读取速度的一半，容量为 50%，在冗余性、容量和性能之间取得了良好的折中。  

```sh,label=sh
zpool create myr10 mirror disk1 disk2 mirror disk3 disk4
```

**三奇偶校验（RAID-Z3）**  
比 RAID-Z2 稍慢，每个 VDEV 可容忍 3 块磁盘故障，至少需要 5 块磁盘，可用容量为 40%。  

```sh,label=sh
zpool create myz3 raidz3 disk1 disk2 disk3 disk4 disk5
```

### 显示存储池状态 {#显示存储池状态}

**显示存储池状态**，包括磁盘配置、错误信息、适用的更新以及上次 scrub 时间（若有）

```sh,label=sh
zpool status
```

**显示存储池容量、已用空间和可用空间**  

```sh,label=sh
zpool list
```

**显示存储池 I/O 统计信息**  

```sh,label=sh
zpool iostat
```

选项：

- `-v` 显示各个设备  
- `-w` 显示 I/O 延迟  
- `-r` 显示请求大小直方图  
- `-l` 显示等待时间统计  
- `-q` 显示队列统计  

**显示存储池的管理命令历史**  

```sh,label=sh
zpool history
```

选项：

- `-l` 详细格式  
- `-i` 显示事务组等事件  

**获取存储池属性及其值，并可使用 `zpool set` 修改默认值**  

```sh,label=sh
zpool get
```

### 特殊 VDEV {#特殊-vdev}

#### **二级 ARC（L2ARC）** {#二级-arc-l2arc}

当数据不再适合放在 ZFS 主内存缓存（ARC，即自适应替换缓存）里时，L2ARC 就充当快速的读取缓存，之后的读取由 L2ARC 完成。要想见效，需要使用高速存储设备（如闪存）。用 `cache` 关键字可以把这类设备添加到存储池。  

```sh,label=sh
zpool add mypool cache /dev/nda0
```

#### **ZFS 意图日志（ZFS intent log, ZIL）** {#zfs-意图日志-zfs-intent-log-zil}

把同步写入转为异步写入（不影响读取），让应用程序更快确认数据已写入，作用类似数据库事务日志。一旦写入的数据落到存储池底层介质上，ZIL 中的内容就会清除。ZIL 需要快速存储设备，但不需要很大容量。用 `log` 关键字可以把设备添加到存储池。  

```sh,label=sh
zpool add mypool log /dev/nda1
```

#### **备用盘（Spare）** {#备用盘-spare}

备用盘在替换故障磁盘之前不承担 I/O，替换可由人工完成，也可由外部故障管理软件完成。用 `spare` 关键字添加备用盘。  

```sh,label=sh
zpool add mypool spare /dev/nda2
```

---

### **存储池扩展** {#存储池扩展}

#### **将单磁盘存储池转换为 RAID1** {#将单磁盘存储池转换为-raid1}

为单磁盘存储池设备 `/dev/nda0` 添加镜像磁盘 `/dev/nda1`：  

```sh,label=sh
zpool attach mypool mirror /dev/nda0 /dev/nda1
```

#### **替换故障磁盘** {#替换故障磁盘}

将存储池中的故障磁盘 `/dev/nda2` 替换为设备 `/dev/nda3`：  

```sh,label=sh
zpool replace mypool /dev/nda2 /dev/nda3
```

---

### **存储池导入/导出** {#存储池导入-导出}

#### **导出存储池** {#导出存储池}

先完成并关闭 I/O 操作，再从文件系统层次结构中卸载存储池。之后可接到其他系统上导入，以恢复存储池状态。  

```sh,label=sh
zpool export mypool
```

#### **导入存储池** {#导入存储池}

将存储池导入当前系统。  

- **扫描 ZFS 存储池标识**  

```sh,label=sh
  zpool import
```

- **通过 ID 或名称导入存储池**  

```sh,label=sh
  zpool import mypool
```

- **重命名存储池**  

```sh,label=sh
  zpool import oldname newname
```

- **把导入的存储池挂载到其他路径（避免遮蔽现有的存储池）**  

```sh,label=sh
  zpool import -R /media mypool
```

- **以只读模式导入存储池**  

```sh,label=sh
  zpool import -o readonly mypool
```

- **尝试恢复最近销毁的存储池**  

```sh,label=sh
  zpool import -D mypool
```

---

### **ZFS 数据集** {#zfs-数据集}

数据集建立在存储池之上，并占用存储池的空间，访问路径形如 `mypool/data`。每创建一个存储池，都会默认生成一个同名的顶级数据集。例如，执行以下命令：  

```sh,label=sh
zpool create test disk1
```

将创建一个名为 `test` 的存储池和数据集，顶级数据集挂载在 `/test`，其下还可以包含子数据集。  

#### **创建数据集** {#创建数据集}

创建一个名为 `ds` 的新数据集，大部分属性继承自父数据集：  

```sh,label=sh
zfs create mypool/ds
```

创建多个数据集：  

```sh,label=sh
zfs create -p mypool/home/fred
```

---

### **显示数据集信息** {#显示数据集信息}

**列出已用空间、可用空间和挂载点**  

```sh,label=sh
zfs list
```

**按 ZFS 路径显示数据集**  

```sh,label=sh
zfs list mypool/ds
```

**列出数据集及其子数据集**  

```sh,label=sh
zfs list -r mypool/ds
```

**限制显示数据集的层级深度**  

```sh,label=sh
zfs list -d 1 mypool/home
```

**仅显示数据集名称**  

```sh,label=sh
zfs list -o name mypool/home
```

**移除输出头部**  

```sh,label=sh
zfs list -Ho name mypool/home
```

**修改显示顺序**  

```sh,label=sh
zfs list -o used,avail,refer,name
```

**按列排序**  

```sh,label=sh
zfs list -rs refer mypool/home
```

**倒序排列**  

```sh,label=sh
zfs list -rS refer mypool/home
```

### **显示存储池可用空间** {#显示存储池可用空间}

列出每个数据集及其子数据集可用的和已用的空间，包括快照和任何预留空间：  

```sh,label=sh
zfs list -o space
```

**推荐**：使用该命令代替 `df -h`。  

---

### **重命名数据集** {#重命名数据集}

重命名数据集或在存储池层次结构内移动数据集，类似于 Unix `mv` 命令：  

```sh,label=sh
zfs rename mypool/home/fred mypool/home/eva
```

---

### **销毁数据集** {#销毁数据集}

**先模拟销毁**：  

```sh,label=sh
zfs destroy -nv mypool/old
```

**输出**：  

```
would destroy mypool/old
```

**执行销毁并显示结果**：  

```sh,label=sh
zfs destroy -v mypool/old
```

**输出**：  

```
will destroy mypool/old
```

**递归销毁数据集及其子数据集**：  

```sh,label=sh
zfs destroy -r mypool/testdata
```

---

### **属性管理** {#属性管理}

数据集之所以灵活，是因为大部分属性都继承自父数据集，子数据集也可以按需覆盖。只能修改 `SOURCE` 列为 `default` 的属性；存储池属性同理。  

#### **显示属性** {#显示属性}

查看存储池和数据集属性的方式有多种：  

- **查看存储池的属性**  

```sh,label=sh
  zpool get all mypool
```

- **查看数据集的所有属性**  

```sh,label=sh
  zfs get all mypool/dataset
```

- **查看单个属性（容量）**  

```sh,label=sh
  zpool get capacity mypool
```

- **查看多个属性**  

```sh,label=sh
  zpool get capacity,health mypool
```

#### **修改属性** {#修改属性}

- **禁用访问时间更新**：  

```sh,label=sh
  zfs set atime=off mypool
```

- **更改挂载点**：  

```sh,label=sh
  zfs set mountpoint=/media mypool/ds
```

#### **自定义属性** {#自定义属性}

可为数据集定义自定义属性（`key=value`），数据集会继承这些属性，但可更改其值。  

- **创建自定义属性**：  

```sh,label=sh
  zfs set warranty:expires=2048/04/20 mypool
```

- **列出自定义属性**：  

```sh,label=sh
  zfs get warranty:expires mypool
```

- **重置属性值**：  

```sh,label=sh
  zfs inherit warranty:expires mypool
```

- **删除自定义属性**：  

```sh,label=sh
  zfs inherit -r warranty:expires mypool
```

---

### **数据完整性检查（Scrub）** {#数据完整性检查-scrub}

ZFS 存储数据时会把校验和一并存下，整个数据集层次结构都如此。I/O 错误、驱动程序异常、内存故障、电缆损坏等因素，都可能让校验和对不上。  

只要存储池（VDEV）有足够的冗余，比如镜像或 RAID-Z，ZFS 就能发现这些错误并加以纠正（**自愈**）。  

建议 **每月对存储池运行一次 scrub**，重新计算校验和。校验和不一致时，ZFS 会向冗余 VDEV 索取正确的数据，核对无误后修正。  

**启动 Scrub**：  

```sh,label=sh
zpool scrub mypool
```

**查看 Scrub 进度和错误信息**：  

```sh,label=sh
zpool status
```

**ZFS 无需 `fsck`**，因为 ZFS 自带数据完整性检查机制。

### **卷（Volumes）** {#卷-volumes}

ZFS 卷使用连续的存储池空间，可通过 iSCSI 在网络上导出。用非 ZFS 文件系统格式化卷时，该文件系统会自动用上 ZFS 的全部底层功能。  

---

### **创建卷** {#创建卷}

**创建一个 10GB 的 ZFS 卷**：  

```sh,label=sh
zfs create -V 10G mypool/vol1
```

---

### **创建稀疏卷（Sparse Volume）** {#创建稀疏卷-sparse-volume}

稀疏卷是 **超分配** 的卷，不会立即占用预留空间，而是随着数据的增长逐步填充。  

**创建一个 1PB（1 PB）稀疏卷**：  

```sh,label=sh
zfs create -V 1P -s mypool/sparse1PBvol
```

### **配额（Quota）** {#配额-quota}

默认情况下，每个数据集都可以用完整个存储池的空间。配额则把它限制在用户设定的额度内。ZFS 会 **严格** 执行配额，拦截所有超出配额的写入。  

---

### **定义配额** {#定义配额}

ZFS **默认无配额**。可使用 `zfs set` 命令为特定数据集设置配额：  

```sh,label=sh
zfs set quota=10G mypool/dataset
```

该配额适用于该数据集及其子数据集（包括未来创建的子数据集）。这些数据集 **共享** 配额总量。  

如果仅想限制 **父数据集本身**，不影响子数据集，则使用 `refquota`：  

```sh,label=sh
zfs set refquota=10G mypool/dataset
```

#### **用户和组配额** {#用户和组配额}

- **限制特定用户或守护进程的存储空间**：

```sh,label=sh
  zfs set userquota@fred=10G mypool/home/fred
```

- **限制某个用户组的存储空间**：

```sh,label=sh
  zfs set groupquota@projectX=100G mypool/projectX
```

---

### **显示配额信息** {#显示配额信息}

- **查询数据集的配额**：

```sh,label=sh
  zfs get quota mypool/dataset
```

- **查询 `refquota`**：

```sh,label=sh
  zfs get refquota mypool/home/fred
```

- **查询用户配额**：

```sh,label=sh
  zfs userspace mypool/home/fred
```

- **查询组配额**：

```sh,label=sh
  zfs groupspace mypool/projectX
```

---

### **移除配额** {#移除配额}

取消数据集的配额（`refquota` 同理）：  

```sh,label=sh
zfs set quota=none mypool/home/fred
```

---

### **预留空间（Reservation）** {#预留空间-reservation}

预留（Reservation）保证存储池中留有一定量的可用空间，无论其他数据集用了多少。这部分空间不再供其他用途使用，但可以防止单个数据集占满整个池，也便于做容量规划。  

#### **定义预留空间** {#定义预留空间}

使用 `reservation` 属性设置数据集的预留空间：  

```sh,label=sh
zfs set reservation=100G mypool/home
```

预留空间 **对子数据集同样生效**。如果只想让该数据集本身预留，而不影响子数据集，则使用 `refreservation`：  

```sh,label=sh
zfs set refreservation=10G mypool/home/eve
```

#### **显示预留空间** {#显示预留空间}

- **查看数据集的预留空间**：  

```sh,label=sh
  zfs get reservation mypool/home/eve
```

- **查看 `USEDREFRESERV` 列中的预留空间**：  

```sh,label=sh
  zfs list -o space
```

#### **移除预留空间** {#移除预留空间}

将 `reservation` 或 `refreservation` 设为 `none`：  

```sh,label=sh
zfs set reservation=none mypool/home/eve
```

---

### **快照（Snapshots）** {#快照-snapshots}

快照可以 **快速保存数据集在某一时刻的只读状态**，需要时回滚，就能把数据集恢复到该时刻。不必整体回滚，也能从快照中单独恢复文件。  

为此，ZFS 提供隐藏的 `.zfs` 目录，可以只读访问单个文件。  

---

### **创建快照** {#创建快照}

- **创建快照**：  

```sh,label=sh
  zfs snapshot mypool/ds@mysnapshot
```

- **简写命令**：  

```sh,label=sh
  zfs snap mypool/ds@mysnapshot
```

- **递归创建快照（包含所有子数据集）**：  

```sh,label=sh
  zfs snap -r mypool/ds@mysnapshot
```

---

### **显示快照** {#显示快照}

- **列出所有快照**：  

```sh,label=sh
  zfs list -t snap mypool/ds
```

- **列出数据集及其所有子数据集的快照**：  

```sh,label=sh
  zfs list -rt snap mypool/ds
```

---

### **显示自上次快照以来的写入数据量** {#显示自上次快照以来的写入数据量}

- `written` 属性显示自上次快照以来写入的数据量。  
- 结合 `used` 和 `referenced` 属性，可以很好地了解所需的存储池空间：  

```sh,label=sh
zfs list -rt all -o name,used,refer,written mypool
```

---

### **比较快照** {#比较快照}

使用 `zfs diff` 比较当前数据集与某个快照之间的更改：  

```sh,label=sh
zfs diff mypool/ds@backup
```

**输出说明**：

| 符号 | 说明 |
|:------:|:------|
| `+` | 新增文件 |
| `-` | 删除文件 |
| `M` | 修改文件 |
| `R` | 重命名文件（应用于目录时表示元数据更改） |

对比 **两个快照** 之间的更改：  

```sh,label=sh
zfs diff mypool/ds@backup1 mypool/ds@backup2
```

### **快照回滚（Snapshot Rollback）** {#快照回滚-snapshot-rollback}

回滚会 **丢弃数据集当前的状态**，回到指定快照时的状态。该快照之后创建的数据也会一并删除。  

```sh,label=sh
zfs rollback mypool/ds@backup2
```

如果要回滚到更早的快照，**必须先使用选项 `-r` 删除所有中间快照**：  

```sh,label=sh
zfs rollback -r mypool/ds@backup1
```

---

### **挂载快照（Snapshot Mounting）** {#挂载快照-snapshot-mounting}

可将快照 **以只读方式** 挂载到文件系统：  

```sh,label=sh
mount -t zfs mypool/ds@backup /mnt/backup
```

---

### **删除快照（Snapshot Deletion）** {#删除快照-snapshot-deletion}

#### **模拟删除（Dry Run）** {#模拟删除-dry-run}

建议先执行 **模拟删除**（选项 `-n`）查看即将删除的内容，配合 `-v` 显示详细信息：  

```sh,label=sh
zfs destroy -vn mypool/ds@backup
```

如果确认无误，去掉 `-n` 选项执行删除：  

```sh,label=sh
zfs destroy -v mypool/ds@backup
```

#### **递归删除快照** {#递归删除快照}

删除指定快照及其所有子快照：  

```sh,label=sh
zfs destroy -rv mypool/ds@backup
```

#### **删除快照范围（Delete Range）** {#删除快照范围-delete-range}

假设快照列表如下：

```sh,label=sh
mypool@a  
mypool@b  
mypool@c  
mypool@d  
mypool@e  
```

- **删除快照 `@b` 至 `@d`（含 `@d`）**：

```sh,label=sh
  zfs destroy -v mypool@b%d
```

- **删除 `@b` 及其后所有快照**：

```sh,label=sh
  zfs destroy -v mypool@b%
```

- **删除 `@b` 及之前的所有快照**：

```sh,label=sh
  zfs destroy -v mypool@%b
```

---

### **快照保护（ZFS Holds）** {#快照保护-zfs-holds}

ZFS 可以为快照设置 **保护标记**（tag），带标记的快照不能删除。一个快照可以有 **多个** 标记，只有 **把所有标记都解除**，快照才能删除。  

#### **创建快照保护（Hold）** {#创建快照保护-hold}

```sh,label=sh
zfs hold keepme mypool/home@important
```

#### **递归列出快照的所有 Holds** {#递归列出快照的所有-holds}

```sh,label=sh
zfs holds -r mypool/home@important
```

#### **解除快照保护（Release Hold）** {#解除快照保护-release-hold}

```sh,label=sh
zfs release keepme mypool/home@important
```

---

### **克隆（Clones）** {#克隆-clones}

克隆是 **可写的快照副本**，克隆数据集 **包含原快照的全部数据**。  

#### **创建克隆** {#创建克隆}

```sh,label=sh
zfs clone mypool/ds@backup mypool/myclone
```

克隆数据集的 `origin` 属性指向其 **来源快照**：  

```sh,label=sh
zfs get origin mypool/myclone
```

#### **解除克隆对原快照的依赖（Promote Clone）** {#解除克隆对原快照的依赖-promote-clone}

只要还有依赖它的克隆，ZFS 就 **不允许删除** 该快照。要删除原快照，必须 **先把克隆提升为完整数据集**（`promote`）：  

```sh,label=sh
zfs promote mypool/myclone
```

此时：

- `origin` 属性消失
- 该快照成为克隆的新基础
- 原快照可安全删除  

#### **删除克隆（Clone Removal）** {#删除克隆-clone-removal}

可像删除普通数据集一样删除克隆：  

```sh,label=sh
zfs destroy mypool/myclone
```

### **加密（Encryption）** {#加密-encryption}

ZFS 支持数据集加密，每个数据集可以使用独立的密钥。部分元数据保持未加密，以便运行 **scrub** 等操作。  

#### **创建加密数据集（Create Encrypted Dataset）** {#创建加密数据集-create-encrypted-dataset}

设置数据集的加密密码：  

```sh,label=sh
zfs create -o encryption=on -o keyformat=passphrase -o keylocation=prompt mypool/secret
```

#### **查看加密状态（Load Status）** {#查看加密状态-load-status}

获取密钥状态：  

```sh,label=sh
zfs get keystatus mypool/secret
```

#### **加载密钥（Load Key）** {#加载密钥-load-key}

解锁数据集：  

```sh,label=sh
zfs load-key mypool/secret
```

---

### **权限委派（Delegation）** {#权限委派-delegation}

ZFS 允许把 **ZFS 命令的权限** 委派给非 root 用户。  

#### **授权用户（Delegate Permission to User）** {#授权用户-delegate-permission-to-user}

授予用户 `joe` 对 `atime` 属性的修改权限：  

```sh,label=sh
zfs allow -u joe atime mypool/dataset
```

#### **查看现有权限（Display Delegations）** {#查看现有权限-display-delegations}

```sh,label=sh
zfs allow mypool/dataset
```

#### **撤销用户权限（Remove Delegation）** {#撤销用户权限-remove-delegation}

移除 `joe` 的 `compression` 权限：  

```sh,label=sh
zfs unallow -u joe compression mypool/dataset
```

#### **授权给用户组（Delegate Permission to Group）** {#授权给用户组-delegate-permission-to-group}

授予 `mygroup` 组 `atime` 属性权限：  

```sh,label=sh
zfs allow -g mygroup atime mypool/dataset
```

#### **允许用户委派权限（Delegate Permission to Delegate）** {#允许用户委派权限-delegate-permission-to-delegate}

把权限再委派给他人：ZFS 只允许委派你自己拥有的权限。授予 `jill` 再委派权限的能力，让她能为其他用户管理数据集权限：  

```sh,label=sh
zfs allow -u jill allow mypool/dataset
```

#### **创建权限集合（Create a Set of Permissions）** {#创建权限集合-create-a-set-of-permissions}

创建权限集合 `@myset`，包含 `mount`、`snapshot`、`rollback` 和 `destroy` 权限：  

```sh,label=sh
zfs allow -s @myset mount,snapshot,rollback,destroy mypool/dataset
```

#### **应用权限集合（Use Permission Set for Delegations）** {#应用权限集合-use-permission-set-for-delegations}

将 `@myset` 赋予用户 `jill`：  

```sh,label=sh
zfs allow -u jill @myset mypool/dataset
```

---

### **快照发送与接收（Sending and Receiving Snapshots）** {#快照发送与接收-sending-and-receiving-snapshots}

ZFS 可以把快照当作字节流传输，**既能在本地传输，也能通过网络传输**，用于备份到同一或不同的存储池。  

#### **将快照写入文件（Write Snapshot to a File）** {#将快照写入文件-write-snapshot-to-a-file}

```sh,label=sh
zfs send mypool/ds@backup > dsbackup
```

要恢复快照，可使用 `zfs receive`，并通过 `-v` 选项显示详细信息：  

```sh,label=sh
zfs send -v mypool/ds@backup > target
```

#### **从快照创建数据集（Create Dataset from Snapshot）** {#从快照创建数据集-create-dataset-from-snapshot}

```sh,label=sh
zfs recv mypool/backup < dsbackup
```

显示传输详细信息：  

```sh,label=sh
zfs recv -v mypool/backup < dsbackup
```

#### **不经中间文件复制（Replication Without Intermediary File）** {#不经中间文件复制-replication-without-intermediary-file}

直接通过管道传输快照数据：  

```sh,label=sh
zfs send mypool/ds@backup | zfs recv mypool/new
```

#### **通过 SSH 复制（Replication via SSH）** {#通过-ssh-复制-replication-via-ssh}

通过 SSH 把快照发送到另一台主机上的 ZFS 池：  

```sh,label=sh
zfs send poolA/ds@backup | ssh host zfs recv poolB/new
```

---

### **发送与接收权限（Send and Receive Permissions）** {#发送与接收权限-send-and-receive-permissions}

#### **发送权限（Send Permissions）** {#发送权限-send-permissions}

允许 `sender` 用户发送数据集：  

```sh,label=sh
zfs allow -u sender send,snapshot mypool/source
```

#### **接收权限（Receive Permissions）** {#接收权限-receive-permissions}

接收方 `receiver` 需要额外的权限：  

```sh,label=sh
zfs allow -u receiver compression,mountpoint,mount,create,receive mypool/destination
```
