/* Fengyin thematic exhibits. Source captions and interactives are preserved in the App. */
(() => {
"use strict";
const articles = {
  "overview": {
    "classes": "overview-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / INTRODUCTION</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>在西府，遇见一张年画</h1><p class=\"subtitle\">看画、识艺、知人，再动手试一试。</p></div><div class=\"overview-banner\"><img class=\"\" src=\"images/tradition.jpg\" alt=\"凤翔门神年画\" loading=\"lazy\"><div><span>陕西 · 宝鸡 · 凤翔</span><h2>一纸年画<br>连接艺术与生活</h2><p>鲜明的颜色、饱满的构图与清楚的线条，构成进入凤翔木版年画的第一印象。</p></div></div><div class=\"topic-index\"><a href=\"#/topic/door\"><span>01</span><h2>门画</h2><p>与门户空间相连，成对作品相互呼应。</p><b>进入栏目 ↗</b></a><a href=\"#/topic/stories\"><span>02</span><h2>戏曲故事</h2><p>从人物关系与关键场景进入叙事。</p><b>进入栏目 ↗</b></a><a href=\"#/topic/customs\"><span>03</span><h2>生活风俗</h2><p>日常生活成为饱满图像中的片段。</p><b>进入栏目 ↗</b></a><a href=\"#/topic/craft\"><span>04</span><h2>工艺制作</h2><p>刻版与印制把图样转移到纸上。</p><b>进入栏目 ↗</b></a><a href=\"#/topic/masters\"><span>05</span><h2>传承人物</h2><p>从人的工作理解手艺如何延续。</p><b>进入栏目 ↗</b></a><a href=\"#/workshop/classic\"><span>06</span><h2>互动学习</h2><p>用简单电子刻版练习理解留与去。</p><b>进入栏目 ↗</b></a></div><section class=\"collection-study \"><div class=\"study-heading\"><span>再看几幅 / COLLECTION NOTES</span><h2>年画不止一种模样</h2><p>从童子、人物与装饰细节中，选择自己的观看起点。</p></div><div class=\"study-works\"><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"longevity\" aria-label=\"放大连年有余 人寿年丰\"><img class=\"\" src=\"images/longevity.jpg\" alt=\"连年有余 人寿年丰\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>连年有余 人寿年丰</h3><p>邰怡</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"flowers\" aria-label=\"放大倩女寻梅 佳人爱菊\"><img class=\"\" src=\"images/flowers.jpg\" alt=\"倩女寻梅 佳人爱菊\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>倩女寻梅 佳人爱菊</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"liuhai\" aria-label=\"放大刘海撒金钱\"><img class=\"\" src=\"images/liuhai.jpg\" alt=\"刘海撒金钱\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>刘海撒金钱</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure></div></section><div class=\"page-turn\"><a href=\"#/gallery\">← 作品画廊</a><a href=\"#/topic/history\">历史沿革 →</a></div>"
  },
  "history": {
    "classes": "history-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / HISTORY</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>把年画放回时间里</h1><p class=\"subtitle\">图样、木版与人的记忆，共同延续一门手艺。</p></div><div class=\"history-layout\"><div class=\"history-note\"><span class=\"vertical-label\">岁月留痕</span><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/tradition.jpg\" alt=\"门画中的成对形象\" loading=\"lazy\"><figcaption><span>门画中的成对形象</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><p>时间轴中的年代来自公开资料。图像作为学习展示，不代表这一印张制作于所列年代。</p></div><ol class=\"history-line\"><li><span class=\"year\">1507</span><div><h2>文献中的画局记忆</h2><p>据非遗项目资料记载，明正德年间已有邰氏家族从事年画生产。</p><a class=\"source-link\" href=\"https://www.ihchina.cn/project_details/13911.html\" target=\"_blank\" rel=\"noopener\">年代出处 ↗</a></div></li><li><span class=\"year\">1978</span><div><h2>重新整理民间古样</h2><p>挖掘、整理与复原，让旧画样重新进入制作与研究。</p><a class=\"source-link\" href=\"https://www.ihchina.cn/project_details/13911.html\" target=\"_blank\" rel=\"noopener\">年代出处 ↗</a></div></li><li><span class=\"year\">1992 / 1997</span><div><h2>图像汇编成册</h2><p>《凤翔木版年画选》一、二卷出版，成为整理年画资料的一种方式。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">年代出处 ↗</a></div></li><li><span class=\"year\">2006</span><div><h2>进入国家级非遗名录</h2><p>凤翔木版年画列入第一批国家级非物质文化遗产名录。</p><a class=\"source-link\" href=\"https://www.ihchina.cn/project_details/13911.html\" target=\"_blank\" rel=\"noopener\">年代出处 ↗</a></div></li></ol></div><div class=\"page-turn\"><a href=\"#/topic/overview\">← 年画概览</a><a href=\"#/topic/heritage\">非遗档案 →</a></div>"
  },
  "heritage": {
    "classes": "heritage-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / HERITAGE RECORD</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>一项非遗，一份文化档案</h1><p class=\"subtitle\">保存作品，也保存实践与记忆。</p></div><div class=\"heritage-dossier\"><div class=\"dossier-title\"><span>国家级非物质文化遗产</span><h2>凤翔木版年画</h2><b>Ⅶ—12</b><p>传统美术 / 第一批 / 2006年</p></div><table><caption>项目基本信息</caption><tr><th>项目名称</th><td>凤翔木版年画</td></tr><tr><th>类别</th><td>传统美术</td></tr><tr><th>公布批次</th><td>第一批，2006年</td></tr><tr><th>申报地区</th><td>陕西省凤翔县（名录原文）</td></tr><tr><th>资料出处</th><td><a class=\"source-link\" href=\"https://www.ihchina.cn/project_details/13911.html\" target=\"_blank\" rel=\"noopener\">国家级非遗项目档案 ↗</a></td></tr></table></div><div class=\"reading-pair\"><section><h2>保存什么</h2><p>画样与木版保存图像结构；经验与传习让它们继续成为可以实践的手艺。</p></section><section><h2>怎样参与</h2><p>阅读可靠资料、注明来源、尊重作品权利，从认真的观看与学习开始。</p></section></div><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/archive.jpg\" alt=\"年画制作中的邰立平\" loading=\"lazy\"><figcaption><span>年画制作中的邰立平</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div class=\"page-turn\"><a href=\"#/topic/history\">← 历史沿革</a><a href=\"#/topic/masters\">传承人物 →</a></div>"
  },
  "customs": {
    "classes": "customs-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / EVERYDAY & SEASONS</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>年画里的日常与节令</h1><p class=\"subtitle\">艺术走进生活，生活也进入画面。</p></div><div class=\"folk-panorama\"><img class=\"\" src=\"images/life.jpg\" alt=\"女十忙\" loading=\"lazy\"><span>女十忙 / 生活场景的图像记录</span></div><div class=\"season-notes\"><section><span>迎新</span><h2>门前的一抹颜色</h2><p>门户装饰让图像参与辞旧迎新的节日氛围。</p></section><section><span>农时</span><h2>节令里的愿望</h2><p>谷雨画、春牛图等题材，与民间节令及农事生活相联系。</p></section><section><span>日常</span><h2>劳动进入画面</h2><p>生活场景的组织，让观者从人物动作中寻找日常经验。</p></section></div><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">节令题材参考 ↗</a> · <a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a><section class=\"collection-study paired-study\"><div class=\"study-heading\"><span>再看几幅 / COLLECTION NOTES</span><h2>把日常场景排进一张画</h2><p>人物朝向、器物和空间分隔，把不同生活片段联系在一起。</p></div><div class=\"study-works\"><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"family\" aria-label=\"放大祖孙乐 婆孙戏\"><img class=\"\" src=\"images/family.jpg\" alt=\"祖孙乐 婆孙戏\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>祖孙乐 婆孙戏</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"busy\" aria-label=\"放大女十忙图\"><img class=\"\" src=\"images/busy.jpg\" alt=\"女十忙图\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>女十忙图</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure></div></section><div class=\"page-turn\"><a href=\"#/topic/stories\">← 戏曲故事</a><a href=\"#/topic/masters\">传承人物 →</a></div>"
  },
  "colors": {
    "classes": "colour-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / COLOUR STUDY</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>年画里的色彩秩序</h1><p class=\"subtitle\">一眼热烈，再看细处。</p></div><div class=\"colour-study\"><div class=\"colour-art\"><img class=\"\" src=\"images/master.jpg\" alt=\"童子抱鱼中的色彩关系\" loading=\"lazy\"></div><div><h2>看颜色怎样相邻</h2><p>人物、鱼与花叶通过鲜明的色块相互区分；黑色轮廓把复杂的装饰细节组织起来。</p><p class=\"caption\">下列色谱为本站观察配色，非原作测色或传统标准色卡。</p><div class=\"palette-buttons\"><button data-pigment=\"#a62c2b\" aria-label=\"选择朱红\" style=\"--pigment:#a62c2b\"><span></span>朱红</button><button data-pigment=\"#3e634e\" aria-label=\"选择翠绿\" style=\"--pigment:#3e634e\"><span></span>翠绿</button><button data-pigment=\"#d6aa49\" aria-label=\"选择土黄\" style=\"--pigment:#d6aa49\"><span></span>土黄</button><button data-pigment=\"#8d4672\" aria-label=\"选择紫红\" style=\"--pigment:#8d4672\"><span></span>紫红</button><button data-pigment=\"#272524\" aria-label=\"选择墨黑\" style=\"--pigment:#272524\"><span></span>墨黑</button></div><div class=\"palette-sample\"><span id=\"pigment-name\">朱红</span><b aria-hidden=\"true\">印</b></div></div></div><div class=\"annotation-trio\"><section><h3>色块面积</h3><p>改变相同颜色的比例，会改变视觉重心。</p></section><section><h3>冷暖相邻</h3><p>红与绿的并置，让人物和装饰产生节奏。</p></section><section><h3>墨线分隔</h3><p>清楚的轮廓，让繁密画面仍然容易辨认。</p></section></div><section class=\"collection-study paired-study\"><div class=\"study-heading\"><span>再看几幅 / COLLECTION NOTES</span><h2>相近的颜色，不同的节奏</h2><p>观察红、绿与墨线如何组织人物、器物和边饰。</p></div><div class=\"study-works\"><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"auspice\" aria-label=\"放大吉庆有余\"><img class=\"\" src=\"images/auspice.jpg\" alt=\"吉庆有余\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>吉庆有余</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"seasons\" aria-label=\"放大四时报喜\"><img class=\"\" src=\"images/seasons.jpg\" alt=\"四时报喜\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>四时报喜</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure></div></section><div class=\"page-turn\"><a href=\"#/topic/printing\">← 套印染填</a><a href=\"#/topic/motifs\">纹样寓意 →</a></div>"
  },
  "motifs": {
    "classes": "motifs-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / MOTIF NOTEBOOK</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>图像里的吉祥联想</h1><p class=\"subtitle\">从形象开始，从出处理解寓意。</p></div><div class=\"motif-notebook\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/master.jpg\" alt=\"童子、鱼与花叶（画面描述）\" loading=\"lazy\"><figcaption><span>童子、鱼与花叶（画面描述）</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div class=\"motif-tabs\"><section><span>鱼</span><h2>形象的联想</h2><p>民间吉祥图像常借助谐音与组合表达愿望。具体寓意需要结合题名与使用场景。</p></section><section><span>花</span><h2>装饰的节奏</h2><p>花叶的曲线和人物轮廓互相穿插，填充空白，也带来重复与变化。</p></section><section><span>纹</span><h2>秩序的建立</h2><p>观察衣饰、边框与器物纹样，找出重复单元和对称关系。</p></section></div></div><section class=\"collection-study \"><div class=\"study-heading\"><span>再看几幅 / COLLECTION NOTES</span><h2>花瓶、猫蝶与童子</h2><p>先辨认形象，再根据作品题名理解组合；避免只凭单个图案解释整幅作品。</p></div><div class=\"study-works\"><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"vase\" aria-label=\"放大富贵花瓶菊、梅\"><img class=\"\" src=\"images/vase.jpg\" alt=\"富贵花瓶菊、梅\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>富贵花瓶菊、梅</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"butterfly\" aria-label=\"放大猫蝶富贵\"><img class=\"\" src=\"images/butterfly.jpg\" alt=\"猫蝶富贵\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>猫蝶富贵</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"children\" aria-label=\"放大增福童子 纳祥童子\"><img class=\"\" src=\"images/children.jpg\" alt=\"增福童子 纳祥童子\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>增福童子 纳祥童子</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure></div></section><div class=\"page-turn\"><a href=\"#/topic/colors\">← 色彩语言</a><a href=\"#/gallery\">作品画廊 →</a></div>"
  },
  "door": {
    "classes": "door-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / DOOR PRINTS</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>门前，一对守护的形象</h1><p class=\"subtitle\">左右相望，构成门户空间里的完整画面。</p></div><div class=\"door-theatre\"><div class=\"door-lintel\">门画 · 成双成对</div><img class=\"\" src=\"images/tradition.jpg\" alt=\"秦琼与敬德门神一对\" loading=\"lazy\"><div class=\"door-sill\">秦琼 · 敬德</div></div><div class=\"annotation-trio\"><section><span>01</span><h2>看姿态</h2><p>兵器与手势的方向，使两个人物在视觉上相互呼应。</p></section><section><span>02</span><h2>看服饰</h2><p>纹样、铠甲和轮廓的变化，带来饱满的装饰节奏。</p></section><section><span>03</span><h2>看整体</h2><p>成对作品需要放在一起观看，才能理解它们的构图关系。</p></section></div><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">配图出处 ↗</a><section class=\"collection-study paired-study\"><div class=\"study-heading\"><span>再看几幅 / COLLECTION NOTES</span><h2>不同的面貌，同样成对的构图</h2><p>比较人物服饰、手中器物与左右朝向。</p></div><div class=\"study-works\"><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"officials\" aria-label=\"放大加官进爵 加官进禄\"><img class=\"\" src=\"images/officials.jpg\" alt=\"加官进爵 加官进禄\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>加官进爵 加官进禄</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure><figure class=\"study-work\"><button class=\"study-enlarge\" data-enlarge=\"general\" aria-label=\"放大老将军\"><img class=\"\" src=\"images/general.jpg\" alt=\"老将军\" loading=\"lazy\"><span aria-hidden=\"true\">放大 ↗</span></button><figcaption><h3>老将军</h3><p>邰立平</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">作品出处 ↗</a></figcaption></figure></div></section><div class=\"page-turn\"><a href=\"#/gallery\">← 作品画廊</a><a href=\"#/topic/stories\">戏曲故事 →</a></div>"
  },
  "stories": {
    "classes": "stories-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / STORY SCROLL</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>纸上的戏台</h1><p class=\"subtitle\">一张画，留下故事最有张力的片刻。</p></div><div class=\"story-scroll\"><section class=\"story-spread\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/themes.jpg\" alt=\"三盗芭蕉扇\" loading=\"lazy\"><figcaption><span>三盗芭蕉扇</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div><span class=\"chapter\">第一折</span><h2>三盗芭蕉扇</h2><h3>从题名进入故事</h3><p>画面题字提供了识别线索。继续观察扇子、兵器与人物站位，它们如何帮助观者辨认场景？</p></div></section><section class=\"story-spread\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/story.jpg\" alt=\"对松关\" loading=\"lazy\"><figcaption><span>对松关</span><a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div><span class=\"chapter\">第二折</span><h2>对松关</h2><h3>从人物之间读戏</h3><p>手势与视线让静止人物产生关系。试着找出画面中的行动中心，再描述周围人物如何回应。</p></div></section></div><div class=\"notice\">观看练习：先描述你看见的形象，再结合题名与戏曲资料理解情节。这里不根据单张图像编写未经核实的剧情。</div><div class=\"page-turn\"><a href=\"#/topic/door\">← 门画艺术</a><a href=\"#/topic/customs\">岁时民俗 →</a></div>"
  },
  "tools": {
    "classes": "tools-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / MATERIAL CABINET</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>木、纸、色</h1><p class=\"subtitle\">材料，是一张年画看得见的基础。</p></div><div class=\"material-cabinet\"><section class=\"material-drawer drawer-0\"><span class=\"material-symbol\">木</span><h2>版材</h2><p>木版承载线条与色面，平整的版面帮助图像稳定印出。</p><small>用指尖想象木纹的方向，再观察图像线条的转折。</small></section><section class=\"material-drawer drawer-1\"><span class=\"material-symbol\">纸</span><h2>纸张</h2><p>纸的吸收性影响色块边缘、墨色厚薄与细节表现。</p><small>比较作品中的留白与色块，寻找纸参与表达的位置。</small></section><section class=\"material-drawer drawer-2\"><span class=\"material-symbol\">色</span><h2>颜料</h2><p>颜色的浓度、覆盖和层叠，使同一图样产生不同观感。</p><small>留意红、绿、黄与黑线之间的面积关系。</small></section></div><div class=\"tool-table\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/rubbing.jpg\" alt=\"印刷案上的工具与作品\" loading=\"lazy\"><figcaption><span>印刷案上的工具与作品</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div><h2>从工作台认识工具</h2><p>刀具负责刻制；刷具与印刷案帮助施色、定位和印制。工具与手的配合，比单纯记住名称更值得观察。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">材料与工具资料 ↗</a><a href=\"#/topic/craft\">继续观看工艺流程 →</a></div></div><div class=\"page-turn\"><a href=\"#/topic/craft\">← 制作工艺</a><a href=\"#/topic/drawing\">起稿刻版 →</a></div>"
  },
  "drawing": {
    "classes": "drawing-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / LINE & BLOCK</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>把线条留在木版上</h1><p class=\"subtitle\">图样的清楚，来自留与去之间的判断。</p></div><div class=\"carving-spread\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/studio.jpg\" alt=\"刻版工作中的邰立平\" loading=\"lazy\"><figcaption><span>刻版工作中的邰立平</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div class=\"carving-notes\"><section><b>一 / 看轮廓</b><p>人物姿态和器物轮廓构成画面的骨架。</p></section><section><b>二 / 看疏密</b><p>繁密纹样与空白相互配合，使画面清楚而饱满。</p></section><section><b>三 / 看转向</b><p>图样与印张具有镜像关系，文字与方向需要特别核对。</p></section></div></div><div class=\"woodcut-divider\"><span>刻下的空白，也是图像的一部分。</span></div><a class=\"primary\" href=\"#/workshop/classic\">进入电子刻版工坊 →</a><div class=\"page-turn\"><a href=\"#/topic/tools\">← 工具材料</a><a href=\"#/topic/printing\">套印染填 →</a></div>"
  },
  "printing": {
    "classes": "printing-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / PRINTING DESK</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>一版一色，层层相遇</h1><p class=\"subtitle\">版面、纸张与颜色，共同决定印张的面貌。</p></div><div class=\"print-comparison\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/rubbing.jpg\" alt=\"印制现场\" loading=\"lazy\"><figcaption><span>印制现场</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/master.jpg\" alt=\"童子抱鱼（画面描述）\" loading=\"lazy\"><figcaption><span>童子抱鱼（画面描述）</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure></div><div class=\"print-reading\"><section><span>01 / 定位</span><h2>让每次印制相互呼应</h2><p>纸与版的位置变化，会改变色块和轮廓的关系。观看时可以比较边缘是否整齐。</p></section><section><span>02 / 色层</span><h2>让色块与黑线共同工作</h2><p>色块带来情绪，线条帮助分辨形象。两者的关系比单一颜色更值得观察。</p></section></div><div class=\"notice\">不同作品的套色、手绘与补印方式会有差别。本页是入门观察说明，不作为统一操作规范。</div><div class=\"page-turn\"><a href=\"#/topic/drawing\">← 起稿刻版</a><a href=\"#/topic/colors\">色彩语言 →</a></div>"
  },
  "masters": {
    "classes": "master-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / THE ARTISAN</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>手艺，因人而延续</h1><p class=\"subtitle\">走近邰立平与凤翔木版年画。</p></div><section class=\"portrait-story\"><img class=\"\" src=\"images/studio.jpg\" alt=\"邰立平正在刻制木版\" loading=\"lazy\"><div><div class=\"eyebrow\">TAI LIPING / 凤翔木版年画</div><h2>邰立平</h2><p class=\"person-role\">国家级非物质文化遗产代表性传承人</p><p>从家传学习到整理古样，他的工作让画样、刻版和印制经验持续被看见。</p><p>国家图书馆记录项目保存了相关人物资料与影像，为学习者留下进入这门手艺的入口。</p><a class=\"source-link\" href=\"https://ich.nlc.cn/detail/1937\" target=\"_blank\" rel=\"noopener\">国家图书馆传承人档案 ↗</a></div></section><div id=\"artisan-desk\"></div><div class=\"reading-pair\"><section><h2>古样的整理</h2><p>一幅旧画样可以成为重新刻版、比较构图和研究题材的线索。保护不仅保存物件，也保存制作方法。</p></section><section><h2>传习的继续</h2><p>观看公开记录、了解作品出处，再从基本观察与绘画练习开始。动手体验不能替代系统的工艺学习。</p></section></div><section class=\"portrait-document\"><img class=\"\" src=\"images/portrait.jpg\" alt=\"邰立平在年画作品前的资料肖像\" loading=\"lazy\"><div><span>人物资料 / PHOTO RECORD</span><h2>在作品前，认识手艺人</h2><p>邰立平肖像，图源为岭南美术馆公开展览资料。原图尺寸较小，保留资料照片的展示尺度。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">肖像出处 ↗</a></div></section><div class=\"page-turn\"><a href=\"#/topic/history\">← 历史沿革</a><a href=\"#/topic/video\">影像展厅 →</a></div>"
  },
  "video": {
    "classes": "video-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / SCREENING ROOM</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>看见手艺的过程</h1><p class=\"subtitle\">从人物记录，到自己的观看笔记。</p></div><section class=\"screening-player\"><span class=\"film-label\">本站图文短片 / 可离线播放</span><video playsinline controls preload=\"metadata\" poster=\"images/studio.jpg\"><source src=\"media/craft-story.mp4\" type=\"video/mp4\"></video><div><h2>刀、版、纸之间</h2><p>以真实公开资料图片制作的工艺与人物图文短片，无旁白；并非现场拍摄纪录片。</p></div></section><div class=\"film-list\"><article><img class=\"\" src=\"images/studio.jpg\" alt=\"邰立平刻版\" loading=\"lazy\"><div><small>国家图书馆 / 需联网</small><h2>邰立平综述片</h2><p>国家级非遗代表性传承人记录工作成果。</p><a class=\"source-link\" href=\"https://ich.nlc.cn/video/4523\" target=\"_blank\" rel=\"noopener\">前往官方观看 ↗</a></div></article><article><img class=\"\" src=\"images/rubbing.jpg\" alt=\"拓印展示\" loading=\"lazy\"><div><small>中国大百科全书 / 需联网</small><h2>陕西省凤翔木版年画</h2><p>相关人物、年俗与手艺的影像介绍。</p><a class=\"source-link\" href=\"https://www.zgbk.com/c/2022-12-22/88964.shtml\" target=\"_blank\" rel=\"noopener\">前往官方观看 ↗</a></div></article></div><details class=\"secondary-film\"><summary>另看：本站年画入门短片（24秒，可离线）</summary><video playsinline controls preload=\"none\" poster=\"images/hero.jpg\"><source src=\"media/introduction.webm\" type=\"video/webm\"></video></details><p class=\"caption\">官方视频在原平台观看；可能受原站访问条件影响。本站保留来源入口，不复制受限的视频资源。</p><div class=\"page-turn\"><a href=\"#/topic/masters\">← 传承人物</a><a href=\"#/workshop/classic\">刻版工坊 →</a></div>"
  },
  "craft": {
    "classes": "craft-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / THE MAKING</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>一张年画怎样诞生</h1><p class=\"subtitle\">从一块木版，走向一张有温度的印张。</p></div><div class=\"craft-opening\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/rubbing.jpg\" alt=\"木版年画拓印展示\" loading=\"lazy\"><figcaption><span>木版年画拓印展示</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><div class=\"block-note\"><span>刀 · 版 · 色 · 纸</span><h2>把图像刻进木头<br>把祝愿印在纸上</h2><p>凤翔年画结合刻版、套印和局部手绘。下方为入门学习的归纳流程；不同作品的具体方法与先后可能不同。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">工艺参考 ↗</a></div></div><div class=\"process-route\"><section><b>01</b><h3>起稿</h3><p>确定题材，安排构图，绘出墨线。</p></section><section><b>02</b><h3>备版</h3><p>准备适合雕刻的版材，整理版面。</p></section><section><b>03</b><h3>贴版</h3><p>把图样转移到版面，核对方向。</p></section><section><b>04</b><h3>刻版</h3><p>刻出线与面，保留印刷需要的结构。</p></section><section><b>05</b><h3>修洗</h3><p>清理版面，使印制更加清楚。</p></section><section><b>06</b><h3>分色</h3><p>确定色块关系，准备相应色版。</p></section><section><b>07</b><h3>印制</h3><p>把颜色与线条转印在纸上。</p></section><section><b>08</b><h3>染填</h3><p>根据作品需要补充局部细节。</p></section></div><div class=\"craft-diptych\"><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/studio.jpg\" alt=\"刻版中的邰立平\" loading=\"lazy\"><figcaption><span>刻版中的邰立平</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure><figure class=\"exhibit-figure \"><img class=\"\" src=\"images/archive.jpg\" alt=\"绘画中的邰立平\" loading=\"lazy\"><figcaption><span>绘画中的邰立平</span><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">图像与资料来源 ↗</a></figcaption></figure></div><a class=\"game-invitation\" href=\"#/workshop/classic\"><span>从观看到动手</span><h2>试着刻一块电子木版 →</h2><p>选择纹样、刻出线条，印下自己的第一张作品。</p></a><div class=\"page-turn\"><a href=\"#/topic/tools\">← 工具材料</a><a href=\"#/topic/printing\">套印染填 →</a></div>"
  },
  "visit": {
    "classes": "visit-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / ON THE TABLE</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>刀、版、纸之间</h1><p class=\"subtitle\">手艺，从这些寻常物件开始。</p></div><div id=\"tour-routes\" data-tour-view=\"full\"></div><p class=\"workbench-note\">工作案为原创数字示意。纸上作品：秦琼、敬德，图像来源见作品画廊。</p><div class=\"page-turn\"><a href=\"#/topic/overview\">← 年画概览</a><a href=\"#/workshop/classic\">刻版工坊 →</a></div>"
  },
  "gallery": {
    "classes": "collection-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / PRINT COLLECTION</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>年画作品选集</h1><p class=\"subtitle\">看见线条，也看见一纸之中的生活。</p></div><nav class=\"feature-skip\" aria-label=\"作品展厅快捷入口\"><a href=\"#artwork-study\">先细读一幅画 ↗</a><a href=\"#collection-wall\">浏览全部19组作品 ↓</a></nav><div id=\"artwork-study\"></div><div class=\"gallery-intro\"><p>从门神、戏曲到生活场景，汇集19组年画图像。点击放大，按题材浏览。</p><span class=\"edition-note\">图像学习展 / 各图附来源</span></div><nav class=\"filter-bar\" aria-label=\"按题材筛选\"><button data-filter=\"全部\" aria-pressed=\"true\">全部</button><button data-filter=\"门神\" aria-pressed=\"false\">门神</button><button data-filter=\"故事\" aria-pressed=\"false\">故事</button><button data-filter=\"吉祥\" aria-pressed=\"false\">吉祥</button><button data-filter=\"风俗\" aria-pressed=\"false\">风俗</button></nav><p id=\"filter-status\" class=\"caption\" aria-live=\"polite\">显示全部 19 组作品</p><div class=\"collection-wall\" id=\"collection-wall\"><article class=\"work-card\" data-category=\"门神\"><button class=\"art-button\" data-enlarge=\"hero\" aria-label=\"放大钟馗\"><img class=\"\" src=\"images/hero.jpg\" alt=\"钟馗\" loading=\"lazy\"><span>钟馗 ↗</span></button><div class=\"work-info\"><small>01 / 门神</small><p>朱色线条与人物姿态，形成鲜明的视觉力量。</p><a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"门神\"><button class=\"art-button\" data-enlarge=\"tradition\" aria-label=\"放大秦琼、敬德\"><img class=\"\" src=\"images/tradition.jpg\" alt=\"秦琼、敬德\" loading=\"lazy\"><span>秦琼、敬德 ↗</span></button><div class=\"work-info\"><small>02 / 门神</small><p>一对门神的兵器、姿态与服饰彼此呼应。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"故事\"><button class=\"art-button\" data-enlarge=\"story\" aria-label=\"放大对松关\"><img class=\"\" src=\"images/story.jpg\" alt=\"对松关\" loading=\"lazy\"><span>对松关 ↗</span></button><div class=\"work-info\"><small>03 / 故事</small><p>从手势、朝向和人物位置观察戏剧场面。</p><a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"故事\"><button class=\"art-button\" data-enlarge=\"themes\" aria-label=\"放大三盗芭蕉扇\"><img class=\"\" src=\"images/themes.jpg\" alt=\"三盗芭蕉扇\" loading=\"lazy\"><span>三盗芭蕉扇 ↗</span></button><div class=\"work-info\"><small>04 / 故事</small><p>题名据画面题字；留意芭蕉扇和人物关系。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"风俗\"><button class=\"art-button\" data-enlarge=\"life\" aria-label=\"放大女十忙\"><img class=\"\" src=\"images/life.jpg\" alt=\"女十忙\" loading=\"lazy\"><span>女十忙 ↗</span></button><div class=\"work-info\"><small>05 / 风俗</small><p>多个生活片段被组织进同一幅饱满的图像。</p><a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"master\" aria-label=\"放大童子抱鱼\"><img class=\"\" src=\"images/master.jpg\" alt=\"童子抱鱼\" loading=\"lazy\"><span>童子抱鱼 ↗</span></button><div class=\"work-info\"><small>06 / 吉祥</small><p>画面描述：童子、鱼、莲与器物共同组成装饰图像。</p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"longevity\" aria-label=\"放大连年有余 人寿年丰\"><img class=\"\" src=\"images/longevity.jpg\" alt=\"连年有余 人寿年丰\" loading=\"lazy\"><span>连年有余 人寿年丰 ↗</span></button><div class=\"work-info\"><small>07 / 吉祥</small><p>作者：邰怡。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"门神\"><button class=\"art-button\" data-enlarge=\"officials\" aria-label=\"放大加官进爵 加官进禄\"><img class=\"\" src=\"images/officials.jpg\" alt=\"加官进爵 加官进禄\" loading=\"lazy\"><span>加官进爵 加官进禄 ↗</span></button><div class=\"work-info\"><small>08 / 门神</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"门神\"><button class=\"art-button\" data-enlarge=\"general\" aria-label=\"放大老将军\"><img class=\"\" src=\"images/general.jpg\" alt=\"老将军\" loading=\"lazy\"><span>老将军 ↗</span></button><div class=\"work-info\"><small>09 / 门神</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"liuhai\" aria-label=\"放大刘海撒金钱\"><img class=\"\" src=\"images/liuhai.jpg\" alt=\"刘海撒金钱\" loading=\"lazy\"><span>刘海撒金钱 ↗</span></button><div class=\"work-info\"><small>10 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"fish\" aria-label=\"放大鱼乐图\"><img class=\"\" src=\"images/fish.jpg\" alt=\"鱼乐图\" loading=\"lazy\"><span>鱼乐图 ↗</span></button><div class=\"work-info\"><small>11 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"flowers\" aria-label=\"放大倩女寻梅 佳人爱菊\"><img class=\"\" src=\"images/flowers.jpg\" alt=\"倩女寻梅 佳人爱菊\" loading=\"lazy\"><span>倩女寻梅 佳人爱菊 ↗</span></button><div class=\"work-info\"><small>12 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"风俗\"><button class=\"art-button\" data-enlarge=\"family\" aria-label=\"放大祖孙乐 婆孙戏\"><img class=\"\" src=\"images/family.jpg\" alt=\"祖孙乐 婆孙戏\" loading=\"lazy\"><span>祖孙乐 婆孙戏 ↗</span></button><div class=\"work-info\"><small>13 / 风俗</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"风俗\"><button class=\"art-button\" data-enlarge=\"busy\" aria-label=\"放大女十忙图\"><img class=\"\" src=\"images/busy.jpg\" alt=\"女十忙图\" loading=\"lazy\"><span>女十忙图 ↗</span></button><div class=\"work-info\"><small>14 / 风俗</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"children\" aria-label=\"放大增福童子 纳祥童子\"><img class=\"\" src=\"images/children.jpg\" alt=\"增福童子 纳祥童子\" loading=\"lazy\"><span>增福童子 纳祥童子 ↗</span></button><div class=\"work-info\"><small>15 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"vase\" aria-label=\"放大富贵花瓶菊、梅\"><img class=\"\" src=\"images/vase.jpg\" alt=\"富贵花瓶菊、梅\" loading=\"lazy\"><span>富贵花瓶菊、梅 ↗</span></button><div class=\"work-info\"><small>16 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"seasons\" aria-label=\"放大四时报喜\"><img class=\"\" src=\"images/seasons.jpg\" alt=\"四时报喜\" loading=\"lazy\"><span>四时报喜 ↗</span></button><div class=\"work-info\"><small>17 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"auspice\" aria-label=\"放大吉庆有余\"><img class=\"\" src=\"images/auspice.jpg\" alt=\"吉庆有余\" loading=\"lazy\"><span>吉庆有余 ↗</span></button><div class=\"work-info\"><small>18 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article><article class=\"work-card\" data-category=\"吉祥\"><button class=\"art-button\" data-enlarge=\"butterfly\" aria-label=\"放大猫蝶富贵\"><img class=\"\" src=\"images/butterfly.jpg\" alt=\"猫蝶富贵\" loading=\"lazy\"><span>猫蝶富贵 ↗</span></button><div class=\"work-info\"><small>19 / 吉祥</small><p>作者：邰立平。题名与作者据美术馆公开资料。</p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">查看原始出处 ↗</a></div></article></div><div class=\"page-turn\"><a href=\"#/gallery\">← 作品画廊</a><a href=\"#/workshop/classic\">刻版工坊 →</a></div>"
  },
  "about": {
    "classes": "article",
    "body": "<div class=\"eyebrow\">FENGXIANG WOODBLOCK PRINTS / 18</div><h1>网站介绍</h1><p class=\"subtitle\">西府木版艺术馆 · 项目说明</p><div class=\"article-lead\"><div><p>这是一个面向课堂与公众入门学习的凤翔木版年画主题网站，以文化介绍、作品欣赏和互动学习组织内容。</p><p class=\"caption\">文化学习 / 陕西 · 西府</p></div><img class=\"\" src=\"images/hero.jpg\" alt=\"凤翔木版年画，图像来源国家图书馆中国记忆项目\"></div><div class=\"notice\">课程要求提示：图片要求使用AXURE制作演示素材。本站实现对应交互效果，但若教师严格要求AXURE源文件，仍需另行制作并提交.rp及导出文件。传统frameset已淘汰，本项目使用固定布局配合iframe实现上方固定、左侧导航、右侧内容切换。</div><section class=\"article-section\"><span>01</span><div><h2>主题与组织</h2><p>首页引导进入历史、非遗、工艺、作品、人物、影像和学习栏目。全站含首页与20个独立子页面，文件按html、images、css、js、media分类。</p></div></section><section class=\"article-section\"><span>02</span><div><h2>技术与提交</h2><p>采用固定顶部、左侧导航及内联框架；包含CSS滤镜、图文混排、图片热点、轮播、动态面板、弹窗、表格、表单和视频。动画以HTML/CSS/JavaScript实现，未包含AXURE源文件或Flash。登录注册仅作界面演示，不创建真实账号。</p></div></section><section class=\"material-register\"><h2>素材来源与使用说明</h2><p>作品、人物和工艺图像分别附原始来源。本站新增版面纹样、游戏参考线与电子印张为原创演示图形，不作为传统年画实物。</p><div class=\"source-register\"><p><a class=\"source-link\" href=\"https://www.lnmsg.net/newsinfo/2459180.html\" target=\"_blank\" rel=\"noopener\">岭南美术馆：作品、作者与肖像资料 ↗</a></p><p><a class=\"source-link\" href=\"https://memory.nlc.cn/topic/resource/201\" target=\"_blank\" rel=\"noopener\">国家图书馆中国记忆：年画作品 ↗</a></p><p><a class=\"source-link\" href=\"https://www.sxfycc.com/home/Index/library_detail.html?id=16\" target=\"_blank\" rel=\"noopener\">陕西非遗：作品与工艺图片 ↗</a></p><p><a class=\"source-link\" href=\"https://ich.nlc.cn/detail/1937\" target=\"_blank\" rel=\"noopener\">国家图书馆：邰立平资料与影像 ↗</a></p><p><a class=\"source-link\" href=\"https://www.zgbk.com/c/2022-12-22/88964.shtml\" target=\"_blank\" rel=\"noopener\">中国大百科全书：相关视频 ↗</a></p><p><a class=\"source-link\" href=\"https://www.ihchina.cn/project_details/13911.html\" target=\"_blank\" rel=\"noopener\">中国非遗网：项目名录 ↗</a></p></div><p>图片用于课程学习展示，原作与摄影权利归来源方；公开转载或商业使用需另行核实许可。</p></section><div class=\"page-turn\"><a href=\"#/tools\">← 上一篇</a><a href=\"#/about\">下一篇 →</a></div>"
  },
  "experience": {
    "classes": "experience-page",
    "body": "<div class=\"page-heading\"><div class=\"eyebrow\">FENGXIANG / WOODBLOCK PLAY</div><span class=\"small-seal\" aria-hidden=\"true\">印</span><h1>刻一块电子木版</h1><p class=\"subtitle\">留下刀痕，选一抹墨色，印出自己的图案。</p></div><p><a class=\"fy-btn\" href=\"#/workshop/classic\">进入电子刻版工坊 ↗</a></p><details class=\"observation-fold\"><summary>继续探索：在真实年画里寻找线条与色块</summary><div class=\"hotspot\"><img class=\"\" src=\"images/tradition.jpg\" alt=\"门神画面观察\" loading=\"lazy\"><button style=\"top:25%;left:25%\" data-note=\"看轮廓：人物、兵器和服饰用清楚的线条相互区分。\">1</button><button style=\"top:52%;left:70%\" data-note=\"看色块：相邻颜色的反差，让细节更容易辨认。\">2</button><button style=\"top:75%;left:36%\" data-note=\"看对称：左右姿态形成呼应，又各自保留变化。\">3</button></div></details><div class=\"page-turn\"><a href=\"#/topic/craft\">← 制作工艺</a><a href=\"#/gallery\">作品画廊 →</a></div>"
  }
};
  var archive = 'https://www.sxfycc.com/home/Index/library_detail.html?id=16';
  var museum = 'https://www.lnmsg.net/newsinfo/2459180.html';
  var works = [
    {
      id: 'tradition', title: '秦琼与敬德', file: 'tradition', credit: '陕西非遗数字资源 · 凤翔木版年画', source: archive,
      note: '一对人物，一起看他们的脸、衣甲和坐骑。',
      points: [
        { x: 35, y: 24, title: '01 · 两种面容', copy: '左侧人物用浅色面部和黑线勾出眉眼、胡须；右侧人物的面部则以深色为底，叠上红、白线条。放在同一幅对画里，两张脸形成鲜明的视觉区别。', tip: '也看看右侧人物的面部，再比较眼睛与胡须的画法。' },
        { x: 40, y: 52, title: '02 · 衣甲里的色块', copy: '红、绿在衣甲的不同部位交替出现，黄色填进肩部和护膝的小格子里。细线刻出的纹样与大块平涂并置，让人物既有整体的体量，也有可细看的层次。', tip: '沿肩部、腰带和膝部向下观察，找一找反复出现的红绿配色。' },
        { x: 29, y: 77, title: '03 · 坐骑与轮廓', copy: '左侧坐骑以黄色为主，右侧以红色为主；弯曲的颈部和伸展的腿让下半幅充满方向感。人物、兵器和坐骑几乎占满纸面，边缘只留出窄窄的空隙。', tip: '从马头一路看到马尾，留意轮廓线如何组织整幅对画。' }
      ]
    },
    {
      id: 'themes', title: '三盗芭蕉扇', file: 'themes', credit: '陕西非遗数字资源 · 凤翔木版年画', source: archive,
      note: '同一张纸上，人物、题字和弯曲的线共同讲述故事。',
      points: [
        { x: 26, y: 53, title: '01 · 服饰与手势', copy: '画面左侧的两位人物并排站立，衣裙由细长线条向下展开。中间人物一只手朝前伸出，头饰与衣缘的红色把视线引到她的动作上。这里先读手势，再读人物之间的关系。', tip: '比较左侧人物的静立姿态与右下方人物的迈步动作。' },
        { x: 56, y: 40, title: '02 · 画中的扇子', copy: '画面中可以看到不止一把扇子，扇面内部以密集的短线表示叶脉。扇柄与人物手臂相连，既是可以辨认的物件，也把不同人物的动作联系起来。', tip: '找到中部与右侧的两把扇子，比较它们的大小和方向。' },
        { x: 66, y: 25, title: '03 · 曲线分出场景', copy: '红色曲线围绕着右侧上、下两组形象，像画中画一样划分空间。山石、树木与远处屋舍画得较为简练，人物动作因此更显眼。画面上方还能读到作品题字。', tip: '顺着这条红线向下看，观察一个画面如何容纳多组动作。' }
      ]
    },
    {
      id: 'auspice', title: '吉庆有余', file: 'auspice', credit: '邰立平 · 凤翔年画／岭南美术馆文章图注', source: museum,
      note: '大鱼、孩童和荷叶，在大小与疏密之间形成节奏。',
      points: [
        { x: 49, y: 63, title: '01 · 一片片鱼鳞', copy: '大鱼横贯画面的下半部，鱼鳞由一排排弧形黑线组成。密集的黑白纹理与红色鱼鳍、蓝绿色荷叶互相衬托，鱼身因此成为画面最醒目的纹样区域。', tip: '对比鱼身的密线与鱼头的大块深色，看看疏密如何变化。' },
        { x: 56, y: 36, title: '02 · 面部的轻重', copy: '孩童的眉、眼、鼻、口用较少的黑线画出，双颊与额头以红色点染。面部留白较多，与周围衣服、鱼鳞和叶片的密集装饰形成对照。', tip: '把视线从脸部移到衣袖，比较线条数量与色彩面积。' },
        { x: 82, y: 42, title: '03 · 花叶围合画面', copy: '右侧的花朵、叶片和细长茎秆向上展开，填满人物身旁的空间。蓝绿色叶片与粉红花瓣交错，和左侧鱼尾的红色呼应，将主体围合在画面中央。', tip: '沿着叶片尖端与鱼尾的外轮廓，看画面怎样在边缘收住。' }
      ]
    },
    {
      id: 'vase', title: '富贵花瓶菊、梅', file: 'vase', credit: '邰立平 · 凤翔年画／岭南美术馆文章图注', source: museum,
      note: '成对陈设，花枝和器物各有不同的线条语言。',
      points: [
        { x: 25, y: 24, title: '01 · 花瓣与枝条', copy: '左幅花朵以层层展开的细长花瓣组织形状，右幅花枝则显出转折清楚的长线。两边都把花枝伸向上方，但线条的疏密与伸展方式并不相同。', tip: '在两幅之间来回看：哪里最密，哪里又留出了纸面的颜色？' },
        { x: 75, y: 57, title: '02 · 花瓶的装饰', copy: '左右花瓶在中轴附近竖直摆放，瓶腹用醒目的色块和装饰纹样填充。右幅偏橙红，左幅偏蓝灰；瓶口较窄、瓶腹较宽，颜色与外形一起稳住整组陈设。', tip: '比较两只瓶子的瓶口、瓶腹和底座，而不只看花枝。' },
        { x: 35, y: 78, title: '03 · 器物如何叠放', copy: '花瓶旁的小型器物与几案前后交错，直线和折角密集出现在下半幅。和上部自由伸展的花枝相比，这些几何形状让画面显得更有秩序。', tip: '沿桌脚与器物边缘向下看，找出前后遮挡的地方。' }
      ]
    },
    {
      id: 'butterfly', title: '猫蝶富贵', file: 'butterfly', credit: '邰立平 · 凤翔年画／岭南美术馆文章图注', source: museum,
      note: '顺着人物的手，寻找蝴蝶、花篮与小猫之间的联系。',
      points: [
        { x: 21, y: 22, title: '01 · 左上角的蝴蝶', copy: '左上方的蝴蝶以红、蓝绿色组成弯曲的双翼；一条细线伸向人物抬起的手。宽阔的翅膀与轻细的连线放在一起，让画面上方显得活泼而轻盈。', tip: '顺着细线看到人物的手，再看手指的位置与方向。' },
        { x: 84, y: 64, title: '02 · 小猫的花纹', copy: '右下方的小猫身上散布着蓝绿色斑块，红线勾出耳朵、背部与尾部。它的身体比人物小，轮廓却十分完整；一只手落在猫背附近，将人物和动物连在一起。', tip: '把猫背的曲线和人物衣袖的弧线放在一起比较。' },
        { x: 23, y: 70, title: '03 · 花篮的编织线', copy: '左下方花篮用密集的横竖线表现编织，花朵则用弯曲、放射状的线条画出。篮子的规整纹样与花叶的自由形状并置，和右侧的小猫一起平衡了下半幅。', tip: '从篮身的直线看到花瓣的曲线，感受不同纹理的节奏。' }
      ]
    },
    {
      id: 'family', title: '祖孙乐 婆孙戏', file: 'family', credit: '邰立平 · 凤翔年画／岭南美术馆文章图注', source: museum,
      note: '把目光放在小小的动作上，看一对生活场景。',
      points: [
        { x: 22, y: 47, title: '01 · 左幅人物的相向', copy: '左幅中，长者与孩童面对面靠近，手臂在身前相接。两个人物的头部、目光和手势集中在一个很小的区域，成为这幅画最容易停留观看的地方。', tip: '再比较右幅人物的姿态：两组人物怎样用动作形成呼应？' },
        { x: 83, y: 26, title: '02 · 上方的题字', copy: '两幅画都把竖排文字安排在人物上方，文字与画面的外框之间保有空隙。黑色字迹、人物轮廓与红绿衣饰各占一个层次，让阅读和看画可以交替进行。', tip: '先把文字当作画面中的线条，看看它怎样分配上半幅的空间。' },
        { x: 29, y: 74, title: '03 · 家中陈设与花盆', copy: '两幅人物身后都有几案和瓶插物，前方又摆着小花盆；人物被这些日常陈设包围。下部的器物画得小而具体，使视线从人物动作延伸到室内的细节。', tip: '找出左右两幅重复出现的器物，再看它们的形状有哪些变化。' }
      ]
    }
  ];

  function mountArtStudy(host) {
    if (!host || host.dataset.ready) return;
    host.dataset.ready = 'true';
    host.innerHTML = '<section class="as-study" aria-labelledby="as-title">' +
      '<div class="as-heading"><div><span class="as-kicker">LOOK CLOSER · 作品细读</span><h2 id="as-title">走近一幅年画</h2></div><p>选一件作品，点亮三个细节。<br>从线条、色块与构图，慢慢看进去。</p></div>' +
      '<div class="as-works" role="group" aria-label="选择细读作品"></div>' +
      '<div class="as-work-heading"><h3 id="as-work-title"></h3><p id="as-work-note"></p></div>' +
      '<div class="as-layout"><figure class="as-figure"><div class="as-image-wrap"><img class="as-full-image" alt="" decoding="async"><div class="as-hotspots" role="group" aria-label="选择作品细节"></div></div><figcaption class="as-caption">' +
      '<span id="as-credit"></span><a class="as-source" target="_blank" rel="noopener noreferrer">查看原始图注 ↗</a></figcaption></figure>' +
      '<div class="as-detail"><div class="as-crop" role="img"></div><div class="as-detail-text" aria-live="polite" aria-atomic="true"><span class="as-detail-label">局部观画</span><h4 id="as-detail-title"></h4><p id="as-detail-copy"></p><p class="as-tip" id="as-detail-tip"></p></div>' +
      '<div class="as-point-controls" role="group" aria-label="切换细节"><button type="button" data-as-previous aria-label="上一个细节">← 上一处</button><span id="as-point-count" aria-hidden="true"></span><button type="button" data-as-next aria-label="下一个细节">下一处 →</button></div></div></div>' +
      '<p class="as-method">作品名与作者按链接中的原始图注标注；细节说明为本站基于画面的观察。局部放大仅用于看画，原图保持完整。</p></section>';

    var selectedWork = 0;
    var selectedPoint = 0;
    var image = host.querySelector('.as-full-image');
    var crop = host.querySelector('.as-crop');
    var hotspotLayer = host.querySelector('.as-hotspots');
    var workButtons = host.querySelector('.as-works');
    var imageVersion = 0;

    works.forEach(function (work, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'as-work-button';
      button.dataset.work = work.id;
      button.setAttribute('aria-pressed', 'false');
      button.textContent = work.title;
      button.addEventListener('click', function () { selectWork(index); });
      workButtons.appendChild(button);
    });

    function positionCrop() {
      if (!image.naturalWidth || !crop.clientWidth) return;
      var point = works[selectedWork].points[selectedPoint];
      var width = crop.clientWidth;
      var height = crop.clientHeight;
      var scale = Math.max(width / (image.naturalWidth * .37), height / (image.naturalHeight * .37));
      var renderedWidth = image.naturalWidth * scale;
      var renderedHeight = image.naturalHeight * scale;
      var left = Math.max(0, Math.min(renderedWidth - width, point.x / 100 * renderedWidth - width / 2));
      var top = Math.max(0, Math.min(renderedHeight - height, point.y / 100 * renderedHeight - height / 2));
      crop.style.backgroundSize = renderedWidth + 'px ' + renderedHeight + 'px';
      crop.style.backgroundPosition = '-' + left + 'px -' + top + 'px';
    }

    function selectPoint(index) {
      selectedPoint = (index + 3) % 3;
      var point = works[selectedWork].points[selectedPoint];
      host.querySelector('#as-detail-title').textContent = point.title;
      host.querySelector('#as-detail-copy').textContent = point.copy;
      host.querySelector('#as-detail-tip').textContent = point.tip;
      host.querySelector('#as-point-count').textContent = (selectedPoint + 1) + ' / 3';
      hotspotLayer.querySelectorAll('button').forEach(function (button, i) {
        button.setAttribute('aria-pressed', String(i === selectedPoint));
      });
      crop.setAttribute('aria-label', works[selectedWork].title + '，' + point.title.slice(5) + '局部放大');
      positionCrop();
    }

    function selectWork(index) {
      selectedWork = index;
      var work = works[index];
      var source = 'images/' + work.file + '.jpg';
      var version = ++imageVersion;
      host.querySelector('#as-work-title').textContent = '《' + work.title + '》';
      host.querySelector('#as-work-note').textContent = work.note;
      host.querySelector('#as-credit').textContent = work.credit;
      host.querySelector('.as-source').href = work.source;
      image.alt = '凤翔木版年画《' + work.title + '》完整图像';
      crop.style.backgroundImage = 'url("' + source.replace(/"/g, '%22') + '")';
      image.onload = function () { if (version === imageVersion) positionCrop(); };
      image.src = source;
      workButtons.querySelectorAll('button').forEach(function (button, i) {
        button.setAttribute('aria-pressed', String(i === index));
      });
      hotspotLayer.innerHTML = '';
      work.points.forEach(function (point, pointIndex) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'as-hotspot';
        button.style.left = point.x + '%';
        button.style.top = point.y + '%';
        button.textContent = pointIndex + 1;
        button.setAttribute('aria-label', '查看细节' + (pointIndex + 1) + '：' + point.title.slice(5));
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', function () { selectPoint(pointIndex); });
        hotspotLayer.appendChild(button);
      });
      selectPoint(0);
      if (image.complete) positionCrop();
    }

    host.querySelector('[data-as-previous]').addEventListener('click', function () { selectPoint(selectedPoint - 1); });
    host.querySelector('[data-as-next]').addEventListener('click', function () { selectPoint(selectedPoint + 1); });
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => { if (host.isConnected) positionCrop(); else observer.disconnect(); });
      observer.observe(crop);
    }
    selectWork(0);
  }


function mountArtisanDesk(mount){
if (!mount || mount.dataset.ready === "true") return;
mount.dataset.ready = "true";
  const source = 'https://www.sxfycc.com/home/Index/library_detail.html?id=16';
  const scenes = [
    {
      name: '刻版', image: 'studio', width: 724, height: 1015,
      alt: '邰立平俯身观察木版，双手握持工具，工具前端接近版面。',
      title: '沿着手的方向，寻找一条线',
      summary: '这张照片记录邰立平刻版的场景。先看双手的握持位置，再顺着工具的方向，寻找它与版面相接的地方。',
      tool: '可见木质手柄与伸出的工具前端。手、手柄和版面之间的距离，是这张照片里值得慢慢观察的关系。',
      prompts: ['比较工具接近位置与周围纹样的疏密。', '观察双手怎样靠近同一处细节。'],
      spots: [
        { label: '看握持位置', x: 28, y: 70, crop: { x: 90, y: 565, w: 360, h: 300 },
          text: '手掌包住木质手柄，手指靠近工具的前段。观察手、手柄和工具伸出方向之间的关系。',
          question: '如果只沿工具的方向看，你能找到版面上的接近位置吗？' },
        { label: '看版面线条', x: 46, y: 88, crop: { x: 225, y: 775, w: 365, h: 225 },
          text: '工具前端接近人物图像的细部，周围可以看到密集的线纹与表面起伏。把附近纹样与远处纹样作比较。',
          question: '哪些线条较密，哪些区域留出了更大的空间？' }
      ]
    },
    {
      name: '绘画', image: 'archive', width: 1228, height: 825,
      alt: '邰立平在铺开的年画前执笔绘画，前景可见笔筒中的多支笔。',
      title: '从笔端，看见色块的边缘',
      summary: '画面里，邰立平的笔端靠近人物面部。把注意力放在手中的笔与纸上的颜色，再看看案边摆放的笔具。',
      tool: '手中笔具与前景笔筒形成了两个观察区域：一处是正在使用的笔，一处是不同外形的笔具。可以比较笔杆和笔头的形状。',
      prompts: ['顺着笔杆，寻找笔端对应的颜色区域。', '比较人物面部与周围装饰的色块大小。'],
      spots: [
        { label: '看笔端位置', x: 25, y: 78, crop: { x: 150, y: 455, w: 420, h: 315 },
          text: '握笔的手位于纸张左侧，笔端靠近人物面部的一小块颜色。沿笔杆方向观察笔端，再比较相邻色块的边缘。',
          question: '笔端附近的色块，与周围大面积的颜色有什么不同？' },
        { label: '看案边笔具', x: 73, y: 73, crop: { x: 735, y: 380, w: 360, h: 380 },
          text: '前景笔筒中可见多支笔，笔杆粗细与笔头外形各不相同。把它们与手中正在使用的笔作外形比较。',
          question: '你能找到一支外形与手中那支接近的笔吗？' }
      ]
    },
    {
      name: '拓印', image: 'rubbing', width: 877, height: 639,
      alt: '拓印展示照片：工作台上可见纸张、深色版面与操作工具，右侧纸上已有图像。',
      title: '把手、版和纸放在一起看',
      summary: '这张拓印展示照片把人物与工作台一同记录下来。先看手与工具，再对照桌面的深色区域和铺开的纸张。',
      tool: '画面中可见手持工具、工作台上的版面和纸张。观察它们的位置关系，可以帮助理解为什么制作过程需要在同一工作台上相互配合。',
      prompts: ['从手的位置，找到工作台上的接近区域。', '比较纸面上的图像与旁边较深的版面。'],
      spots: [
        { label: '看手与工具', x: 43, y: 65, crop: { x: 240, y: 315, w: 300, h: 255 },
          text: '戴手套的手握住工具，位于工作台前方。观察工具的朝向，以及它与桌面区域的距离。',
          question: '沿着工具的朝向，视线会落到工作台的哪一处？' },
        { label: '看版与纸', x: 65, y: 69, crop: { x: 415, y: 365, w: 390, h: 250 },
          text: '深色区域与铺开的纸张相邻，右侧纸面已经可见线条图像。留意纸张、版面和手的位置怎样在工作台上靠近。',
          question: '哪些部分是纸张的边缘，哪些部分是图像的轮廓？' }
      ]
    }
  ];

  mount.innerHTML = `
    <section class="ad-desk" aria-labelledby="ad-title">
      <div class="ad-heading"><span class="ad-kicker">THE ARTISAN'S DESK / 照片观察</span><h2 id="ad-title">传承人的工作台</h2><p>从三张真实照片，看手、工具与图像怎样相遇。</p></div>
      <div class="ad-steps" role="group" aria-label="选择工作台观察场景">
        ${scenes.map((scene, index) => `<button type="button" class="ad-step" data-scene="${index}" aria-pressed="${index === 0}" aria-controls="ad-scene"><span>0${index + 1}</span>${scene.name}<b aria-hidden="true">↗</b></button>`).join('')}
      </div>
      <div class="ad-workbench" id="ad-scene">
        <figure class="ad-photo-panel">
          <div class="ad-stage"><div class="ad-image-canvas"><img class="ad-photo" alt="" loading="lazy"><button type="button" class="ad-hotspot" data-spot="0">1</button><button type="button" class="ad-hotspot" data-spot="1">2</button></div></div>
          <figcaption class="ad-photo-caption"><span class="ad-photo-name"></span><a href="${source}" target="_blank" rel="noopener">照片原始来源：陕西非遗 ↗</a></figcaption>
        </figure>
        <div class="ad-reading"><span class="ad-scene-label"></span><h3 class="ad-scene-title"></h3><p class="ad-summary"></p><div class="ad-tool-note"><h4>工具观察</h4><p class="ad-tool"></p></div><div class="ad-prompt"><h4>再多看一眼</h4><ul class="ad-prompts"></ul></div><div class="ad-detail-buttons" role="group" aria-label="打开照片局部观察"></div></div>
      </div>
      <p class="ad-status" role="status" aria-live="polite" aria-atomic="true" tabindex="-1"></p>
      <p class="ad-context">这些提示由本站依据照片撰写，用于入门观察，并非传承人口述或完整工艺操作说明。照片不用于判断具体刀具型号、木材种类或颜料配方。</p>
    </section>
    <dialog class="ad-dialog" aria-labelledby="ad-detail-title">
      <div class="ad-dialog-header"><div><span class="ad-kicker">PHOTO DETAIL / 局部观察</span><h3 id="ad-detail-title"></h3></div><button type="button" class="ad-close" aria-label="关闭局部观察">关闭 ×</button></div>
      <div class="ad-dialog-body"><div class="ad-crop"><img class="ad-crop-image" alt=""></div><div class="ad-detail-reading"><p class="ad-detail-text"></p><div class="ad-detail-question"></div><p class="ad-crop-note">原照片局部裁切，仅作观察；完整画面可在工作台查看。</p><a href="${source}" target="_blank" rel="noopener">查看照片原始来源 ↗</a></div></div>
    </dialog>`;

  const $ = selector => mount.querySelector(selector);
  const $$ = selector => [...mount.querySelectorAll(selector)];
  const photo = $('.ad-photo');
  const dialog = $('.ad-dialog');
  const status = $('.ad-status');
  let current = 0;
  let trigger = null;

  function openDetail(index, opener) {
    const scene = scenes[current], spot = scene.spots[index], crop = spot.crop;
    trigger = opener;
    $('#ad-detail-title').textContent = `${scene.name} · ${spot.label}`;
    $('.ad-detail-text').textContent = spot.text;
    $('.ad-detail-question').textContent = '观察一下：' + spot.question;
    const img = $('.ad-crop-image');
    img.src = 'images/' + scene.image + '.jpg';
    img.alt = `${scene.name}照片局部：${spot.label}。${spot.text}`;
    img.style.width = (scene.width / crop.w * 100) + '%';
    img.style.left = (-crop.x / crop.w * 100) + '%';
    img.style.top = (-crop.y / crop.h * 100) + '%';
    $('.ad-crop').style.aspectRatio = crop.w + ' / ' + crop.h;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else {
      status.textContent = spot.label + '：' + spot.text + ' ' + spot.question;
      status.focus({ preventScroll: true });
    }
  }

  function showScene(index, announce = true) {
    current = index;
    const scene = scenes[index];
    $$('.ad-step').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    photo.alt = scene.alt;
    photo.src = 'images/' + scene.image + '.jpg';
    photo.width = scene.width;
    photo.height = scene.height;
    $('.ad-image-canvas').style.maxWidth = Math.min(scene.width, 580 * scene.width / scene.height) + 'px';
    $('.ad-photo-name').textContent = '0' + (index + 1) + ' / ' + scene.name + '观察';
    $('.ad-scene-label').textContent = '观察场景 0' + (index + 1) + ' / ' + scene.name;
    $('.ad-scene-title').textContent = scene.title;
    $('.ad-summary').textContent = scene.summary;
    $('.ad-tool').textContent = scene.tool;
    $('.ad-prompts').replaceChildren(...scene.prompts.map(text => {
      const item = document.createElement('li'); item.textContent = text; return item;
    }));
    $$('.ad-hotspot').forEach((button, i) => {
      const spot = scene.spots[i];
      button.style.left = spot.x + '%';
      button.style.top = spot.y + '%';
      button.setAttribute('aria-label', `${scene.name}局部${i + 1}：${spot.label}，打开局部放大`);
    });
    $('.ad-detail-buttons').replaceChildren(...scene.spots.map((spot, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'ad-detail-button';
      button.textContent = `${i + 1} · ${spot.label} ↗`;
      button.addEventListener('click', () => openDetail(i, button));
      return button;
    }));
    if (announce) status.textContent = `正在观察：${scene.name}。选择照片上的 1、2，或使用旁边的局部观察按钮，可放大查看。`;
  }

  $$('.ad-step').forEach(button => {
    button.addEventListener('click', () => showScene(Number(button.dataset.scene)));
    button.addEventListener('keydown', event => {
      const index = Number(button.dataset.scene);
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % scenes.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + scenes.length - 1) % scenes.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = scenes.length - 1;
      if (next === undefined) return;
      event.preventDefault(); showScene(next); $$('.ad-step')[next].focus();
    });
  });
  $$('.ad-hotspot').forEach(button => button.addEventListener('click', () => openDetail(Number(button.dataset.spot), button)));
  $('.ad-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { if (trigger?.isConnected) trigger.focus({ preventScroll: true }); });
  photo.addEventListener('error', () => { status.textContent = '图片暂未载入。请稍后重试，或检查图片文件是否随 App 一同解压。'; });
  showScene(0);

}
const groups={gallery:[['overview','年画概览'],['door','门画艺术'],['stories','戏曲故事'],['colors','色彩语言'],['motifs','纹样寓意'],['customs','岁时民俗'],['gallery','细读图像']],guide:[['craft','制作工艺'],['tools','工具材料'],['drawing','起稿刻版'],['printing','套印染填'],['masters','传承人物'],['video','影像展厅'],['heritage','非遗档案'],['history','历史沿革']],home:[['overview','年画概览'],['history','历史沿革'],['heritage','非遗档案'],['masters','传承人物'],['video','影像展厅']]};
const headings={gallery:'从图像读年画',guide:'工艺与传承专题',home:'认识凤翔年画'};
function links(group='guide'){
  const list=groups[group]||groups.guide;
  return `<nav class="fy-topic-links" aria-label="${headings[group]||headings.guide}"><span class="fy-eyebrow">专题 / MORE TO EXPLORE</span><h2>${headings[group]||headings.guide}</h2><div>${list.map(([id,title])=>`<a href="#/topic/${id}">${title}<span aria-hidden="true">↗</span></a>`).join('')}</div></nav>`;
}
const group=key=>groups.gallery.some(([id])=>id===key)?'gallery':'guide';
function render(parts,mount){
  if(parts[0]!=='topic')return false;
  const key=parts[1];
  if(!Object.hasOwn(articles,key))return false;
  const {classes,body}=articles[key], section=group(key);
  mount.innerHTML=`<article class="fy-topic ${classes} topic-${key}" aria-labelledby="fy-topic-title"><a class="fy-topic-back" href="#/${section}">← ${section==='gallery'?'藏品展厅':'工艺手册'}</a>${body}${links(section)}<dialog class="fy-topic-dialog" aria-label="细节观察"><form method="dialog"><button type="submit" class="fy-btn soft" aria-label="关闭细节">关闭 ×</button></form><div class="fy-topic-detail"></div></dialog></article>`;
  const scope=mount.querySelector('.fy-topic'); scope.querySelector('h1').id='fy-topic-title';
  const dialog=scope.querySelector('.fy-topic-dialog'), detail=dialog.querySelector('.fy-topic-detail');
  const colorButtons=[...scope.querySelectorAll('[data-pigment]')];
  const sample=scope.querySelector('.palette-sample');
  const filters=[...scope.querySelectorAll('[data-filter]')];
  const cards=[...scope.querySelectorAll('[data-category]')];
  let trigger;
  colorButtons[0]?.setAttribute('aria-pressed','true');
  const facet=status=>scope.querySelector('#filter-status').textContent=status;
  scope.addEventListener('click',e=>{
    const button=e.target.closest('button'); if(!button)return;
    if(button.hasAttribute('data-enlarge')||button.hasAttribute('data-note')){
      trigger=button;
      if(button.hasAttribute('data-enlarge')&&/^[a-z]+$/.test(button.dataset.enlarge)){
        const art=new Image(); art.src='images/'+button.dataset.enlarge+'.jpg'; art.alt=button.querySelector('img')?.alt||button.getAttribute('aria-label')||'凤翔木版年画';
        detail.replaceChildren(art);
      }else detail.textContent=button.dataset.note||'';
      if(typeof dialog.showModal==='function')dialog.showModal(); else dialog.setAttribute('open','');
    }else if(button.hasAttribute('data-pigment')&&sample){
      sample.style.setProperty('--sample',button.dataset.pigment);
      scope.querySelector('#pigment-name').textContent=button.textContent.trim();
      colorButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    }else if(button.hasAttribute('data-filter')&&filters.length){
      const cat=button.dataset.filter;
      filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      let visible=0;
      cards.forEach(card=>{card.hidden=cat!=='全部'&&card.dataset.category!==cat;if(!card.hidden)visible++;});
      facet(`${cat} / 显示 ${visible} 组作品`);
    }
  });
  dialog.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
  if(key==='masters')mountArtisanDesk(scope.querySelector('#artisan-desk'));
  if(key==='gallery')mountArtStudy(scope.querySelector('#artwork-study'));
  if(key==='visit')window.ToolScene?.mount(scope.querySelector('#tour-routes'),{targets:{drawing:'#/topic/drawing',tools:'#/topic/tools',printing:'#/topic/printing'}});
  return true;
}
window.Topics={render,links,group};
})();
