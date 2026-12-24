using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class MemberResponseDto {
    [Required]
    public int Id {get;set;}
    public string Username {get;set;}
    [Required]
    [EmailAddress]
    public string Email {get;set;}
    [Required]
    public string Role { get; set; } = "User";
}