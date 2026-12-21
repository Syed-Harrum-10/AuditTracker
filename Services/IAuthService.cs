using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Entities;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace AuditTracker.Services;

public class AuthService : IAuthService
{
    private readonly AuditTrackerContext _context;

    public AuthService(AuditTrackerContext context)
    {
        _context = context;
    }

    public async Task<AuthResponseDto> RegisterOrganizationAsync(RegisterOrganizationDto dto)
    {
        var checkEmail = await _context.Users.AnyAsync(u => u.Email == dto.email);
        if (checkEmail)
        {
            throw new Exception("Email already exists");
        }
        var organization = new Organization
        {
            Name = dto.name
        };
        var user = new User
        {
            Username = dto.username,
            Email = dto.email,
            Role = "Admin",
            Organization = organization
        };
        // user.PasswordHash = _passwordHasher.HashPassword(user, dto.Password);

        await _context.Organizations.AddAsync(organization);
        await _context.Users.AddAsync(user);
        await _context.SaveChangesAsync();

        return new AuthResponseDto
    {
        Id = user.Id,
        OrganizationId = organization.Id,
        email = user.Email,
        role = user.Role,
        // Token = 
    };

    }

    public async Task<AuthResponseDto> LoginAsync(LoginDtos dto)
    {
        throw new NotImplementedException();
    }

}
