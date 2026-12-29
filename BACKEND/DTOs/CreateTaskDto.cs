using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class CreateTaskDto
{
    [Required]
    [StringLength(150, MinimumLength = 1,
        ErrorMessage = "Title must be between 1 and 150 characters.")]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(4000)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [Range(typeof(DateTime), "2000-01-01", "9999-12-31")]
    public DateTime? DueDate { get; set; }

    [Required]
    [Range(1, int.MaxValue)]
    public int AssignedUserId { get; set; }
}