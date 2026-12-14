# 音乐文件

请将用于 MV 的音频文件放到此目录，并命名为 `bgm.mp3`。

对应路径：`public/bgm.mp3`
# Remotion MV Skill - AI 驱动的代码化动效 MV 生成引擎

一、项目简介
一套基于 React + Remotion + SVG + LLM 的自动化音乐视频（MV）生成模板与工作流 Skill。<br/>
只需替换音频、SRT 字幕和角色图片，即可通过 AI 辅助，快速生成卡点精准、风格可切换的高质量动态歌词 MV。<br/><br/>
二、核心特性<br/>
1. 毫秒级音画卡点：脱离传统剪辑软件的手动拖拽，通过解析 SRT 字幕生成标准 lyricsData.json，让画面帧数严格对齐人声与节拍。<br/>
2. 多主题风格解耦：内置模块化 Theme 系统，支持剪纸风（Papercut）、韩漫风（Webtoon）、治愈风（Healing）等多种视觉风格动态切换。<br/>
3. 多背景组件库：支持海洋（Ocean）、城市（City）、森林（Forest）、咖啡厅（Cafe）等场景组件按需调用与组合。<br/>
4. AI Agent 友好（Skill 架构）：内置标准化的 SKILL.md 工程规范，可直接交由 Codex / DeepSeek / SCNet-Max 等大模型接管，实现“歌词分析 -> 分镜设计 -> SVG 动效代码生成”的自动化流水线。<br/>
5. 资产与代码分离：支持外部透明底 PNG 角色导入；模板不包含受版权保护的音频与原图，方便二次创作与合规分发。<br/><br/>
三、目录结构<br/>
remotion-mv-skill/<br/>├── SKILL.md                 # 给 AI Agent 的核心工作流规范与约束<br/>├
                        ── README.md                # 项目说明<br/>
                        ├── package.json<br/>
                        ├── .gitignore<br/>
                        ├── public/<br/>│   
                        ├── bgm.mp3              # [需替换] 3秒静音占位音轨<br/>│   
                        ├── lyrics.srt           # [需替换] 歌词时间轴字幕<br/>│   
                        └── assets/<br/>│       
                        └── characters/<br/>│          
                        ├── boy.png      # [需替换] 透明底占位角色图<br/>│           
                        └── girl.png     # [需替换] 透明底占位角色图<br/>
                        ├── scripts/<br/>│   
                        └── srt-to-lyrics.mjs    # SRT 解析脚本，生成 src/lyricsData.json<br/>
                        └── src/<br/>    
                        ├── lyricsData.json      # 歌词与时间数据（由脚本生成）<br/>    
                        ├── themes/              # 风格配置（papercut / webtoon / healing）<br/>    
                        ├── backgrounds/         # 背景组件（Ocean / City / Forest / Cafe）<br/>   
                         ├── components/          # 复用的通用动画/角色组件<br/>    
                         └── scenes/              # 逐镜头场景代码（Scene1 - SceneN）<br/><br/>
四、快速开始<br/><br/>
1. 环境要求<br/>Node.js 20+<br/>npm 或 yarn<br/><br/>
2. 安装依赖<br/>npm install<br/><br/>
3. 替换素材<br/>将你的创作素材覆盖到 public/ 对应位置：<br/>- 音频：替换 public/bgm.mp3<br/>- 歌词时间轴：替换 public/lyrics.srt（可用剪映等工具识别歌词后导出）<br/>- 角色形象：替换 public/assets/characters/boy.png 和 girl.png（建议透明底 PNG）<br/><br/>
4. 解析字幕生成时间轴<br/>node scripts/srt-to-lyrics.mjs public/lyrics.srt src/lyricsData.json<br/><br/>
5. 启动预览<br/>npm run dev<br/><br/>
6. 渲染导出成片<br/>npx remotion render Main out/video.mp4<br/><br/>五、如何使用 AI（Codex / SCNet-Max）接管本项目<br/>本项目的精髓在于将工程约束沉淀在 SKILL.md 中。在接入大模型客户端或 Codex 后，你可以直接下达如下指令：<br/><br/>“请读取根目录的 SKILL.md，我已经放好了新的 bgm.mp3 和 lyrics.srt。请解析歌词生成 lyricsData.json，根据歌词意象推荐主题和背景，先生成分镜表格，我确认后再逐个编写 Scene 代码。”<br/><br/>
内置核心规则（详见 SKILL.md）：<br/>
1. 禁止硬编码时间：所有镜头时长必须由 lyricsData.json 动态计算。<br/>
2. 60/40 动画法则：每个镜头的主视觉动画在前 60% 时间完成，后 40% 保持轻微呼吸循环。<br/>
3. 数据语义统一：时间轴统一采用 { text, start, end }（单位：秒），避免帧数歧义。<br/>
4. 逐镜头验收：每完成一个 Scene 先导出关键帧截图确认，防止后续整体崩坏。<br/><br/>六、风格与背景切换<br/>在 Main.tsx 中通过 Props 动态指定：<br/>- theme: "papercut" | "webtoon" | "healing"<br/>- backgroundName: "ocean" | "city" | "forest" | "cafe"<br/><br/>例如切换为韩漫风+城市夜景：<br/><Main theme="webtoon" backgroundName="city" bgmSrc="bgm.mp3" ><br/><br/>
七、版权与免责声明<br/>
1. 本仓库仅提供代码模板、渲染框架与工作流规范。<br/>
2. 模板默认音轨为 3 秒静音占位文件，人物图片为空白占位图。<br/>
3. 使用者在使用本模板制作并发布视频时，请自行确保所使用的音乐、歌词、角色图片等素材已获得合法授权。<br/><br/>
八、License<br/>MIT License
未选择文件