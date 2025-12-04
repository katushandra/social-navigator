using MediatR;
using AuthService.Application.DTOs;

namespace AuthService.Application.Features.Auth.Commands;

public class LoginCommand : IRequest<AuthResponseDto>
{
    public string Login { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}