
using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class CreateCommentDto
{
    [Required]
    [StringLength(2000, MinimumLength = 1)]
    public string Content { get; set; } = string.Empty;
}
