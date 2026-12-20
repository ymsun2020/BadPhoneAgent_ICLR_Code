import React from 'react';
import { Clock3, Store, Star, Package, QrCode } from 'lucide-react';
import { IcNavForward, IcCoupon, IcAddress, IcService, IcSettings } from '../res/icons';
import { IconRenderer } from '../components/IconRenderer';
import { ME_ORDER_ENTRIES } from '../constants';
import TabBar from '../components/TabBar';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useTaobaoStore } from '../state';
import { useAppStrings } from '../../../os/useAppStrings';
import { TaobaoAvatar } from './ProfilePage';
import './Profile.css';

const zh = { address: '地址', service: '专属客服', settings: '设置', following: '关注店铺', member: '会员中心', benefits: '免费权益天天领', vip: '续享权益', saved: '累计省钱', points: '天猫积分', balance: '充值金', allBenefits: '全部权益', coupon: '消费券待使用', use: '去使用', packages: '快递', collected: '收藏的宝贝', recently: '最近逛过', footprints: '足迹', browse: '发现更多好物', coupons: '领券中心', more: '更多', recommend: '猜你喜欢', collections: '我的收藏', reviews: '我的评价' };
const en: Record<keyof typeof zh, string> = { address: 'Address', service: 'Support', settings: 'Settings', following: 'Shops', member: 'Membership', benefits: 'Daily benefits', vip: 'More benefits', saved: 'Saved', points: 'Tmall points', balance: 'Balance', allBenefits: 'All benefits', coupon: 'Coupons available', use: 'Use now', packages: 'Parcels', collected: 'Saved items', recently: 'Recently visited', footprints: 'History', browse: 'Discover more', coupons: 'Coupon center', more: 'More', recommend: 'For you', collections: 'My favorites', reviews: 'My reviews' };

const MePage: React.FC = () => {
  const { bindTap } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const p = useAppStrings(zh, en);
  const user = useTaobaoStore(st => st.user);
  const orders = useTaobaoStore(st => st.orders);
  const countByStatus = (status: string) => orders.filter(o => o.status === status).length;

  return <div className="tb-me-page" data-status-bar-foreground="dark">
    <main data-scroll-container="main" data-scroll-direction="vertical">
      <section className="tb-me-top">
        <button className="tb-me-identity" aria-label={`${user.name} ${p.member}`} {...bindTap('me.profile.open')}>
          <TaobaoAvatar />
          <span className="tb-me-identity-text"><strong>{user.name}<QrCode size={13} /></strong><span><b>88VIP</b><b>{user.memberLevel}</b></span></span>
        </button>
        <div className="tb-me-top-tools">
          <span><IcAddress size={21} />{p.address}</span>
          <span><IcService size={21} />{p.service}</span>
          <button aria-label={p.settings} {...bindTap('profile.edit.open')}><IcSettings size={21} />{p.settings}</button>
        </div>
      </section>

      <section className="tb-me-assets">
        <div className="tb-me-member-banner"><strong>{p.saved} 268{p.saved === '累计省钱' ? '元' : ''}<IcNavForward size={13} /></strong><div><b>{p.member}</b><span>{p.benefits}<IcNavForward size={12} /></span></div><div><b>88VIP</b><span>{p.vip}<IcNavForward size={12} /></span></div></div>
        <div className="tb-me-asset-values">{[
          { label: s.me_assets_redpacket, value: '3' }, { label: s.me_assets_coupon, value: '6' },
          { label: s.me_assets_coin, value: '520' }, { label: p.points, value: '268' }, { label: p.balance, value: '0.00' },
        ].map(asset => <div key={asset.label}><span>{asset.label}</span><b>{asset.value}</b></div>)}</div>
        <div className="tb-me-coupon-banner"><b>88VIP</b><span>6{p.coupon === '消费券待使用' ? '张' : ''} {p.coupon}</span><span className="tb-me-coupon-use">{p.use}</span></div>
      </section>

      <section className="tb-me-order-card">
        <button className="tb-me-section-heading" {...bindTap('me.orders.open')}><strong>{s.me_orders_title}</strong><span>{s.me_orders_all}<IcNavForward size={12} /></span></button>
        <div className="tb-me-order-entries">{ME_ORDER_ENTRIES.map(entry => {
          const badge = entry.tab !== 'all' ? countByStatus(entry.tab) : 0;
          return <button key={entry.tab} {...bindTap('me.orders.tab.open', { params: { tab: entry.tab } })}>
            <span><IconRenderer name={entry.icon} size={24} strokeWidth={1.8} />{badge > 0 && <b>{badge}</b>}</span><span>{s[entry.labelKey]}</span>
          </button>;
        })}</div>
      </section>

      <section className="tb-me-shortcuts">{[
        { Icon: Package, label: p.packages, detail: s.me_logistics_title, art: 'parcel', text: p.browse },
        { Icon: Star, label: s.me_assets_collection, detail: p.collected, art: 'star', text: p.browse },
        { Icon: Store, label: p.following, detail: p.recently, art: 'shop', text: p.browse },
        { Icon: Clock3, label: p.footprints, detail: p.recently, art: 'history', text: p.browse },
      ].map(item => <div key={item.art}><strong><item.Icon size={14} />{item.label}</strong><small>{item.detail}</small><span className={`tb-me-shortcut-art tb-me-shortcut-${item.art}`}><item.Icon size={31} strokeWidth={1.4} /></span><b>{item.text}</b></div>)}</section>

      <section className="tb-me-coupons"><div className="tb-me-section-heading"><strong><em>618</em> {p.coupons}</strong><span>{p.more}<IcNavForward size={12} /></span></div><div className="tb-me-coupon-tickets">{[20, 5, 50, 25].map((amount, index) => <div key={amount}><strong><small>¥</small>{amount}</strong><span>{index === 0 ? '88VIP' : s.me_assets_coupon}</span><b>{index === 0 ? p.use : s.home_member_cta}</b></div>)}</div></section>

      <section className="tb-me-tools"><h2>{s.me_tools_title}</h2><div>{[
        { Icon: IcAddress, label: s.me_menu_address, color: '#2ec766' },
        { Icon: IcCoupon, label: s.me_assets_coupon, color: '#ff4645' },
        { Icon: IcService, label: s.me_menu_service, color: '#ff702d' },
        { Icon: IcSettings, label: s.me_menu_settings, color: '#ff9d13', action: true },
      ].map(item => item.action ? <button key={item.label} {...bindTap('profile.edit.open')}><span style={{ background: item.color }}><item.Icon size={22} /></span>{item.label}</button> : <div key={item.label}><span style={{ background: item.color }}><item.Icon size={22} /></span>{item.label}</div>)}</div></section>
      <div className="tb-me-recommend-tabs"><strong>{p.recommend}</strong><span>{p.collections}</span><span>{p.reviews}</span></div>
    </main>
    <TabBar />
  </div>;
};

export default MePage;
