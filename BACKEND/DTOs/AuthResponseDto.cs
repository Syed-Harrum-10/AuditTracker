
namespace AuditTracker.DTOs;

public class AuthResponseDto
{
    public int Id { get; set; }
    public int OrganizationId { get; set; }
    public string email { get; set; } = string.Empty;
    public string role { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
}
