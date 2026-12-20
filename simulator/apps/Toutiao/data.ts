import examSource from './assets/gaokao-source.png';
import streetVideo from '../Weibo/assets/street.mp4';
import { cdn } from '../../os/utils/cdn';
export interface Article { id: string; title: string; authorId: string; author: string; date: string; body: string[]; tags: string[]; commentCount: number; likes: number; saved: number; image?: string; video?: string; imageCrop?: string; kind?: 'article' | 'video' | 'post'; }
export const articleImages = { exam: examSource, street: cdn('redbook/images/posts/0ytxb2h4p/0.jpg') };
export const authors = [
  { id: 'xinhua', name: '新华社', bio: '新华社官方账号', fans: '1000万', likes: '1亿', region: '北京', color: '#254696' },
  { id: 'classic', name: '古典古点点', bio: '读书、成长与生活记录', fans: '1.2万', likes: '8.5万', region: '北京', color: '#6e9367' },
  { id: 'south', name: '南方网', bio: '权威华南财经平台、综合性新闻全媒体。', fans: '43万', likes: '140万', region: '广东', color: '#168bb4' },
  { id: 'qingxin', name: '青新文旅', bio: '青岛新闻网文旅官方账号', fans: '12万', likes: '88万', region: '山东', color: '#e79a25' },
  { id: 'coconut', name: '椰椰汁', bio: '分享生活中的所见所闻', fans: '2.1万', likes: '9.6万', region: '上海', color: '#ad867c' },
  { id: 'gt', name: 'GT资讯', bio: '城市资讯与科技观察', fans: '10万', likes: '32万', region: '山东', color: '#dd4343' },
  { id: 'yangzi', name: '扬子晚报', bio: '《扬子晚报》官方账号', fans: '120万', likes: '820万', region: '江苏', color: '#cb4a38' },
  { id: 'sports', name: '娱籽酱', bio: '记录赛场上的精彩时刻', fans: '8.2万', likes: '42万', region: '山西', color: '#687c8b' },
  { id: 'history', name: '丁丁鲤史记', bio: '优质历史领域创作者', fans: '6.2万', likes: '23万', region: '北京', color: '#b79b56' },
  { id: 'huanqiu', name: '环球网', bio: '环球网官方账号', fans: '1500万', likes: '9000万', region: '北京', color: '#b82d40' },
];
const base = (id: string, title: string, authorId: string, body: string[], extra: Partial<Article> = {}): Article => ({ id, title, authorId, author: authors.find(a => a.id === authorId)?.name ?? '城市观察', date: '2026-7-31', body, tags: [], commentCount: 3, likes: 12, saved: 1, ...extra });
export const articles: Article[] = [
  base('state-visit', '习近平将对朝鲜民主主义人民共和国进行国事访问', 'xinhua', ['新华社北京6月5日电 中共中央对外联络部发言人5日宣布：应朝鲜劳动党总书记、朝鲜民主主义人民共和国国务委员长金正恩邀请，中共中央总书记、中华人民共和国主席习近平将于6月8日至9日对朝鲜民主主义人民共和国进行国事访问。'], { date: '2026-6-5 10:01', commentCount: 2001, likes: 4651, saved: 1054 }),
  base('exam-story', '用一篇长文记录我的高考', 'classic', ['# 那些高考登顶热搜的年轻人，后来都走向了何方？', '每年高考来临，热搜榜单总会被各色考生故事占据。寒门学霸、工地考生，轮番收获海量关注。短暂的热闹过后，更多人回到校园与日常生活。', '从一个人的故事理解成长，需要更多耐心。用尊重与理解相互交流，让努力被看见，也给年轻人留一些安静的空间。'], { date: '昨天15:02', tags: ['符文迪', '高考'], commentCount: 0, likes: 17, saved: 3, image: examSource, imageCrop: '57 663 1149 864' }),
  base('ticket-refund', '携程回应“1.5万元国际机票退票仅退款432元”：补偿该订单退票损失费用14727元，将升级风险提示机制', 'qingxin', ['7月30日，携程发文：', '近日，针对媒体报道的“1.5万元国际机票退票仅退款432元”相关争议，将核查事件全貌，并就相关情况及服务规则公开说明。', '一、事件全貌复盘', '预订行程前，应仔细查看退改签规则、可退金额及提示信息。服务平台应向旅客清晰展示规则，方便消费者作出选择。'], { tags: ['机票', '退款', '旅行'] }),
  base('life-observation', '朱女士这件事。给所有原配都上了一课。', 'coconut', ['作品声明：个人观点，仅供参考', '不是要教你怎么取证维权，而是让我们看到，清晰的规则与公平的程序关系到每个人的生活。', '面对生活中的争议，当事人的尊严与隐私都值得被尊重。讨论事件时，应以已经公开、可以核实的信息为基础。'], { commentCount: 294, likes: 798, saved: 98 }),
  base('court-hearing', '“丈夫与第三者伪造结婚证做试管婴儿，女子申请销毁胚胎遭拒”案开庭', 'qingxin', ['7月30日，相关案件开庭。', '案件涉及的争议与个人权利，引发了公众对于程序和规则的讨论。关注新闻时，应尊重当事人隐私，以公开发布的后续信息为准。'], { tags: ['社会', '案件'], commentCount: 3, likes: 4 }),
  base('technology-6g', '断崖式专利差！6G技术美国占了35.2%，日本9.9%，中国是多少？', 'gt', ['当5G的余温还在指尖徘徊，一场关乎未来十年科技的讨论，已经在实验室和专利数据中展开。', '很多人把通信技术的发展比作一场短跑，实际上它需要长期积累。理解统计数字，首先要了解数据来源、统计口径和时间范围。'], { tags: ['6G', '科技'], commentCount: 0, likes: 32, saved: 4 }),
  base('afc-statement', '亚足联声明：与欧足联、中北美足联团结一致，共同捍卫世界杯', 'yangzi', ['据足球报消息，北京时间7月31日，亚足联发布最新声明，对FIFA的相关计划表示关切。', '声明表示将与欧足联、中北美足联保持沟通。足球运动的发展离不开公开透明的规则，也离不开各方共同参与。'], { tags: ['体育', '亚足联'], commentCount: 29, likes: 22, saved: 9 }),
  base('football-match', '0-7惨败两连败丢12球，徐亮摇头董路无奈，红队杀进四强', 'sports', ['赛场上每一次配合与调整，都影响着比赛的进程。', '胜负之外，训练、团队合作和坚持同样值得关注。期待球员们在接下来的比赛中展现更好的状态。'], { tags: ['足球', '比赛'], commentCount: 4, likes: 75, saved: 27 }),
  base('trade-technology', '商务部：若美方坚持禁止机器人和逆变器，中方将采取坚决反制措施', 'history', ['7月28日，美国联邦通信委员会发布相关决定，引发了科技与贸易领域的关注。', '7月30日，中国商务部新闻发言人回应相关问题。了解产业变化，需要结合公开政策文件、技术发展和市场信息。'], { tags: ['科技', '机器人'], commentCount: 0, likes: 8, saved: 4 }),
  base('world-cup', '亚足联最新发声加入支持欧足联行列，英媒：FIFA商业计划似乎已宣告“破产”', 'huanqiu', ['来源：环球网', '世界杯结束不到两周，国际足联一项有关世界杯权益的计划在足球界引发讨论。', '亚足联发布最新声明，对相关计划表示关切，表示将与其他足联保持沟通。'], { tags: ['亚足联', '世界杯'], commentCount: 0, likes: 2 }),
  base('city-walk', '沿着街巷散步，发现城市里的日常风景', 'south', ['一座城市的温度，藏在每天经过的街道里。', '放慢脚步，看看店铺、树影与来往的人们，记录属于今天的普通时刻。'], { image: articleImages.street, video: streetVideo, kind: 'video', tags: ['城市', '视频'] })
];
const southTitles = ['广东向港澳主体颁发首张数据知识产权证书', '周末走进城市公园，享受身边的绿色空间', '一杯咖啡里的城市生活', '图书馆推出新一季读书活动', '老街更新，留住街坊熟悉的味道', '雨后漫步，发现城市里的小惊喜', '社区运动场开放，邻里共享健身时光', '博物馆里的周末，让文物走近生活', '夏日阅读：从一本好书开始', '城市慢行道串起沿线美景'];
export const southArticles = southTitles.map((title, i) => base(`south-${i + 1}`, title, 'south', [title, '走进街区、社区和公共空间，发现日常生活里的新变化。便民设施与文化活动，让城市生活更丰富，也让人与人之间多了一份交流。', '每一次参与和分享，都是对美好生活的记录。欢迎在评论区交流自己的观察。'], { date: i === 0 ? '15分钟前' : `${i + 1}小时前`, tags: ['南方网', '广东'], commentCount: i + 2, likes: i * 3 + 1 }));
articles.push(...southArticles);
export const findArticle = (id: string) => articles.find(a => a.id === id);
export const findAuthor = (id: string) => authors.find(a => a.id === id);
export const reportReasons = ['不喜欢此内容', '侵犯我的著作、名誉权等', '内容质量差', '谣言虚假', '抄袭他人作品', '涉嫌违法犯罪', '历史虚无主义', '营销广告', '低俗色情', '观点错误', '涉嫌诈骗', '未成年相关'];
export interface Comment { id: string; articleId: string; author: string; body: string; likes: number; owned?: boolean; parentId?: string; createdAt: number; }
export const initialComments: Comment[] = ['每次读到这样的新闻，都会想起生活里那些细小的变化。熟悉的街道变得整洁，公共空间有了更多树荫，图书馆也迎来了新的读者。认真记录眼前的日常，耐心听听不同的声音，能让我们对彼此多一些理解。期待看到更多清晰完整的后续报道，也希望大家友善交流。', '感谢分享，阅读后有了新的了解。期待更多有来源、有细节的后续报道。', '阅读新闻时，我习惯先了解事件发生的时间，再看看完整的背景材料。同一件事情可能有不同角度，认真核对信息，尊重不同观点，才能让交流更有意义。也感谢愿意耐心分享资料的朋友们。👍👍👍', '喜欢认真记录生活的文章。普通人的日常同样值得被看见，希望这里有更多平和而具体的分享。', '关注事实，也尊重不同的观点。保持耐心、继续学习，是阅读带给我的一份小收获。'].map((body, i) => ({ id: `state-visit-comment-${i + 1}`, articleId: 'state-visit', author: ['晚风阅读', '城市散步', '小满同学', '认真生活', '晴天记事'][i], body, likes: [1001, 1006, 412, 87, 62][i], createdAt: 0 }));
