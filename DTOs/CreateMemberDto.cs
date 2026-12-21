using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class CreateMemberDto
{
    [Required]
    public string username { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string email { get; set; } = string.Empty;

    [Required]
    [Length(8, 100, ErrorMessage = "Password must be between 8 and 100 characters.")]
    public string Password { get; set; } = string.Empty;

    [Required]
    public string Role { get; set; } = "User";
}
