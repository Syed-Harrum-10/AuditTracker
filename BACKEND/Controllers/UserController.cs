
using AuditTracker.DTOs;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace AuditTracker.Controllers;

[ApiController]
[Route("api/users")]
[Authorize(Roles = "Admin")]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateMember(
        [FromBody] CreateMemberDto dto)
    {
        try
        {
            var organizationId = int.Parse(
                User.FindFirstValue("OrganizationId")!);

            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var result = await _userService.CreateMemberAsync(
                organizationId, userId, dto);

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpGet]
    public async Task<IActionResult> GetMembers()
    {
        try
        {
            var organizationId = int.Parse(
                User.FindFirstValue("OrganizationId")!);

            var result = await _userService.GetMembersAsync(organizationId);

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
