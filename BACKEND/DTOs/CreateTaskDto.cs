using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class CreateTaskDto
{
    [Required]
    [StringLength(150, MinimumLength = 1,
        ErrorMessage = "Title must be between 1 and 150 characters.")]
    public string Title { get; set; }

    [Required]
    public string Description { get; set; }

    [Required]
    public DateTime DueDate { get; set; }

    [Required]
    public int AssignedUserId { get; set; }
}