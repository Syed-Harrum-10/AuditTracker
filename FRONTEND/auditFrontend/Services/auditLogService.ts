import api from "../src/api";

export interface AuditLog {
  id: number;
  action: string;
  entityName: string;
  entityId: number;
  userId: number;
  createdAt: string;
}

export const getAuditLogs = (): Promise<AuditLog[]> => {
  return api("/api/auditlogs");
};