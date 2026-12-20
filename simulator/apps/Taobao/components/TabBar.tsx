import React from 'react';
import { useLocation } from 'react-router-dom';
import { IcTabHome, IcTabExplore, IcTabMessage, IcTabCart, IcTabMe } from '../res/icons';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useTaobaoStore } from '../state';

const TAB_PATHS = ['/', '/explore', '/messages', '/cart', '/me'];

const TabBar: React.FC = () => {
  const location = useLocation();
  const { bindTap } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const cartCount = useTaobaoStore(st => st.cart.items.length);
  const unreadCount = useTaobaoStore(st => st.conversations.reduce((sum, conversation) => sum + conversation.unread, 0));
  const currentPath = location.pathname;

  if (!TAB_PATHS.includes(currentPath)) return null;

  const tabs = [
    { id: 'tab.home' as const, path: '/', icon: IcTabHome, label: s.tab_home },
    { id: 'tab.explore' as const, path: '/explore', icon: IcTabExplore, label: s.tab_explore },
    { id: 'tab.messages' as const, path: '/messages', icon: IcTabMessage, label: s.tab_messages, badge: unreadCount },
    { id: 'tab.cart' as const, path: '/cart', icon: IcTabCart, label: s.tab_cart, badge: cartCount },
    { id: 'tab.me' as const, path: '/me', icon: IcTabMe, label: s.tab_me },
  ];

  return (
    <nav
      data-hide-on-keyboard
      className="h-[78px] bg-white/95 border-t border-black/[0.04] flex justify-around items-center w-full flex-shrink-0 pb-[21px] backdrop-blur-xl shadow-[0_-7px_20px_rgba(67,41,27,0.035)]"
    >
      {tabs.map(tab => {
        const active = currentPath === tab.path;
        const Icon = tab.icon;
        const inner = (
          <>
            <div className={`relative h-7 min-w-8 px-1.5 rounded-[10px] flex items-center justify-center transition-colors duration-200 ${active ? 'bg-[#fff0e9]' : ''}`}>
              <Icon size={22} className={active ? 'text-app-primary' : 'text-gray-500'} strokeWidth={active ? 2.5 : 1.9} />
              {!!tab.badge && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-app-primary text-white text-[10px] leading-4 text-center rounded-full">
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              )}
            </div>
            <span className={`text-[10px] mt-0.5 ${active ? 'text-app-primary font-semibold' : 'text-gray-500'}`}>
              {tab.label}
            </span>
          </>
        );
        if (active) {
          return (
              <div key={tab.id} className="flex flex-col items-center justify-center w-full">
              {inner}
            </div>
          );
        }
        return (
          <div
            key={tab.id}
            {...(tab.id === 'tab.home' ? bindTap('tab.home') : {})}
            {...(tab.id === 'tab.explore' ? bindTap('tab.explore') : {})}
            {...(tab.id === 'tab.messages' ? bindTap('tab.messages') : {})}
            {...(tab.id === 'tab.cart' ? bindTap('tab.cart') : {})}
            {...(tab.id === 'tab.me' ? bindTap('tab.me') : {})}
            className="flex flex-col items-center justify-center w-full cursor-pointer active:scale-95 transition-transform duration-200"
          >
            {inner}
          </div>
        );
      })}
    </nav>
  );
};

export default TabBar;
