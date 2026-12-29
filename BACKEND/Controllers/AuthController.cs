using AuditTracker.DTOs;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace AuditTracker.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterOrganizationDto dto)
    {
        var result = await _authService.RegisterOrganizationAsync(dto);
        return Ok(result);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDtos dtos)
    {
        var result = await _authService.LoginAsync(dtos);
        return Ok(result);
    }
}