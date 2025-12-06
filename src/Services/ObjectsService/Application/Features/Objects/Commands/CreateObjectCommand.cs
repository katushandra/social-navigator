using MediatR;
using ObjectsService.Application.DTOs;

namespace ObjectsService.Application.Features.Objects.Commands;

public class CreateObjectCommand : IRequest<ObjectResponseDto>
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Address { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public Guid TypeId { get; set; }
    public Guid? CreatorId { get; set; }
    
    // Критерии доступности
    public bool VisionImpaired { get; set; }
    public bool HearingImpaired { get; set; }
    public bool SpeechImpaired { get; set; }
    public bool MobilityImpaired { get; set; }
    public bool MentalImpaired { get; set; }
    public bool BehaviorImpaired { get; set; }
    public bool Wheelchair { get; set; }
}