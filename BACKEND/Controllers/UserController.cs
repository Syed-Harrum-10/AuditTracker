using AuditTracker.DTOs;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace AuditTracker.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPost("users")]
    public async Task<IActionResult> CreateMember([FromQuery] int organizationId, [FromBody] CreateMemberDto dto)
    {
        try
        {
            var result = await _userService.CreateMemberAsync(organizationId, dto);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpGet("users")]
    public async Task<IActionResult> GetMembers([FromQuery] int organizationId)
    {
        try
        {
            var result = await _userService.GetMembersAsync(organizationId);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }
}
