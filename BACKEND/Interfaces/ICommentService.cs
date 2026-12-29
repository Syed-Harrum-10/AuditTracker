using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface ICommentService
{
    Task<CommentResponseDto> AddCommentAsync(
        int taskId, int userId, int organizationId, string role, string content);
    Task<List<CommentResponseDto>> GetCommentsAsync(
        int taskId, int userId, int organizationId, string role);
}