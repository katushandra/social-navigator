using NetTopologySuite.Geometries;

namespace ObjectsService.Domain.Entities;

public class AccessibilityObject
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Address { get; set; } = string.Empty;
    public Point Location { get; set; } = null!; // Географические координаты
    
    // Ссылка на тип объекта
    public Guid TypeId { get; set; }
    public virtual ObjectType? Type { get; set; }
    
    // Критерии доступности (по вашему ТЗ)
    public bool VisionImpaired { get; set; }
    public bool HearingImpaired { get; set; }
    public bool SpeechImpaired { get; set; }
    public bool MobilityImpaired { get; set; }
    public bool MentalImpaired { get; set; }
    public bool BehaviorImpaired { get; set; }
    public bool Wheelchair { get; set; }
    
    // Создатель объекта
    public Guid? CreatorId { get; set; }
    
    // Статус модерации
    public string Status { get; set; } = "pending"; // pending, approved, rejected, archived
    
    // Средний рейтинг (вычисляемое поле)
    public decimal AverageRating { get; set; } = 0.00m;
    
    // Даты
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ModeratedAt { get; set; }
    
    // Модератор
    public Guid? ModeratorId { get; set; }
    
    // Навигационные свойства
    public virtual ICollection<Review> Reviews { get; set; } = new List<Review>();
}

public static class ObjectStatus
{
    public const string Pending = "pending";
    public const string Approved = "approved";
    public const string Rejected = "rejected";
    public const string Archived = "archived";
}