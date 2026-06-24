interface Window {
  __MICRO_APP_ENVIRONMENT__?: boolean;
  __MICRO_APP_NAME__?: string;
  __MICRO_APP_PUBLIC_PATH__?: string;
  __MICRO_APP_BASE_ROUTE__?: string;
  microApp?: any;
  mount?: () => void;
  unmount?: () => void;
}

declare var __webpack_public_path__: string;

declare module "*.css";
