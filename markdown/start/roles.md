# 角色与权限

系统按照岗位分配功能权限及数据范围。功能权限决定可进入哪些菜单、能否新建或提交；数据范围决定可查询和处理哪些电站。

## 按岗位查阅

| 岗位 | 主要职责 | 办理章节 |
| --- | --- | --- |
| 开发经理／项目开发人员 | 业主登记、商机、前期业务跟进 | [业主管理](/owner/owner.html)、[商机初勘](/owner/opportunity.html)、[业主补贴](/survey/subsidy.html)、[电站签约](/survey/contract.html)、[备案登记](/survey/filing.html) |
| 现勘员 | 现场测绘、安装条件、取证 | [电站勘察](/survey/survey.html) |
| 设计师 | 接单、填写设计信息、上传图纸 | [电站设计](/design/design.html) |
| 项目经理 | 前期资料归集和建档 | [电站建档](/design/archive.html) |
| 仓储／供应链 | 材料备货和发货信息 | [电站备货](/design/stock.html) |
| 安装队负责人 | 派工、领料、安全登记、安装报装及电表登记 | [安装队派工](/install/dispatch.html)、[工程领料](/install/pick.html)、[施工复核](/install/review.html)、[安全打卡](/install/safety.html)、[支架报装](/install/bracket.html)、[电气报装](/install/electric.html)、[电表安装](/install/meter.html) |
| 并网办理人员 | 并网合同及供电资料登记 | [并网登记](/install/grid.html) |
| 审核员 | 审核各业务申请 | [审核中心](/audit/audit.html) |
| 分公司经理及管理人员 | 查看授权范围的项目进展、按审批规则处理业务 | [电站查询](/appendix/station.html)、[渠道商统计](/appendix/channel.html) |
| 系统管理员 | 用户、部门、角色及业务规则维护 | [给分公司新增人员](/start/add-branch-user.html)、[审批设置](/settings/approval.html)、[表单必填配置](/settings/form-required.html) |

## 角色权限及数据范围

管理员进入电脑端「系统管理 → 角色管理」，选择目标角色：

1. 在「菜单权限」设置电脑端、移动端的功能和操作授权。
![安装队负责人菜单权限：按职责勾选相应业务菜单](/images/screenshots/revision-roles-pc-menu-permissions.png)

2. 在「数据权限」设置允许访问的范围，例如全部、本部门、本部门及以下、仅本人。

![角色数据权限：选择相应数据访问范围](/images/screenshots/revision-roles-pc-data-permissions.png)
3. 保存后，由用户重新登录查看对应功能。

安装队负责人还需关联正确的工程服务商和安装队，并按有效派工明细处理所属电站。管理人员可以按授权查看项目进度，但需要队长填写的现场单据应由对应人员办理。

## 可分配角色的范围

需由分公司经理等授权人员为成员分配角色时：

1. 在电脑端进入「系统管理 → 角色管理」，选择其管理角色并打开「菜单权限」。
2. 在用户管理中找到「设置用户角色」，勾选该岗位可以分配的角色并保存。
3. 之后在「用户管理」为成员分配角色时，只选择符合授权范围的岗位。

超级管理员不受普通角色分配范围限制。新增人员的流程见 [给分公司新增人员](/start/add-branch-user.html)。

## 移动现场端

登录后，应用仅显示与岗位授权相符的模块。例如安装队负责人可进入派工、领料、复核、安全打卡、报装及电表安装等业务。

![安装队负责人岗位的现场端应用](/images/screenshots/roles-h5-01.png)

如果找不到需要的操作，先核对岗位及数据范围、单据状态。需要调整权限时联系管理员，调整完成后重新登录。
