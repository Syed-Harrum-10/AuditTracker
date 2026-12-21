namespace AuditTracker.DTOs;

public class AuditLogResponseDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Username { get; set; }
    public string Action { get; set; }
    public string EntityType { get; set; }
    public int EntityId { get; set; }
    public DateTime CreatedAt { get; set; }
}