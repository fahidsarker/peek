export type AppItem = {
  id: string;
  title: string;
  iconUrl: string;
  publicUrl: string;
  pingUrl: string | null;
  hideFromDashboard: boolean;
  lastPingStatus: string;
};

export type ContainerItem = {
  id: string;
  name: string;
  image: string;
  state: string;
  runningFor: string | null;
};

export type ContainerStats = {
  cpuPercent: number;
  memoryUsage: number;
  memoryLimit: number;
};

export type ContainerDetails = {
  id: string;
  shortId: string;
  name: string;
  image: string;
  state: string;
  status: string;
  startedAt: string | null;
  runningFor: string | null;
  stats: ContainerStats | null;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  showDocker: boolean;
};

export type SessionResponse = {
  user: AuthUser | null;
  settings?: {
    appsCompactView: boolean;
    allowSignups: boolean;
    showSystemInfo: boolean;
  };
};

export type SystemStats = {
  cpuPercent: number;
  memoryPercent: number;
  memoryUsed: number;
  memoryTotal: number;
  uptimeSeconds: number;
  storagePercent: number;
  storageUsed: number;
  storageTotal: number;
  networkRxRate: number;
  networkTxRate: number;
  networkPercent: number;
};
