using MediatR;
using Microsoft.AspNetCore.Mvc;
using AuthService.Application.DTOs;
using AuthService.Application.Features.Auth.Commands;

namespace AuthService.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;

    public AuthController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login([FromBody] LoginDto loginDto)
    {
        var command = new LoginCommand
        {
            Login = loginDto.Login,
            Password = loginDto.Password
        };
        
        var result = await _mediator.Send(command);
        return Ok(result);
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponseDto>> Register([FromBody] RegisterDto registerDto)
    {
        var command = new RegisterCommand
        {
            Login = registerDto.Login,
            Password = registerDto.Password,
            Email = registerDto.Email,
            FullName = registerDto.FullName
        };
        
        var result = await _mediator.Send(command);
        return Ok(result);
    }
}