using MediatR;
using ObjectsService.Application.DTOs;

namespace ObjectsService.Application.Features.ObjectTypes.Queries;

public class GetObjectTypesQuery : IRequest<IEnumerable<ObjectTypeDto>>
{
}