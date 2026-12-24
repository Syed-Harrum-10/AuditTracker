using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class RegisterOrganizationDto {
    [Required]
    public string name {get;set;}
    [Required]
    public string username {get;set;}
    [Required]
    [EmailAddress]
    public string email {get;set;}
    [Required]
    [Length(8, 100, ErrorMessage = "Password must be between 8 and 100 characters.")]
    public string Password {get;set;}
}