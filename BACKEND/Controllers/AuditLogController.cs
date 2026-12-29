
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace AuditTracker.Controllers;

[ApiController]
[Route("api/auditlogs")]
[Authorize(Roles = "Admin")]
public class AuditLogsController : ControllerBase
{
    private readonly IAuditLogService _auditLogService;

    public AuditLogsController(IAuditLogService auditLogService)
    {
        _auditLogService = auditLogService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAuditLogs()
    {
        var organizationId = int.Parse(
            User.FindFirstValue("OrganizationId")!);

        var logs = await _auditLogService.GetAuditLogsAsync(organizationId);

        return Ok(logs);
    }
}
