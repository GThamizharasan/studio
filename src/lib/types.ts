export type UrlStatus = {
  id: number;
  url: string;
  status: 'Online' | 'Offline' | 'Pending';
  responseTime: number;
  lastChecked: string;
};

export type DbMetric = {
  id: string;
  name: string;
  value: string;
  change?: string;
  changeType?: 'increase' | 'decrease';
};

export type JobRun = {
  id: string;
  jobName: string;
  startTime: string;
  endTime: string;
  duration: string;
  status: 'Success' | 'Failure';
  logDetails: string;
};

export type ErrorLog = {
  id: number;
  timestamp: string;
  level: 'ERROR' | 'WARN' | 'INFO';
  message: string;
  code: string;
};

export type SupportDocument = {
  id: string;
  title: string;
  content: string;
};
