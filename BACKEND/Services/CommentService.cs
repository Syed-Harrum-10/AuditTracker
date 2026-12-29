using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Entities;
using AuditTracker.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace AuditTracker.Services;


public class CommentService : ICommentService
{
    private readonly AuditTrackerContext _context;

    public CommentService(AuditTrackerContext context)
    {
        _context = context;
    }

    public async Task<CommentResponseDto> AddCommentAsync(
        int taskId, int userId, int organizationId, string role, string content)
    {
        var task = await _context.AuditTasks
            .FirstOrDefaultAsync(t =>
                t.Id == taskId && t.OrganizationId == organizationId);

        if (task == null)
            throw new KeyNotFoundException("Task not found");

        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null)
            throw new KeyNotFoundException("User not found");

        if (user.OrganizationId != organizationId)
            throw new UnauthorizedAccessException("Unauthorized access.");

        if (role == "Member" && task.AssignedUserId != userId)
            throw new UnauthorizedAccessException("You cannot access this task.");

        var createComment = new Comment
        {
            AuditTaskId = taskId,
            UserId = userId,
            Content = content,
            CreatedAt = DateTime.UtcNow
        };

        await using var transaction = await _context.Database.BeginTransactionAsync();
        await _context.Comments.AddAsync(createComment);

        await _context.SaveChangesAsync();

        var log = new AuditLog
        {
            Action = "CommentAdded",
            EntityName = "Comment",
            EntityId = createComment.Id,
            UserId = userId,
            CreatedAt = DateTime.UtcNow
        };
        await _context.AuditLogs.AddAsync(log);
        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return new CommentResponseDto
        {
            Id = createComment.Id,
            TaskId = createComment.AuditTaskId,
            UserId = createComment.UserId,
            Content = createComment.Content,
            CreatedAt = createComment.CreatedAt
        };
    }
    public async Task<List<CommentResponseDto>> GetCommentsAsync(
        int taskId, int userId, int organizationId, string role)
    {
        var task = await _context.AuditTasks
            .FirstOrDefaultAsync(t =>
                t.Id == taskId && t.OrganizationId == organizationId);

        if (task == null)
            throw new KeyNotFoundException("Task not found");

        if (role == "Member" && task.AssignedUserId != userId)
            throw new UnauthorizedAccessException("You cannot access this task.");

        var comments = await _context.Comments
            .Where(c => c.AuditTaskId == taskId)
            .Select(c => new CommentResponseDto
            {
                Id = c.Id,
                TaskId = c.AuditTaskId,
                UserId = c.UserId,
                Content = c.Content,
                CreatedAt = c.CreatedAt
            })
            .ToListAsync();

        return comments;
    }
}