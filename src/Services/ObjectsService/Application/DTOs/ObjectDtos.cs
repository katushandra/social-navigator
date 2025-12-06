namespace ObjectsService.Application.DTOs;

public class CreateObjectDto
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Address { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public Guid TypeId { get; set; }
    
    // Критерии доступности
    public bool VisionImpaired { get; set; }
    public bool HearingImpaired { get; set; }
    public bool SpeechImpaired { get; set; }
    public bool MobilityImpaired { get; set; }
    public bool MentalImpaired { get; set; }
    public bool BehaviorImpaired { get; set; }
    public bool Wheelchair { get; set; }
}

public class ObjectResponseDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Address { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public string TypeName { get; set; } = string.Empty;
    
    // Критерии доступности
    public bool VisionImpaired { get; set; }
    public bool HearingImpaired { get; set; }
    public bool SpeechImpaired { get; set; }
    public bool MobilityImpaired { get; set; }
    public bool MentalImpaired { get; set; }
    public bool BehaviorImpaired { get; set; }
    public bool Wheelchair { get; set; }
    
    public decimal AverageRating { get; set; }
    public string Status { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}