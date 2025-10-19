import type { UrlStatus, DbMetric, JobRun, ErrorLog, SupportDocument } from '@/lib/types';

export const urlStatuses: UrlStatus[] = [
  { id: 1, url: 'https://app.apex-insights.com/login', status: 'Online', responseTime: 120, lastChecked: '1m ago' },
  { id: 2, url: 'https://api.apex-insights.com/v1/health', status: 'Online', responseTime: 45, lastChecked: '1m ago' },
  { id: 3, url: 'https://billing.apex-insights.com/portal', status: 'Offline', responseTime: 0, lastChecked: '2m ago' },
  { id: 4, url: 'https://docs.apex-insights.com', status: 'Online', responseTime: 88, lastChecked: '1m ago' },
  { id: 5, url: 'https://status.apex-insights.com', status: 'Pending', responseTime: 0, lastChecked: '5m ago' },
];

export const dbMetrics: DbMetric[] = [
  { id: 'uptime', name: 'Database Uptime', value: '99.98%', change: '+0.02%', changeType: 'increase' },
  { id: 'connections', name: 'Active Connections', value: '142', change: '-5', changeType: 'decrease' },
  { id: 'cpu', name: 'CPU Utilization', value: '34%', change: '+3%', changeType: 'increase' },
  { id: 'memory', name: 'Memory Usage', value: '68%', change: '+1%', changeType: 'increase' },
];

export const jobRuns: JobRun[] = [
    { id: 'job-001', jobName: 'PROC_DAILY_SALES_AGG', startTime: '2023-10-27 02:00:00', endTime: '2023-10-27 02:15:23', duration: '15m 23s', status: 'Success', logDetails: 'Completed successfully.' },
    { id: 'job-002', jobName: 'PROC_USER_DATA_SYNC', startTime: '2023-10-27 03:00:00', endTime: '2023-10-27 03:05:11', duration: '5m 11s', status: 'Success', logDetails: 'All user records synced.' },
    { id: 'job-003', jobName: 'PROC_INVOICE_GENERATION', startTime: '2023-10-27 04:00:00', endTime: '2023-10-27 04:01:05', duration: '1m 5s', status: 'Failure', logDetails: 'ORA-01400: cannot insert NULL into ("APEX_INVOICES"."CUSTOMER_ID")' },
    { id: 'job-004', jobName: 'PROC_CACHE_REFRESH', startTime: '2023-10-27 05:00:00', endTime: '2023-10-27 05:30:00', duration: '30m 0s', status: 'Success', logDetails: 'Cache refreshed for all regions.' },
    { id: 'job-005', jobName: 'PROC_BACKUP_DB', startTime: '2023-10-27 06:00:00', endTime: '2023-10-27 07:10:45', duration: '1h 10m 45s', status: 'Success', logDetails: 'Database backup completed and verified.' },
    { id: 'job-006', jobName: 'PROC_LOG_ARCHIVAL', startTime: '2023-10-27 08:00:00', endTime: '2023-10-27 08:02:18', duration: '2m 18s', status: 'Failure', logDetails: 'ORA-19815: WARNING: db_recovery_file_dest_size of 10737418240 bytes is 100.00% used, and has 0 remaining bytes available.' },
];

export const errorLogs: ErrorLog[] = [
    { id: 1, timestamp: '2023-10-27 08:02:18', level: 'ERROR', message: 'ORA-19815: db_recovery_file_dest is full.', code: 'ORA-19815' },
    { id: 2, timestamp: '2023-10-27 07:55:03', level: 'WARN', message: 'High CPU usage detected on host db-prod-01.', code: 'SYS-WARN-002' },
    { id: 3, timestamp: '2023-10-27 06:30:00', level: 'INFO', message: 'DB backup started.', code: 'SYS-INFO-001' },
    { id: 4, timestamp: '2023-10-27 04:01:05', level: 'ERROR', message: 'ORA-01400: cannot insert NULL into ("APEX_INVOICES"."CUSTOMER_ID")', code: 'ORA-01400' },
];

export const supportDocuments: SupportDocument[] = [
    { id: 'sop-001', title: 'Standard Operating Procedure for Database Backup', content: '1. Connect to the primary database server via SSH. 2. Run the /opt/scripts/backup.sh script. 3. Verify the backup file in /mnt/backups. 4. Check the log file for any errors.' },
    { id: 'guide-001', title: 'Troubleshooting ORA-19815 Error', content: 'The ORA-19815 error indicates that the Fast Recovery Area (FRA) is full. To resolve this, you can: 1. Increase the DB_RECOVERY_FILE_DEST_SIZE parameter. 2. Back up archived logs to tape to free up space. 3. Delete obsolete backups using RMAN.' },
    { id: 'manual-001', title: 'Invoice Generation Process Manual', content: 'The invoice generation job runs daily at 4 AM. It reads data from the SALES table and creates invoices in the INVOICES table. The CUSTOMER_ID field is mandatory and must be populated for every sales record.' },
];
