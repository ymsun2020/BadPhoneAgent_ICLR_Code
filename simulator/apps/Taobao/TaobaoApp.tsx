import React from 'react';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { dimensToCssVars, themeToCssVars } from '../../os/utils/themeToCssVars';
import { applySkinToThemeColors } from '../../os/SkinService';
import { useDarkMode } from '../../os/hooks/useDarkMode';
import { manifest } from './manifest';
import { colors, colorsDark } from './res/colors';
import { colorStates, colorStatesDark } from './res/colors.states';
import { dimens } from './res/dimens';
import { anim } from './res/anim';
import { TaobaoNavigationHandler } from './components/TaobaoNavigationHandler';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import MessagesPage from './pages/MessagesPage';
import CartPage from './pages/CartPage';
import MePage from './pages/MePage';
import SearchPage from './pages/SearchPage';
import ItemDetailPage from './pages/ItemDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderListPage from './pages/OrderListPage';
import ProfilePage, { ProfileEditPage, NicknameEditPage } from './pages/ProfilePage';
import ChatPage from './pages/ChatPage';
import QuestionsPage, { AskQuestionPage } from './pages/QuestionsPage';
import PaymentPage from './pages/PaymentPage';

export const TaobaoApp: React.FC = () => {
  const { isDark } = useDarkMode();
  const themeColors = isDark
    ? { ...manifest.theme.colors, ...(manifest.theme.colorsDark ?? {}) }
    : manifest.theme.colors;
  const appColors = isDark ? { ...colors, ...colorsDark } : colors;
  const appColorStates = isDark ? { ...colorStates, ...colorStatesDark } : colorStates;
  const cssVars = {
    ...themeToCssVars(applySkinToThemeColors(themeColors)),
    ...dimensToCssVars(appColors, { prefix: '--app-c-' }),
    ...dimensToCssVars(appColorStates, { prefix: '--app-cs-' }),
    ...dimensToCssVars(dimens),
    ...dimensToCssVars(anim, { prefix: '--app-' }),
  };
  return (
    <div className="h-full w-full" style={cssVars as React.CSSProperties}>
      <MemoryRouter initialEntries={['/']}>
        <TaobaoNavigationHandler />
        <div className="h-full w-full" data-taobao-root>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/me" element={<MePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/edit" element={<ProfileEditPage />} />
            <Route path="/profile/nickname" element={<NicknameEditPage />} />
            <Route path="/chat/:id" element={<ChatPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/item/:id" element={<ItemDetailPage />} />
            <Route path="/item/:id/questions" element={<QuestionsPage />} />
            <Route path="/item/:id/questions/ask" element={<AskQuestionPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrderListPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </MemoryRouter>
    </div>
  );
};

export default TaobaoApp;
