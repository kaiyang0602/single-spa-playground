export type MenuConfigSource = "local" | "remote";

export type MenuConfigRecord = {
  id: string;
  name: string;
  displayName: string;
  description: string;
  route: string;
  activeWhen: string;
  moduleUrl: string;
  domElementId: string;
  navGroup: string;
  source: MenuConfigSource;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
};
