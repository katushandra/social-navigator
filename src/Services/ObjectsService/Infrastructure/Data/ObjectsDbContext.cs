using Microsoft.EntityFrameworkCore;
using ObjectsService.Domain.Entities;

namespace ObjectsService.Infrastructure.Data;

public class ObjectsDbContext : DbContext
{
    public ObjectsDbContext(DbContextOptions<ObjectsDbContext> options) : base(options) { }

    public DbSet<AccessibilityObject> Objects { get; set; }
    public DbSet<ObjectType> ObjectTypes { get; set; }
    public DbSet<Review> Reviews { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // ObjectType
        modelBuilder.Entity<ObjectType>(entity =>
        {
            entity.HasIndex(e => e.Name).IsUnique();
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
        });

        // AccessibilityObject
        modelBuilder.Entity<AccessibilityObject>(entity =>
        {
            entity.HasIndex(e => e.Title);
            entity.HasIndex(e => e.Status);
            entity.HasIndex(e => e.TypeId);
            
            // Пространственный индекс для location (будет настроен позже с PostGIS)
            // entity.HasIndex(e => e.Location).HasMethod("GIST");
            
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Address).IsRequired().HasMaxLength(500);
            entity.Property(e => e.Status).IsRequired().HasMaxLength(20)
                  .HasDefaultValue("pending");
            entity.Property(e => e.AverageRating).HasPrecision(3, 2).HasDefaultValue(0.00m);
            
            // Внешние ключи
            entity.HasOne(e => e.Type)
                  .WithMany(t => t.Objects)
                  .HasForeignKey(e => e.TypeId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        // Review
        modelBuilder.Entity<Review>(entity =>
        {
            entity.HasIndex(e => e.ObjectId);
            entity.HasIndex(e => e.UserId);
            
            // Ограничение: один пользователь - один отзыв на объект
            entity.HasIndex(e => new { e.ObjectId, e.UserId }).IsUnique();
            
            // Ограничение на рейтинг (1-5)
            entity.Property(e => e.Rating)
                  .IsRequired();
            
            entity.HasCheckConstraint("CK_Review_Rating", "Rating >= 1 AND Rating <= 5");
            
            // Внешние ключи
            entity.HasOne(e => e.Object)
                  .WithMany(o => o.Reviews)
                  .HasForeignKey(e => e.ObjectId)
                  .OnDelete(DeleteBehavior.Cascade);
        });
    }
}