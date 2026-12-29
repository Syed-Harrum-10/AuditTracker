
using AuditTracker.Data;
using AuditTracker.DTOs;
using AuditTracker.Entities;
using AuditTracker.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Identity;
using System.Security.Authentication;

namespace AuditTracker.Services;

public class AuthService : IAuthService
{
    private readonly AuditTrackerContext _context;
    private readonly IConfiguration _configuration;
    private readonly PasswordHasher<User> _passwordHasher = new();

    public AuthService(
        AuditTrackerContext context,
        IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    private string GenerateJwtToken(User user)
    {
        var jwt = _configuration.GetSection("Jwt");

        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("OrganizationId", user.OrganizationId.ToString())
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwt["Key"]!)
        );

        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            issuer: jwt["Issuer"],
            audience: jwt["Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(
                double.Parse(jwt["ExpiryMinutes"]!)
            ),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public async Task<AuthResponseDto> RegisterOrganizationAsync(
        RegisterOrganizationDto dto)
    {
        var checkEmail = await _context.Users.AnyAsync(
            u => u.Email.ToLower() == dto.email.ToLower()
        );

        if (checkEmail)
            throw new InvalidOperationException("Email already exists");

        var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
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

            user.PasswordHash = _passwordHasher.HashPassword(
                user, dto.Password
            );

            await _context.Organizations.AddAsync(organization);
            await _context.Users.AddAsync(user);

            await _context.SaveChangesAsync();

            var log = new AuditLog
            {
                Action = "OrganizationRegistered",
                EntityName = "Organization",
                EntityId = organization.Id,
                UserId = user.Id,
                CreatedAt = DateTime.UtcNow
            };

            await _context.AuditLogs.AddAsync(log);
            await _context.SaveChangesAsync();

            await transaction.CommitAsync();

            var token = GenerateJwtToken(user);

            return new AuthResponseDto
            {
                Id = user.Id,
                OrganizationId = organization.Id,
                email = user.Email,
                role = user.Role,
                Token = token
            };
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<AuthResponseDto> LoginAsync(LoginDtos dto)
    {
        var isUserExist = await _context.Users.FirstOrDefaultAsync(
            u => u.Email.ToLower() == dto.email.ToLower()
        );

        if (isUserExist == null)
            throw new AuthenticationException("Invalid email or password.");

        var verifyPassword = _passwordHasher.VerifyHashedPassword(
            isUserExist,
            isUserExist.PasswordHash,
            dto.Password
        );

        if (verifyPassword == PasswordVerificationResult.Failed)
            throw new AuthenticationException("Invalid email or password.");

        var token = GenerateJwtToken(isUserExist);

        return new AuthResponseDto
        {
            Id = isUserExist.Id,
            OrganizationId = isUserExist.OrganizationId,
            email = isUserExist.Email,
            role = isUserExist.Role,
            Token = token
        };
    }
}
