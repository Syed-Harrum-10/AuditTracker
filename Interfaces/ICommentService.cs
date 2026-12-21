using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface ICommentService
{
    Task<Comment> AddCommentAsync(int taskId, int userId, string content);
    Task<List<Comment>> GetCommentsAsync(int taskId);
}