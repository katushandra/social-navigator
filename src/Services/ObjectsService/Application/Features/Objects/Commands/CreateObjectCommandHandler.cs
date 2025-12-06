using MediatR;
using NetTopologySuite.Geometries;
using ObjectsService.Application.Common.Exceptions;  // Добавляем
using ObjectsService.Application.DTOs;
using ObjectsService.Domain.Entities;
using ObjectsService.Domain.Interfaces;

namespace ObjectsService.Application.Features.Objects.Commands;

public class CreateObjectCommandHandler : IRequestHandler<CreateObjectCommand, ObjectResponseDto>
{
    private readonly IObjectRepository _objectRepository;
    private readonly IObjectTypeRepository _typeRepository;
    private readonly GeometryFactory _geometryFactory;

    public CreateObjectCommandHandler(
        IObjectRepository objectRepository,
        IObjectTypeRepository typeRepository)
    {
        _objectRepository = objectRepository;
        _typeRepository = typeRepository;
        _geometryFactory = new GeometryFactory(new PrecisionModel(), 4326);
    }

    public async Task<ObjectResponseDto> Handle(CreateObjectCommand request, CancellationToken cancellationToken)
    {
        // Валидация координат
        if (request.Latitude < -90 || request.Latitude > 90 || 
            request.Longitude < -180 || request.Longitude > 180)
            throw new InvalidLocationException();

        // Проверяем существование типа объекта
        var objectType = await _typeRepository.GetByIdAsync(request.TypeId);
        if (objectType == null)
            throw new ObjectTypeNotFoundException(request.TypeId);

        // Создаем точку из координат
        var location = _geometryFactory.CreatePoint(new Coordinate(request.Longitude, request.Latitude));

        // Создаем объект
        var accessibilityObject = new AccessibilityObject
        {
            Title = request.Title,
            Description = request.Description,
            Address = request.Address,
            Location = location,
            TypeId = request.TypeId,
            CreatorId = request.CreatorId,
            
            // Критерии доступности
            VisionImpaired = request.VisionImpaired,
            HearingImpaired = request.HearingImpaired,
            SpeechImpaired = request.SpeechImpaired,
            MobilityImpaired = request.MobilityImpaired,
            MentalImpaired = request.MentalImpaired,
            BehaviorImpaired = request.BehaviorImpaired,
            Wheelchair = request.Wheelchair,
            
            Status = "pending",
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _objectRepository.AddAsync(accessibilityObject);

        return new ObjectResponseDto
        {
            Id = accessibilityObject.Id,
            Title = accessibilityObject.Title,
            Description = accessibilityObject.Description,
            Address = accessibilityObject.Address,
            Latitude = accessibilityObject.Location.Y,
            Longitude = accessibilityObject.Location.X,
            TypeName = objectType.Name,
            
            VisionImpaired = accessibilityObject.VisionImpaired,
            HearingImpaired = accessibilityObject.HearingImpaired,
            SpeechImpaired = accessibilityObject.SpeechImpaired,
            MobilityImpaired = accessibilityObject.MobilityImpaired,
            MentalImpaired = accessibilityObject.MentalImpaired,
            BehaviorImpaired = accessibilityObject.BehaviorImpaired,
            Wheelchair = accessibilityObject.Wheelchair,
            
            AverageRating = accessibilityObject.AverageRating,
            Status = accessibilityObject.Status,
            CreatedAt = accessibilityObject.CreatedAt
        };
    }
}