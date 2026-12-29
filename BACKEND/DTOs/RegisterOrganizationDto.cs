using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class RegisterOrganizationDto {
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string name {get;set;} = string.Empty;
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string username {get;set;} = string.Empty;
    [Required]
    [EmailAddress]
    [StringLength(254)]
    public string email {get;set;} = string.Empty;
    [Required]
    [Length(8, 100, ErrorMessage = "Password must be between 8 and 100 characters.")]
    public string Password {get;set;} = string.Empty;
}