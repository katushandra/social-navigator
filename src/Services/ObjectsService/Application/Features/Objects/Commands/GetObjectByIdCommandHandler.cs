using MediatR;
using ObjectsService.Application.Common.Exceptions;
using ObjectsService.Application.DTOs;
using ObjectsService.Domain.Interfaces;

namespace ObjectsService.Application.Features.Objects.Commands;

public class GetObjectByIdCommandHandler : IRequestHandler<GetObjectByIdCommand, ObjectResponseDto>
{
    private readonly IObjectRepository _objectRepository;

    public GetObjectByIdCommandHandler(IObjectRepository objectRepository)
    {
        _objectRepository = objectRepository;
    }

    public async Task<ObjectResponseDto> Handle(GetObjectByIdCommand request, CancellationToken cancellationToken)
    {
        var obj = await _objectRepository.GetByIdAsync(request.Id);
        if (obj == null)
            throw new ObjectNotFoundException(request.Id);

        return new ObjectResponseDto
        {
            Id = obj.Id,
            Title = obj.Title,
            Description = obj.Description,
            Address = obj.Address,
            Latitude = obj.Location.Y,
            Longitude = obj.Location.X,
            TypeName = obj.Type?.Name ?? "Unknown",
            
            VisionImpaired = obj.VisionImpaired,
            HearingImpaired = obj.HearingImpaired,
            SpeechImpaired = obj.SpeechImpaired,
            MobilityImpaired = obj.MobilityImpaired,
            MentalImpaired = obj.MentalImpaired,
            BehaviorImpaired = obj.BehaviorImpaired,
            Wheelchair = obj.Wheelchair,
            
            AverageRating = obj.AverageRating,
            Status = obj.Status,
            CreatedAt = obj.CreatedAt
        };
    }
}