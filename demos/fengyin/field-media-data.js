(() => {
'use strict';
const nf='https://static.nfnews.com/content/202102/10/c4776155.html', nlc='https://ich.nlc.cn/detail/1937';
const group='陕西省艺术馆藏 · 南方+原图图录';
const works=[
 ['vase-earth','花瓶土地','清 · 28 × 21 cm','vase','花瓶与神像如何在有限的画幅中安排？可以与馆内瓶花题材对照。','topic/customs'],
 ['stove-flowers','四季花灶君','清 · 28 × 22 cm','seasons','先从题名找到节俗线索，再比较“四季花”在两个题材中承担什么作用。','topic/customs'],
 ['whip-horse','快马加鞭','清 · 10 × 10 cm','general','试着从小幅作品里找到最先抓住视线的线条，比较大幅武将画的构图。','lesson/carve'],
 ['phoenix-peony','双凤戏牡丹','清 · 52 × 52 cm','flowers','看左右两侧形象如何围绕花形组成一张画。工坊的牡丹是主题相近的教学图样。','workshop/print/peony'],
 ['each-ability','各显其能','清 · 22 × 33 cm','family','任选两个人物，比较动作、手持物与彼此之间的空隙。','topic/stories']
].map(([id,title,meta,work,guide,practice])=>({id,title,kind:'work',credit:group,meta,work,guide,practice,url:nf,sourceHint:`进入图录后查找「${title}」。`,tags:['draft','finish']}));
const museumBase='https://collections.culture.tw/nmh_collectionsweb/Collection?GID=';
const imgBase='https://collections.culture.tw/nmh_collectionsweb/File/14/JPG200/';
const openMuseum=[
 ['troop-tiny','小人国', '85-00490','MQM2MZM7MA','22 × 14.2 cm','戏曲故事','themes','生活与讽世题材可以用分格来讲。同一画面中，各小场景之间的间隔有什么作用？','culture','topic/stories',['draft']],
 ['chess-wits','三智观棋','85-00492','MKM2MZM7MA','14 × 22 cm','戏曲故事','themes','先跟着人物视线找棋局，再看看不看题名时能否分辨故事的中心。','carve','lesson/carve',['carve']],
 ['heaven-official','文官门神（天官赐福）','85-00493','M8MRMZM7MA','22 × 12.2 cm','门画','officials','先观察单色门画如何只用线条组织人物和服饰，再切到教学印样只看墨线。','color','color-lab',['press']],
 ['dragon-king-print','龙王','85-00487','MCM2MZM7MA','26.1 × 22 cm','故事与吉祥','auspice','找出单色印张里疏密变化最大的区域。轮廓、局部纹理和空白分别出现在哪儿？','carve','workshop/classic',['carve','press']],
 ['sky-river-match','天河配','85-00484','MLM2MZM7MA','47.5 × 27 cm','戏曲故事','themes','观察不同色块的边界，找一处贴近墨线的边缘。对照台的颜色偏移是另外制作的教学演示。','color','color-lab',['press','finish']],
 ['museum-women-labour','女十忙（馆藏印本）','85-00496','MNMRMZM7MA','40 × 27 cm','风俗','busy','与站内《女十忙图》并读。比较分格、人物动作和器物位置；这是同题材比对，不假定两张出自同一版。','culture','reading',['draft']]
];
const localCopies=window.FieldMediaLocalImages||{};
openMuseum.forEach(([id,title,number,gid,meta,category,work,guide,lesson,practice,tags])=>{
 const image=localCopies[number];const url=museumBase+gid;
 works.push({id,title,kind:'work',meta:`${meta} · 馆藏编号 ${number}`,credit:'國立歷史博物館 · 馆藏图录',guide,work,practice,tags,url,artId:image?id:undefined,image,imageAlt:'《'+title+'》馆藏印张',onlineImage:imgBase+'pr'+number+'na0001s.jpg',imageCredit:'图像：國立歷史博物館，CC BY（姓名标示）。',category,lesson,number});
});
works.push(...[
 ['rain-chicken','鸡吃五毒','岁时年画 · 邰立平作','seasons','找出鸡和其他形象在画面中的位置，再读谷雨年画的节俗背景。','topic/customs','https://www.ihchina.cn/Article/Index/detail?id=24885','中国非物质文化遗产网'],
 ['homes-judge','镇宅神判','邰立平作 · 谷雨画组','tradition','来源谈到此题材的朱砂色印制。可在对照台只看朱红层，比较单一色相怎样组织画面。','color-lab','https://www.thepaper.cn/newsDetail_forward_17661739','邰高娣 · 谷雨习俗图文'],
 ['guardian-pair-xinhua','方相 / 方弼','凤翔门神 · 工作室展示','tradition','在报道中分开看两件门神和印刷现场照，再与站内另一对门画做题材对照。','topic/door','https://imgs.xinhuanet.com/local/20250126/8adc88e28e78412fa2709d59834c5f7a/c.html','新华网 · 林胜概 摄'],
 ['lute-child','胖娃弹三弦','45 × 35 cm · 展示图','children','从传统吉祥人物里的器物和动作入手，和站内的童子作品对照阅读。','topic/motifs','https://m.cnacs.net.cn/19/202502/6865.html','中国工艺美术学会 · 展示图文']
].map(([id,title,meta,work,guide,practice,url,credit])=>({id,title,kind:'work',meta,work,guide,practice,url,credit,tags:['draft','finish']})));
const people=[
 {id:'tai-liping-archive',kind:'person',title:'邰立平 · 传承人影像档案',meta:'国家级代表性传承人',credit:'国家图书馆 · 中国非遗传承人数字馆',guide:'原档案有三张标注为邰立平的照片和一部综述片。可与 App 中有出处的署名作品对读。',url:nlc,sourceHint:'在原页查看「图库」与「视频」。',work:'auspice',practice:'lesson/makers',image:'images/portrait.jpg',imageCredit:'此封面为 App 原有岭南美术馆资料配图；原档案另有照片。',tags:['draft','carve','press']},
 {id:'tai-weiwei',kind:'person',title:'邰伟伟 · 填色与刻版照片',meta:'凤翔木版年画 · 现场报道',credit:'中央广电总台国际在线陕西频道 · 李心怡 摄',guide:'原报道逐图标注了邰伟伟为年画填色、展示作品，以及何尊形象的刻版。把刻版细节和后续填色分开观察。',url:'https://sn.cri.cn/n/20240829/3aeb30e3-4c62-961d-dc1b-c3cb6cab68f9.html',sourceHint:'进入原报道查看有署名的照片。',practice:'topic/printing',tags:['carve','handcolor']},
 {id:'tai-wei-class',kind:'person',title:'邰伟 · 年画课堂实拍',meta:'技艺讲授和学生体验',credit:'陕西艺术职业学院',guide:'来源图文记录了邰伟在美术系讲解年画样式和课堂体验。先对照讲解的样式，再带着问题回藏品看细节。',url:'https://www.sxavc.edu.cn/info/1079/2512.htm',practice:'reading',tags:[]},
 {id:'tai-blackline-class',kind:'person',title:'邰立平 · 墨线印刷现场',meta:'课堂交流与实作照片',credit:'西安美术学院 · 公共艺术系',guide:'原页记录学生体验墨线印刷。观察单张墨线所能传达的轮廓，再与加上色层的印样比较。',url:'https://publicart.xafa.edu.cn/info/1037/2593.htm',practice:'color-lab',tags:['press']},
 {id:'tai-xinhua-press',kind:'person',title:'邰立平 · 作坊印刷现场',meta:'铺纸、刷压与门神现场展示',credit:'新华网 · 林胜概 摄',guide:'原页标注有邰立平印刷现场照。可对照图文辨认涂颜料、铺宣纸和刷压的动作。',url:'https://imgs.xinhuanet.com/local/20250126/8adc88e28e78412fa2709d59834c5f7a/c.html',work:'tradition',practice:'workshop/print/fish',tags:['press','finish']},
 {id:'tai-folk-studio',kind:'person',title:'邰立平 · 工作室走访',meta:'刻版、印刷与上色现场',credit:'西北大学 · 新闻稿与现场资料',guide:'从走访资料里辨认工作室里出现的不同工序，再回工坊核对电子演示和实物动作的不同。',url:'https://tuanwei.nwu.edu.cn/info/1018/1993.htm',practice:'lesson/carve',tags:['carve','press','handcolor']},
 {id:'tai-yu-register',kind:'person',title:'邰瑜 · 国家非遗传承人档案',meta:'档案编号 01-0060',credit:'中国非物质文化遗产网',guide:'这里保留档案原署名，可与同项目的其他人物资料分开核对。',url:'https://www.ihchina.cn/ccr_detail/2608.html',practice:'topic/masters',tags:[]}
];
const videos=[
 {id:'xinhua-pearwood',kind:'video',title:'一方梨木刻春秋：凤翔木版年画的守望与新生',meta:'2026 年 10 月 30 日 · 非遗报道实拍',credit:'新华社音视频部',guide:'从非遗保护和复刻进入凤翔年画。观看时留意报道怎样介绍梨木、版样及传承者的工作。',url:'https://www.news.cn/20261030/807052e6d8b14d648133d30759732e1e/c.html',practice:'topic/drawing',tags:['draft','carve']},
 {id:'fengxiang-1997',kind:'video',title:'《年画の制作　鳳翔　1997》',meta:'1997 年 1 月 · 凤翔邰氏作坊记录',credit:'日本海之杜美术馆 · 官方发布',guide:'馆方说明记录了刻版、刷墨、铺纸、擦印、校正版面和晾纸。看印匠何时检查纸上的印迹、何时调整版的位置。',url:'https://www.youtube.com/watch?v=IOsGifi4ugw',sourceHint:'日本馆方播放器，部分地区可能无法播放。',embed:'IOsGifi4ugw',practice:'workshop/print/fish',work:'auspice',tags:['carve','register','press','finish']},
 {id:'cctv-live',kind:'video',title:'《一槌定音》凤翔年画现场演示',meta:'2016 年 1 月 31 日 · 电视节目',credit:'央视网 · CCTV-2',guide:'节目介绍确认邰立平在现场演示制作过程。注意区分现场动作与 App 中为理解版序而做的简化。',url:'https://tv.cctv.com/2016/01/31/VIDEJbhjmu6dvIQySfp2BPgG160131.shtml',practice:'workshop/print/fish',tags:['press','finish']},
 {id:'cctv-old-block',kind:'video',title:'《我有传家宝》木版年画',meta:'2017 年 1 月 14 日 · 电视节目',credit:'央视网 · CCTV-1',guide:'邰立平在节目中介绍家传年画与旧木版。先认识原版与作品的关系，再回工坊体验刻版。',url:'https://tv.cctv.com/2017/01/14/VIDEo3hmHBBfYN9g8esMVEEL170114.shtml',practice:'workshop/classic',work:'tradition',tags:['draft','carve']},
 {id:'nlc-film',kind:'video',title:'《邰立平综述片》',meta:'国家级非遗代表性传承人记录',credit:'国家图书馆 · 中国非遗传承人数字馆',guide:'这是传承背景资料。可先认识人物及其工作，再去看现场印制资料。',url:nlc,sourceHint:'在原档案页的「视频」栏目选择综述片。',image:'images/portrait.jpg',imageCredit:'此封面为 App 原有资料照片，非视频截图。',practice:'lesson/makers',tags:['draft']},
 {id:'loewe-fengxiang',kind:'video',title:'《家·承》：凤翔木版年画',meta:'品牌文化记录片 · 执笔、刻刀与传承',credit:'LOEWE · 官方发布',guide:'片方介绍中列出邰立平与王怡璇。观察画稿和刻刀出现的场景，再阅读工坊的起稿与刻版说明。',url:'https://www.youtube.com/watch?v=47geAks4vl0',sourceHint:'外部品牌播放器，部分地区可能无法播放。',embed:'47geAks4vl0',practice:'lesson/draft',tags:['draft','carve']},
 {id:'local-intro',kind:'video',title:'从版面到印张',meta:'本地 · 工艺图文演示',credit:'凤印 · 原有项目素材',guide:'离线能打开的原版讲解短片，用资料图和字幕说明工序。',image:'images/rubbing.jpg',imageCredit:'原有拓印展示资料图，非现场视频截图。',file:'media/craft-story.mp4',practice:'lesson/video',tags:['draft','carve','register','press','finish']}
];
window.FieldMediaData={items:[...works,...people,...videos],collectionRows:works.filter(x=>x.artId).map(x=>({id:x.artId,title:x.title,category:x.category,author:'馆藏编号 '+x.number,artist:'國立歷史博物館藏',source:{name:'國立歷史博物館 · CC BY',url:x.url},description:x.meta,observe:x.guide,lesson:x.lesson,image:x.image}))};
})();
