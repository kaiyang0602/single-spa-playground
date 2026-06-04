declare module "systemjs" {
  const System: {
    import(moduleUrl: string): Promise<unknown>;
  };

  export = System;
}