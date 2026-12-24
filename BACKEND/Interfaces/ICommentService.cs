using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface ICommentService
{
    Task<CommentResponseDto> AddCommentAsync(int taskId, int userId, string content);
    Task<List<CommentResponseDto>> GetCommentsAsync(int taskId);
}