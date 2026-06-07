import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/home';
import { JotaiTodoPage } from '@/pages/jotai-todo';
import { ZustandTodoPage } from '@/pages/zustand-todo';
import { MobXTodoPage } from '@/pages/mobx-todo';
import { ROUTES } from '@/shared/config';
import { AppLayout } from '@/shared/ui';

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.jotai} element={<JotaiTodoPage />} />
          <Route path={ROUTES.zustand} element={<ZustandTodoPage />} />
          <Route path={ROUTES.mobx} element={<MobXTodoPage />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
