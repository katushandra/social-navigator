using MediatR;
using AuthService.Application.DTOs;
using AuthService.Application.Interfaces;
using AuthService.Domain.Entities;
using AuthService.Domain.Interfaces;
using AuthService.Application.Common.Exceptions;  // Добавляем using

namespace AuthService.Application.Features.Auth.Commands;

public class RegisterCommandHandler : IRequestHandler<RegisterCommand, AuthResponseDto>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;
    private readonly IRefreshTokenRepository _refreshTokenRepository;

    public RegisterCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService,
        IRefreshTokenRepository refreshTokenRepository)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
        _refreshTokenRepository = refreshTokenRepository;
    }

    public async Task<AuthResponseDto> Handle(RegisterCommand request, CancellationToken cancellationToken)
    {
        // Проверяем, существует ли пользователь с таким логином
        if (await _userRepository.ExistsByLoginAsync(request.Login))
            throw new UserAlreadyExistsException(request.Login);

        // Создаем нового пользователя
        var user = new User
        {
            Login = request.Login,
            PasswordHash = _passwordHasher.HashPassword(request.Password),
            Email = request.Email,
            FullName = request.FullName,
            Role = "user",
            IsActive = true
        };

        await _userRepository.AddAsync(user);

        // Генерируем токены
        var accessToken = _tokenService.GenerateAccessToken(user);
        var refreshToken = _tokenService.GenerateRefreshToken();
        
        // Сохраняем refresh token
        var refreshTokenEntity = new RefreshToken
        {
            UserId = user.Id,
            Token = refreshToken,
            Expires = DateTime.UtcNow.AddDays(7),
            CreatedByIp = "127.0.0.1"
        };
        
        await _refreshTokenRepository.AddAsync(refreshTokenEntity);

        return new AuthResponseDto
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            AccessTokenExpires = DateTime.UtcNow.AddMinutes(15),
            Role = user.Role,
            UserId = user.Id
        };
    }
}