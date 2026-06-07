export const ROUTES = {
  home: '/',
  jotai: '/jotai',
  zustand: '/zustand',
  mobx: '/mobx',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
