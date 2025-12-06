using MediatR;
using Microsoft.AspNetCore.Mvc;
using ObjectsService.Application.DTOs;
using ObjectsService.Application.Features.Objects.Commands;

namespace ObjectsService.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ObjectsController : ControllerBase
{
    private readonly IMediator _mediator;

    public ObjectsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ObjectResponseDto>>> GetObjects(
        [FromQuery] double? latitude,
        [FromQuery] double? longitude,
        [FromQuery] double? radius,
        [FromQuery] Guid? typeId,
        [FromQuery] bool? wheelchair,
        [FromQuery] bool? visionImpaired)
    {
        var command = new GetObjectsCommand
        {
            Latitude = latitude,
            Longitude = longitude,
            RadiusMeters = radius,
            TypeId = typeId,
            Wheelchair = wheelchair,
            VisionImpaired = visionImpaired
        };

        var result = await _mediator.Send(command);
        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<ObjectResponseDto>> CreateObject([FromBody] CreateObjectDto dto)
    {
        var command = new CreateObjectCommand
        {
            Title = dto.Title,
            Description = dto.Description,
            Address = dto.Address,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            TypeId = dto.TypeId,
            CreatorId = Guid.NewGuid(), // Временно, позже будем брать из JWT
            
            VisionImpaired = dto.VisionImpaired,
            HearingImpaired = dto.HearingImpaired,
            SpeechImpaired = dto.SpeechImpaired,
            MobilityImpaired = dto.MobilityImpaired,
            MentalImpaired = dto.MentalImpaired,
            BehaviorImpaired = dto.BehaviorImpaired,
            Wheelchair = dto.Wheelchair
        };

        var result = await _mediator.Send(command);
        return CreatedAtAction(nameof(GetObjects), new { id = result.Id }, result);
    }
[HttpGet("{id}")]
public async Task<ActionResult<ObjectResponseDto>> GetObject(Guid id)
{
    var command = new GetObjectByIdCommand { Id = id };
    var result = await _mediator.Send(command);
    return Ok(result);
}
}