
using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Entities;
using AuditTracker.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace AuditTracker.Services;

public class UserService : IUserService
{
    private readonly AuditTrackerContext _context;
    private readonly PasswordHasher<User> _passwordHasher = new();

    public UserService(AuditTrackerContext context)
    {
        _context = context;
    }

    public async Task<MemberResponseDto> CreateMemberAsync(
        int organizationId, int userId, CreateMemberDto dto)
    {
        var verifyUser = await _context.Users
            .FirstOrDefaultAsync(u => u.Email.ToLower() == dto.email.ToLower());

        if (verifyUser != null)
            throw new InvalidOperationException("Email already exists");

        var correctOrganization = await _context.Organizations
            .FirstOrDefaultAsync(u => u.Id == organizationId);

        if (correctOrganization == null)
            throw new KeyNotFoundException("Organization not found");

        var createUser = new User
        {
            Username = dto.username,
            Email = dto.email,
            Role = "Member",
            OrganizationId = organizationId
        };

        createUser.PasswordHash = _passwordHasher.HashPassword(
            createUser, dto.Password);

        await using var transaction = await _context.Database.BeginTransactionAsync();
        await _context.Users.AddAsync(createUser);
        await _context.SaveChangesAsync();

        var log = new AuditLog
        {
            Action = "UserAdded",
            EntityName = "User",
            EntityId = createUser.Id,
            UserId = userId,
            CreatedAt = DateTime.UtcNow
        };

        await _context.AuditLogs.AddAsync(log);
        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return new MemberResponseDto
        {
            Id = createUser.Id,
            Username = createUser.Username,
            Email = createUser.Email,
            Role = createUser.Role
        };
    }

    public async Task<List<MemberResponseDto>> GetMembersAsync(int organizationId)
    {
        var members = await _context.Users
            .Where(u => u.OrganizationId == organizationId && u.Role == "Member")
            .Select(u => new MemberResponseDto
            {
                Id = u.Id,
                Username = u.Username,
                Email = u.Email,
                Role = u.Role
            })
            .ToListAsync();

        return members;
    }
}
