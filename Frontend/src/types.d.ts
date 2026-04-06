declare namespace NodeJS {
  interface ProcessEnv {
    readonly REACT_APP_API_URL: string | undefined;
    readonly REACT_APP_ENV: string | undefined;
  }
}
