namespace ObjectsService.Application.DTOs;

public class ObjectTypeDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}