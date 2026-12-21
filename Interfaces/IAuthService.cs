

using AuditTracker.DTOs;

namespace AuditTracker.Interfaces;

public interface IAuthService
{
    Task<AuthResponseDto> RegisterOrganizationAsync(RegisterOrganizationDto dto);
    Task<AuthResponseDto> LoginAsync(LoginDtos dto);
}
