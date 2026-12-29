using System.Security.Claims;
using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Entities;
using AuditTracker.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace AuditTracker.Services;

public class TaskService : ITaskService
{
    private readonly AuditTrackerContext _context;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public TaskService(AuditTrackerContext context, IHttpContextAccessor httpContextAccessor)
    {
        _context = context;
        _httpContextAccessor = httpContextAccessor;

    }
    
public async Task<TaskResponseDto> CreateTaskAsync(CreateTaskDto dto)
{
    var dueDate = dto.DueDate ??
        throw new ArgumentException("DueDate is required.");

    var user = _httpContextAccessor.HttpContext!.User;

    var organizationId = int.Parse(
        user.FindFirst("OrganizationId")!.Value);

    var userId = int.Parse(
        user.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    var findUser = await _context.Users.AnyAsync(
        u => u.Id == dto.AssignedUserId &&
             u.OrganizationId == organizationId &&
             u.Role == "Member");

    if (!findUser)
        throw new KeyNotFoundException("Member not found in this organization");

    var createAudit = new AuditTask
    {
        AssignedUserId = dto.AssignedUserId,
        Title = dto.Title,
        Description = dto.Description,
        OrganizationId = organizationId,
        Status = "Open",
        DueDate = dueDate
    };

    await using var transaction = await _context.Database.BeginTransactionAsync();
    await _context.AuditTasks.AddAsync(createAudit);
    await _context.SaveChangesAsync();

    var log = new AuditLog
    {
        Action = "Created",
        EntityName = "AuditTask",
        EntityId = createAudit.Id,
        UserId = userId,
        CreatedAt = DateTime.UtcNow
    };

    await _context.AuditLogs.AddAsync(log);
    await _context.SaveChangesAsync();
    await transaction.CommitAsync();

    return new TaskResponseDto
    {
        Id = createAudit.Id,
        Title = createAudit.Title,
        Description = createAudit.Description,
        Status = createAudit.Status,
        AssignedUserId = createAudit.AssignedUserId,
        DueDate = createAudit.DueDate
    };
}

    public async Task<List<TaskResponseDto>> GetTasksAsync(GetTasksDto dto)
    {
        var query = _context.AuditTasks
            .Where(t => t.OrganizationId == dto.OrganizationId);

        if (dto.Status != null)
        {
            query = query.Where(t => t.Status == dto.Status);
        }

        var user = await _context.Users
            .FirstOrDefaultAsync(u =>
                u.Id == dto.UserId && u.OrganizationId == dto.OrganizationId);

        if (user == null)
        {
            throw new KeyNotFoundException("User not found");
        }

        if (user.Role == "Member")
        {
            query = query.Where(t => t.AssignedUserId == dto.UserId);
        }

        var tasks = await query
            .OrderBy(t => t.Id)
            .Skip((dto.Page - 1) * dto.PageSize)
            .Take(dto.PageSize)
            .Select(t => new TaskResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                AssignedUserId = t.AssignedUserId,
                DueDate = t.DueDate
            })
            .ToListAsync();

        return tasks;
    }

    
public async Task<bool> UpdateStatusAsync(int taskId, int userId, string status)
{
    var normalizedStatus = new[] { "Pending", "Open", "In Progress", "Completed" }
        .FirstOrDefault(candidate =>
            string.Equals(candidate, status?.Trim(), StringComparison.OrdinalIgnoreCase));

    if (normalizedStatus == null)
        throw new ArgumentException(
            "Status must be Pending, Open, In Progress, or Completed.", nameof(status));

    var user = await _context.Users
        .FirstOrDefaultAsync(u => u.Id == userId);

    if (user == null)
        throw new KeyNotFoundException("User not found");

    var task = await _context.AuditTasks
        .FirstOrDefaultAsync(t =>
            t.Id == taskId &&
            t.OrganizationId == user.OrganizationId);

    if (task == null)
        throw new KeyNotFoundException("Task not found");

    if (user.Role == "Member" && task.AssignedUserId != userId)
        throw new UnauthorizedAccessException("You cannot update this task.");

    if (task.Status == normalizedStatus)
        return true;

    task.Status = normalizedStatus;

    var log = new AuditLog
    {
        Action = "StatusUpdated",
        EntityName = "AuditTask",
        EntityId = task.Id,
        UserId = userId,
        CreatedAt = DateTime.UtcNow
    };

    await _context.AuditLogs.AddAsync(log);

    await _context.SaveChangesAsync();

    return true;
}

};