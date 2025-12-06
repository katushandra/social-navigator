using MediatR;
using Microsoft.AspNetCore.Mvc;
using ObjectsService.Application.Features.ObjectTypes.Queries;

namespace ObjectsService.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ObjectTypesController : ControllerBase
{
    private readonly IMediator _mediator;

    public ObjectTypesController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<ActionResult> GetObjectTypes()
    {
        var query = new GetObjectTypesQuery();
        var result = await _mediator.Send(query);
        return Ok(result);
    }
}