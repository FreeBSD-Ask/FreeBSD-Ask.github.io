+++
title = "作为 KVM 客户机的 DragonFly"
template = "page.html"
weight = 9
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/kvmguest.md"
nav_key = "dragonflybsd/howtos/kvmguest"
edit_path = "howtos/kvmguest.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "DragonFly 笔记本节能", path = "@/dragonflybsd/user/Powersave.md" }
next = { title = "虚拟化：NVMM 虚拟机监控器", path = "@/dragonflybsd/howtos/nvmm.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "作为 KVM 客户机的 DragonFly\n作为 KVM 客户机的 DragonFly { 作为 kvm 客户机的 dragonfly} 假设使用 GNU/Linux KVM 宿主机/虚拟机监控器 获取 ISO，然后通过 VNC 操作，直到切换到串行模式。诀窍是不使用预定义的 os variant，因为它会覆盖我们的 virtio 设置。 virt install \\ name dfly621 \\ vcpus 2 \\ ram 256 \\ disk path=/data/guests/dfly621/dfly621.qcow2,size=8,bus=virtio \\ cdrom /data/ISO IMAGES/dfly/dfly x86 64 6.2.1 REL.iso \\ network bridge=virbr0,model=virtio \\ graphics vnc noautoconsole 注意：我使用 HAMMER2 时遇到内核 panic，于是最后改用 UFS。 安装成功后，启用串行控制台。 cp pi /boot/loader.conf /boot/loader.conf.dist vi /boot/loader.conf sio0.flags=0x10 sio0.baud=115200 set boot serial=\"YES\" console=comconsole set comconsole speed\n作为 KVM 客户机的 DragonFly {#作为-kvm-客户机的-dragonfly}\n资源 {#资源}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 作为 KVM 客户机的 DragonFly {#作为-kvm-客户机的-dragonfly}

*假设使用 GNU/Linux KVM 宿主机/虚拟机监控器*

获取 ISO，然后通过 VNC 操作，直到切换到串行模式。诀窍是不使用预定义的 os-variant，因为它会覆盖我们的 virtio 设置。

        virt-install \
                --name dfly621 \
                --vcpus 2 \
                --ram 256 \
                --disk path=/data/guests/dfly621/dfly621.qcow2,size=8,bus=virtio \
                --cdrom /data/ISO-IMAGES/dfly/dfly-x86_64-6.2.1_REL.iso \
                --network bridge=virbr0,model=virtio \
                        --graphics vnc --noautoconsole

注意：我使用 HAMMER2 时遇到内核 panic，于是最后改用 UFS。

安装成功后，启用串行控制台。

        cp -pi /boot/loader.conf /boot/loader.conf.dist
        vi /boot/loader.conf

        sio0.flags=0x10
        sio0.baud=115200
        set boot_serial="YES"
        console=comconsole
        set comconsole_speed=155200

如果你计划以 XML 编辑客户机配置，请考虑 `pc` 机器类型；由于某种原因，`q35` 在这里无法工作。

## 资源 {#资源}

KVM 客户机 // DragonFly https://pub.nethence.com/kvm/guest-dfly

在 PC Engines APU2 板上的设置 https://lists.dragonflybsd.org/pipermail/users/2020-June/404407.html
