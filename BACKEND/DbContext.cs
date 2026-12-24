using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using AuditTracker.Entities;

namespace AuditTracker.Data
{
    public class AuditTrackerContext : DbContext
    {
        public AuditTrackerContext(DbContextOptions<AuditTrackerContext> options)
            : base(options)
        {
        }

        public DbSet<AuditLog> AuditLogs { get; set; } = null!;
        public DbSet<AuditTask> AuditTasks { get; set; } = null!;
        public DbSet<Comment> Comments { get; set; } = null!;
        public DbSet<Organization> Organizations { get; set; } = null!;
        public DbSet<User> Users { get; set; } = null!;
    }

    public class AuditTrackerContextFactory
        : IDesignTimeDbContextFactory<AuditTrackerContext>
    {
        public AuditTrackerContext CreateDbContext(string[] args)
        {
            var options = new DbContextOptionsBuilder<AuditTrackerContext>()
                .UseSqlite("Data Source=connect.db")
                .Options;

            return new AuditTrackerContext(options);
        }
    }
}