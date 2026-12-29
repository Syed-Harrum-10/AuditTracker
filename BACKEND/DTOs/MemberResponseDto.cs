using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class MemberResponseDto {
    [Required]
    public int Id {get;set;}
    public string Username {get;set;} = string.Empty;
    [Required]
    [EmailAddress]
    public string Email {get;set;} = string.Empty;
    [Required]
    public string Role { get; set; } = "User";
}