// Allow importing CSS/SASS files in TypeScript (side-effect imports and CSS modules)
declare module '*.css';
declare module '*.scss';
declare module '*.sass';

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}
