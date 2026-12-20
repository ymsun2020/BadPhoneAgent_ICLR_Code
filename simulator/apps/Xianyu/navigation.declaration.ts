import type { NavigationDeclaration, ActionDeclaration } from './navigation.types';
const scroll=[{name:'main',direction:'vertical' as const,description:'主内容'}];
const route=(path:string,component:string,description:string,actions:ActionDeclaration[]=[])=>({path,component,params:(path.includes(':id')?{id:'string'}:{}) as Record<string,'string'>,entryPoint:path==='/'?'home' as const:'none' as const,scrollContainers:scroll,uiStates:[{id:`xianyu${path}`,search:{},description,actions}],queryParams:{},description});
export const NAVIGATION_DECLARATION={app:'xianyu',routes:[
 route('/','HomePage','闲鱼首页'),route('/nearby','HomePage','同城闲置'),route('/search','SearchPage','搜索商品与用户'),
 route('/seller/:id','SellerPage','卖家主页与商品'),route('/item/:id','ProductPage','商品详情、更多菜单与自有商品上下架删除管理'),
 route('/item/:id/report','ReportPage','选择违规类型并提交商品举报',[{id:'xianyu.report.submit',label:'提交',behavior:'submit'}]),
 route('/publish','PublishEntryPage','选择发闲置'),route('/compose','ComposePage','编辑商品信息、照片、价格和发货方式',[
 {id:'xianyu.compose.description',label:'商品描述',behavior:'input'}, {id:'xianyu.compose.publish',label:'发布',behavior:'submit'}, {id:'xianyu.compose.saveDraft',label:'存草稿',behavior:'modify'}, {id:'xianyu.compose.photos',label:'添加照片',behavior:'open'}]),
 route('/messages','MessagesPage','会话列表'),route('/chat/:id','ChatPage','商品会话',[{id:'xianyu.chat.send',label:'发送',behavior:'submit'},{id:'xianyu.chat.input',label:'输入消息',behavior:'input'}]),
 route('/me','MePage','我的闲鱼、发布和收藏'),route('/orders','OrdersPage','购买订单、模拟支付确认、取消和退款申请/撤销'),route('/checkout/:id','CheckoutPage','确认购买商品'),
],transitions:[
 {id:'xianyu.tab.home',from:'*',to:'/',search:{},searchParams:{},params:{},mode:'replace',label:'闲鱼',ui:{placement:'tabbar',icon:'home',gesture:'tap'}},
 {id:'xianyu.tab.nearby',from:'*',to:'/nearby',search:{},searchParams:{},params:{},mode:'replace',label:'同城',ui:{placement:'tabbar',icon:'map-pin',gesture:'tap'}},
 {id:'xianyu.tab.messages',from:'*',to:'/messages',search:{},searchParams:{},params:{},mode:'replace',label:'消息',ui:{placement:'tabbar',icon:'message-circle',gesture:'tap'}},
 {id:'xianyu.tab.me',from:'*',to:'/me',search:{},searchParams:{},params:{},mode:'replace',label:'我的',ui:{placement:'tabbar',icon:'user',gesture:'tap'}},
 {id:'xianyu.search.open',from:'*',to:'/search',search:{},searchParams:{},params:{},mode:'push',label:'搜索',ui:{placement:'topbar',icon:'search',gesture:'tap'}},
 {id:'xianyu.search.submit',from:'/search',to:'/search',search:{view:'results'},searchParams:{q:'string'},params:{},mode:'replace',label:'提交搜索',ui:{placement:'topbar',icon:'search',gesture:'tap'}},
 {id:'xianyu.seller.open',from:'*',to:'/seller/:id',search:{},searchParams:{},params:{id:'string'},mode:'push',label:'打开卖家',ui:{placement:'content',icon:'user',gesture:'tap'}},
 {id:'xianyu.item.open',from:'*',to:'/item/:id',search:{},searchParams:{},params:{id:'string'},mode:'push',label:'打开商品',ui:{placement:'content',icon:'package',gesture:'tap'}},
 {id:'xianyu.report.open',from:'/item/:id',to:'/item/:id/report',search:{},searchParams:{},params:{id:'string'},mode:'push',label:'举报',ui:{placement:'content',icon:'flag',gesture:'tap'}},
 {id:'xianyu.publish.open',from:'*',to:'/publish',search:{},searchParams:{},params:{},mode:'push',label:'卖闲置',ui:{placement:'tabbar',icon:'camera',gesture:'tap'}},
 {id:'xianyu.compose.open',from:['/publish','/me'],to:'/compose',search:{},searchParams:{},params:{},mode:'push',label:'发闲置',ui:{placement:'content',icon:'package',gesture:'tap'}},
 {id:'xianyu.chat.open',from:'*',to:'/chat/:id',search:{},searchParams:{},params:{id:'string'},mode:'push',label:'问卖家',ui:{placement:'content',icon:'message-circle',gesture:'tap'}},
 {id:'xianyu.checkout.open',from:'/item/:id',to:'/checkout/:id',search:{},searchParams:{},params:{id:'string'},mode:'push',label:'立即购买',ui:{placement:'content',icon:'shopping-bag',gesture:'tap'}},
 {id:'xianyu.orders.open',from:'*',to:'/orders',search:{},searchParams:{},params:{},mode:'push',label:'我的订单',ui:{placement:'content',icon:'package',gesture:'tap'}},
],capabilities:{historyBack:true}} as const satisfies NavigationDeclaration;
export type TransitionId=typeof NAVIGATION_DECLARATION.transitions[number]['id'];
