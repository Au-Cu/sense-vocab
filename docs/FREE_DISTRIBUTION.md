# 免费版选型复核（2026-12-28）

基线 v1.17.1。收费、试用期、到期禁学、邀请码奖励与后台续期从当前客户端移除。保留旧数据库兼容字段与历史审计，不通过伪造会员有效期实现免费。不得把历史商业 BLOCKER 总数当作免费分发风险数量。

## 内容与替代方案

对 vocabulary-bundle.json 全量计数：6,607 词、10,377 义项；中文释义、展示释义、释义翻译、例句、例句翻译和 IPA 均非空。241 条原始 definition 为空但有 definitionSentence。非空不等于正确或获授权。仅 1,149 词存在至少一个 audio 字段，并未逐 URL 试听。

| 范围 | 取舍与后续验收 |
| --- | --- |
| 词书、词义与派生关系 | 保留 [WordNet 3.0](https://wordnet.princeton.edu/license-and-commercial-use) 与现有稳定 ID。[Open English WordNet](https://github.com/globalwordnet/english-wordnet) 可作补全候选，先做 synset 对照、词性与歧义人工复核，不整库替换。[OMW](https://omwn.org/omw1.html) 按分库核查；不把索引许可推及未知来源的旧考研词书。 |
| 例句 | 2,820 条 SemCor，历史文档的 2,845 不是当前数。[NLTK 包说明](https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/semcor.xml) 为许可线索，尚需证明版本、条目映射及原文覆盖。944 条 Tatoeba，按[下载说明](https://tatoeba.org/en/downloads)分开管理文本和逐录音许可。缺证据的引文及翻译不直接转为已授权。 |
| 双语翻译 | 优先现有 [Argos](https://github.com/argosopentech/argos-translate) 本地维护流程及人工审核，不将历史机器翻译标记当作新授权。[NLLB](https://huggingface.co/facebook/nllb-200-distilled-600M) 虽为 NC，模型卡明确不面向生产，暂不作为线上翻译服务。 |
| 发音 | 保留专用多读音优先，空缺时沿用有道，播放失败再用系统合成。未证明本机默认声音更准确稳定，不改变优先级。 |
| 新增非商业资料 | [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/) 等按具体许可、用途、署名、修改记录、同方式共享逐项核实。免费不是未知许可的替代品。无来源证明不引入。 |

## 技术与运营

### 二次复核：替代方案与边界

- 发音：按拼写小写匹配 [CMUdict](https://github.com/cmusphinx/cmudict) master 快照（去除括号变体编号），6,518/6,607 命中，其中 935 有多个条目；缺录音的 5,458 词中命中 5,388。仅比对，不把音素表当录音。现有 171 词含不同 IPA，先按词性及义项消歧。可逐条核查 Lingua Libre 真人录音；[MMS](https://huggingface.co/facebook/mms-tts) 为非商业候选，[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) 为离线生成候选。没有口音、多音词盲听及手机内存实测，不随网页下发模型，不宣称合成优于原声。
- 义项与词形：词频表不等于考试词书；CMUdict 不能替代词形库。保留现有词形与稳定 ID。搜索、形近词：[nspell](https://github.com/wooorm/nspell) 适合纠错，不保证真实词之间的双向形近关系。近义词保留现有图，不把历史 BGE 训练及输出证据缺口视为已解决。
- 队列与计划：[ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) 可用于离线日程对比；现有熟悉标记并非四档评分，不能直接改写用户历史。统计、热力图保留每日切片语义，图表库无法替代状态回放。导入导出、同步与恢复不因免费修改数据格式。
- 账户、反馈、通知与管理：保留现有身份与 RLS，不迁移用户。按用户、类型、版本保存同意凭据；旧客户端不能代签新版本。学习卡片、主题、无障碍、新手教程和静态部署不引入新框架。平台原生工作副本未进行设备跑分。
- 本次覆盖现有 Web 功能域，不代表穷举所有外部库、逐条听审或对所有候选完成同设备性能比较。

- 学习、续学、统计、同步：保留本地恢复日志、保守合并、CAS、分段上传、连续在池统计。取消登录、前台恢复及定时刷新中的会员 RPC，不改学习数据格式。保留 Supabase 身份、RLS、用户确认与删除流程；不因免费切换数据提供商。
- 前端、地图、后台：保留现有 HTML/CSS、Canvas、Three.js 和独立后台。更换渲染引擎需要重新验证触屏、低内存、图形上下文恢复及无障碍；当前没有实测收益支撑。平台原生工程仍独立，不宣称已发布。
- 工具链：npm audit 两种范围均未报告已知漏洞。Supabase SDK、CLI、Three.js、Playwright、esbuild 存在更新；不把 CLI 大版本、浏览器引擎、渲染库和同步协议同时升级。保留锁文件、SBOM、第三方许可、增量证据与安全回归。
- 2026-12-28 已切换官网与登记表（20261228013335），新版要求用户主动确认，旧凭据保留。历史奖励函数不在新客户端使用；后续停用前仍须核查旧客户端依赖。
- npm run verify:public-distribution 只核对本地技术证据，不是生产环境权限审计或法律意见。旧商业检查见 v1.17.1。必要的隐私、跨境、备案、反馈保留及停止传播要求不变。
