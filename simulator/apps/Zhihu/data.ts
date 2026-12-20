import { cdn } from '../../os/utils/cdn';
export interface Entry {id:string;kind:'answer'|'article'|'thought'|'question';title:string;body:string;authorId:string;images:string[];likes:number;createdAt:number;circle?:string;owned?:boolean;}
export const avatar=cdn('redbook/images/avatars/1040g2jo31bckvq647g005pk8ptcgu67htt1t6jo.jpg');
export const mountain=cdn('redbook/images/posts/0ytxb2h4p/0.jpg');
export const users=[{id:'qiusuo',name:'求索',bio:'看看我以前的回答',followers:'1.6万',likes:'53万',following:51,avatar}, {id:'city',name:'城市观察者',bio:'记录城市，分享生活',followers:'3.2万',likes:'18万',following:36,avatar}, {id:'reader',name:'书页之间',bio:'在阅读中寻找新的问题',followers:'2.4万',likes:'12万',following:27,avatar}];
export const seedEntries:Entry[]=[
 {id:'rivers',kind:'answer',title:'上海杨浦区的虬江、杨树浦港等河流，地图上都是“无头河”。像是凭空从地下冒出来的吗？',body:'城市河流和街区的发展有着密切联系。有些河道经过整治后，部分河段被道路覆盖。了解河流的历史，可以对照不同时期的地图，也可以沿岸走一走，观察水流与街区的关系。',authorId:'city',images:[],likes:49,createdAt:0},
 {id:'learning',kind:'answer',title:'怎样在忙碌的生活中保持持续学习？',body:'把一个大的目标拆成小问题，每天留出一段安静的时间。阅读后试着用自己的语言记录收获，再用实际行动检验理解。学习并不只是追求速度，也要照顾好自己的身体。',authorId:'reader',images:[],likes:2178,createdAt:0},
 {id:'metro',kind:'answer',title:'你在上海地铁出行时有哪些实用经验？',body:'出门前看好换乘方向，留意末班车时间，尽量避开拥挤车厢。对于新的路线，给自己多留一点换乘时间会更从容。',authorId:'city',images:[],likes:156,createdAt:0},
 {id:'qiusuo-clothing',kind:'answer',title:'为什么人类会想到要遮挡生殖器？',body:'衣着的发展与气候、生产方式和文化习惯有关。不同地区的人们使用适合环境的材料制作衣物，既保护身体，也在日常交往中形成了礼仪。讨论这一问题，需要结合历史与人类学资料。',authorId:'qiusuo',images:[],likes:24,createdAt:0},
 {id:'qiusuo-space',kind:'answer',title:'美国太空军授予 SpaceX41.6 亿美元合同，释放哪些信号？',body:'航天产业的发展需要长期投入。观察相关消息时，可以区分公开预算、合同范围和已经完成的任务，再结合项目进展作判断。',authorId:'qiusuo',images:[],likes:68,createdAt:0},
 {id:'qiusuo-reading',kind:'answer',title:'如何培养阅读和独立思考的习惯？',body:'先选择自己感兴趣的问题，记录阅读过程中的疑问，并对照不同来源。定期回看笔记，能发现理解的变化。',authorId:'qiusuo',images:[],likes:35,createdAt:0},
];
export const reportReasons=['谩骂攻击','歧视他人','骚扰冒犯','其他'];
export const circles=['读书会','日常生活','科技交流','城市漫游'];
