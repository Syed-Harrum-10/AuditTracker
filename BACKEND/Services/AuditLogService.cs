using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace AuditTracker.Services;

public class AuditLogService : IAuditLogService
{
    private readonly AuditTrackerContext _context;

    public AuditLogService(AuditTrackerContext context)
    {
        _context = context;
    }

    public async Task<List<AuditLogResponseDto>> GetAuditLogsAsync(int organizationId)
    {
        var logs = await _context.AuditLogs
            .Where(a => a.User.OrganizationId == organizationId)
            .OrderByDescending(a => a.CreatedAt)
            .Select(a => new AuditLogResponseDto
            {
                Id = a.Id,
                UserId = a.UserId,
                Action = a.Action,
                EntityName = a.EntityName,
                EntityId = a.EntityId,
                CreatedAt = a.CreatedAt
            })
            .ToListAsync();

        return logs;
    }
}