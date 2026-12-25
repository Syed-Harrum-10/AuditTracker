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
        throw new Exception("User not found");

    var createAudit = new AuditTask
    {
        AssignedUserId = dto.AssignedUserId,
        Title = dto.Title,
        Description = dto.Description,
        OrganizationId = organizationId,
        Status = "Open"
    };

    await _context.AuditTasks.AddAsync(createAudit);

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

    return new TaskResponseDto
    {
        Id = createAudit.Id,
        Title = createAudit.Title,
        Description = createAudit.Description,
        Status = createAudit.Status,
        AssignedUserId = createAudit.AssignedUserId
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
            .FirstOrDefaultAsync(u => u.Id == dto.UserId);

        if (user == null)
        {
            throw new Exception("User not found");
        }

        if (user.Role == "Member")
        {
            query = query.Where(t => t.AssignedUserId == dto.UserId);
        }

        var tasks = await query
            .Skip((dto.Page - 1) * dto.PageSize)
            .Take(dto.PageSize)
            .Select(t => new TaskResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                AssignedUserId = t.AssignedUserId
            })
            .ToListAsync();

        return tasks;
    }

    
public async Task<bool> UpdateStatusAsync(int taskId, int userId, string status)
{
    var user = await _context.Users
        .FirstOrDefaultAsync(u => u.Id == userId);

    if (user == null)
        throw new Exception("User not found");

    var task = await _context.AuditTasks
        .FirstOrDefaultAsync(t =>
            t.Id == taskId &&
            t.OrganizationId == user.OrganizationId);

    if (task == null)
        throw new Exception("Task not found");

    if (user.Role == "Member" && task.AssignedUserId != userId)
        throw new Exception("You cannot update this task");

    if (task.Status == status)
        return true;

    task.Status = status;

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