namespace AuditTracker.Entities;

public class User
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "User";

    public int OrganizationId { get; set; }
    public Organization Organization { get; set; } = null!;

    public ICollection<AuditTask> AssignedTasks { get; set; } = new List<AuditTask>();
    public ICollection<Comment> Comments { get; set; } = new List<Comment>();
    public ICollection<AuditLog> AuditLogs { get; set; } = new List<AuditLog>();
}