using MediatR;
using ObjectsService.Application.DTOs;

namespace ObjectsService.Application.Features.Objects.Commands;

public class GetObjectByIdCommand : IRequest<ObjectResponseDto>
{
    public Guid Id { get; set; }
}