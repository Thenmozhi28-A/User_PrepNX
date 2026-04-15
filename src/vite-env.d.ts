/// <reference types="vite/client" />

declare module "figma:asset/*" {
  const value: string;
  export default value;
}

declare module "*.css";
declare module "*.png";
declare module "*.svg";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.gif";
declare module "*.webp";
