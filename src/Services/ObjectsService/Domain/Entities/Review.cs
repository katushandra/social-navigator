namespace ObjectsService.Domain.Entities;

public class Review
{
    public Guid Id { get; set; }
    
    // Ссылка на объект - теперь AccessibilityObject
    public Guid ObjectId { get; set; }
    public virtual AccessibilityObject? Object { get; set; }
    
    // Автор отзыва
    public Guid UserId { get; set; }
    
    // Оценка и комментарий
    public int Rating { get; set; } // 1-5
    public string? Comment { get; set; }
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}