
using AuditTracker.DTOs;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace AuditTracker.Controllers;

[ApiController]
[Route("api/tasks/{taskId}/comments")]
[Authorize]
public class CommentController : ControllerBase
{
    private readonly ICommentService _commentService;

    public CommentController(ICommentService commentService)
    {
        _commentService = commentService;
    }

    [HttpGet]
    public async Task<IActionResult> GetComments(int taskId)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var organizationId = int.Parse(User.FindFirstValue("OrganizationId")!);
        var role = User.FindFirstValue(ClaimTypes.Role)!;

        var comments = await _commentService.GetCommentsAsync(
            taskId, userId, organizationId, role);
        return Ok(comments);
    }

    [HttpPost]
    public async Task<IActionResult> CreateComment(
        int taskId,
        [FromBody] CreateCommentDto dto)
    {
        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var organizationId = int.Parse(
            User.FindFirstValue("OrganizationId")!);
        var role = User.FindFirstValue(ClaimTypes.Role)!;

        var result = await _commentService.AddCommentAsync(
            taskId, userId, organizationId, role, dto.Content);

        return Ok(result);
    }
}
