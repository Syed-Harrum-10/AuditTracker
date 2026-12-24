namespace AuditTracker.DTOs;

public class GetTasksDto
{
    public int UserId { get; set; }
    public int OrganizationId { get; set; }
    public string? Status { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
}