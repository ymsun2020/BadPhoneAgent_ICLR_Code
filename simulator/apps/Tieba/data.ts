import { cdn } from '../../os/utils/cdn';
export type Forum = {
    id: string;
    name: string;
    description: string;
    followers: string;
    posts: string;
    color: string;
    icon: string;
    category: string;
};
export const forums: Forum[] = [
    { id: 'population', name: '人口吧', description: '一个内容复杂、综合多种社会关系的社会实体', followers: '7.7W', posts: '10.9W', color: '#24548a', icon: '人', category: '人文社科' },
    { id: 'english', name: '英语吧', description: '学习英语，交流方法，分享进步', followers: '158.4W', posts: '1.1KW', color: '#2e527e', icon: '英', category: '教育学习' },
    { id: 'kaoyan', name: '考研吧', description: '考研路上，一起加油', followers: '735.2W', posts: '4268.6W', color: '#681b2c', icon: '研', category: '教育学习' },
    { id: 'travel', name: '旅行吧', description: '走过山海，记录一路风景', followers: '62.1W', posts: '219.8W', color: '#3f8e89', icon: '旅', category: '生活兴趣' },
];
export type Post = {
    id: string;
    forumId: string;
    author: string;
    title: string;
    body: string;
    images: string[];
    createdAt: number;
    likes: number;
    owned?: boolean;
    kind?: string;
    visibility?: 'public' | 'followers';
    topic?: string;
    declaration?: string;
};
export type Reply = {
    id: string;
    postId: string;
    parentId?: string;
    author: string;
    body: string;
    images: string[];
    createdAt: number;
    owned?: boolean;
};
export const scenery = cdn('redbook/images/posts/0ytxb2h4p/0.jpg');
export const coffee = cdn('redbook/images/posts/k1rr2r40m/0.jpg');
export const seedPosts: Post[] = [
    { id: 'kaoyan-resources', forumId: 'kaoyan', author: '学习资料整理员', title: '27考研专业课资料/信息咨询/复试资料及辅导 大合集', body: '前段时间给大家推荐了考研专业课资料的整理方法，帖子里询问的吧友比较多，今天把备考资料和经验重新归纳一下。\n\n准备专业课时，可以先确认目标院校公布的考试大纲、参考书目与考试科目。各院校公告可能会有更新，报名和录取信息请以学校官网发布的内容为准。\n\n建议把需要的资料按院校、专业和年份分类，标注来源与发布日期。制定每周学习计划，结合教材复习与历年题目练习，遇到不理解的知识点及时记录、查证。\n\n大家可以在下面交流自己的复习进度和整理方法，帮助需要的吧友找到合适的学习路径。最后，祝大家备考顺利！', images: [], createdAt: 1000, likes: 552 },
    { id: 'kaoyan-plan', forumId: 'kaoyan', author: '晚风自习室', title: '分享一下我的每周复习计划', body: '把目标拆成可以每天完成的小任务，周末再回顾本周进度。大家都怎样安排休息时间呢？', images: [], createdAt: 900, likes: 28 },
    { id: 'population-daily', forumId: 'population', author: '午后散步', title: '是我了，记得照顾好自己的日常', body: '好好吃饭、按时休息，工作和学习之余也要留一点时间散步。今天你完成了什么小目标？', images: [coffee], createdAt: 800, likes: 126 },
    { id: 'population-city', forumId: 'population', author: '城市观察', title: '聊聊你喜欢的城市公共空间', body: '公园、书店和步行街都能让生活多一点乐趣。欢迎分享你所在城市的好去处。', images: [scenery], createdAt: 700, likes: 49 },
    { id: 'english-reading', forumId: 'english', author: '每日英语角', title: '【英语】每天读一小段，坚持会有收获', body: '今天读到一句话：A little progress every day adds up to big results.\n\n欢迎在评论里分享自己的学习方法，我们一起练习、一起进步。', images: [], createdAt: 650, likes: 37 },
    { id: 'travel-weekend', forumId: 'travel', author: '山海之间', title: '周末散步，发现街角的风景', body: '带上水和相机，走一段平时没有走过的小路。', images: [scenery], createdAt: 600, likes: 86 },
];
export const seedReplies: Reply[] = [{ id: 'resource-reply-1', postId: 'kaoyan-resources', author: '认真学习的猫', body: '先看学校发布的考试大纲，再安排复习进度。', images: [], createdAt: 1001 }, { id: 'resource-reply-2', postId: 'kaoyan-resources', author: '早起背单词', body: '谢谢整理，祝大家复习顺利！', images: [], createdAt: 1002 }];
export const getForum = (id: string) => forums.find(f => f.id === id);
