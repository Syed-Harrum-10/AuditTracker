namespace AuditTracker.Entities;

public class AuditTask
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Status { get; set; } = "Pending";
    public DateTime DueDate { get; set; }

    public int OrganizationId { get; set; }
    public Organization Organization { get; set; } = null!;

    public int AssignedUserId { get; set; }
    public User AssignedUser { get; set; } = null!;

    public ICollection<Comment> Comments { get; set; } = new List<Comment>();
}