using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface IAuditLogService
{
    Task<List<AuditLogResponseDto>> GetAuditLogsAsync(int organizationId);
}