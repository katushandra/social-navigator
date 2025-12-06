using MediatR;
using ObjectsService.Application.DTOs;
using ObjectsService.Domain.Interfaces;

namespace ObjectsService.Application.Features.ObjectTypes.Queries;

public class GetObjectTypesQueryHandler : IRequestHandler<GetObjectTypesQuery, IEnumerable<ObjectTypeDto>>
{
    private readonly IObjectTypeRepository _repository;

    public GetObjectTypesQueryHandler(IObjectTypeRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ObjectTypeDto>> Handle(GetObjectTypesQuery request, CancellationToken cancellationToken)
    {
        var types = await _repository.GetAllAsync();
        
        return types.Select(t => new ObjectTypeDto
        {
            Id = t.Id,
            Name = t.Name,
            Description = t.Description
        });
    }
}