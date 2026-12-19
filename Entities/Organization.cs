namespace AuditTracker.Entities;

public class Organization
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    public ICollection<User> Users { get; set; } = new List<User>();
    public ICollection<AuditTask> AuditTasks { get; set; } = new List<AuditTask>();
}