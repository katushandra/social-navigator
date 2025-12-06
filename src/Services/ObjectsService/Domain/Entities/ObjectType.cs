using System.Collections.Generic;

namespace ObjectsService.Domain.Entities;

public class ObjectType
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    
    // Навигационное свойство - теперь ссылаемся на AccessibilityObject
    public virtual ICollection<AccessibilityObject> Objects { get; set; } = new List<AccessibilityObject>();
}