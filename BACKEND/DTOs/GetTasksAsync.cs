using System.ComponentModel.DataAnnotations;

namespace AuditTracker.DTOs;

public class GetTasksDto
{
    public int UserId { get; set; }
    public int OrganizationId { get; set; }
    [StringLength(30)]
    public string? Status { get; set; }
    [Range(1, 1000000)]
    public int Page { get; set; } = 1;
    [Range(1, 100)]
    public int PageSize { get; set; } = 10;
}