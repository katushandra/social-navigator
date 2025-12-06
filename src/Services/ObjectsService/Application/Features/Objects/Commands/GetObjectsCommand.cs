using MediatR;
using ObjectsService.Application.DTOs;

namespace ObjectsService.Application.Features.Objects.Commands;

public class GetObjectsCommand : IRequest<IEnumerable<ObjectResponseDto>>
{
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public double? RadiusMeters { get; set; }
    public Guid? TypeId { get; set; }
    public bool? Wheelchair { get; set; }
    public bool? VisionImpaired { get; set; }
}