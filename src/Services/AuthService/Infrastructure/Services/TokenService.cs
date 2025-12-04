using System.Security.Claims;
using AuthService.Application.Interfaces;
using AuthService.Domain.Entities;

namespace AuthService.Infrastructure.Services;

public class TokenService : ITokenService
{
    // Упрощенная версия без JWT для начала
    public string GenerateAccessToken(User user)
    {
        // Временно возвращаем простой токен
        return $"access-token-{user.Id}-{Guid.NewGuid()}";
    }

    public string GenerateRefreshToken()
    {
        return $"refresh-token-{Guid.NewGuid()}";
    }

    public ClaimsPrincipal? GetPrincipalFromExpiredToken(string token)
    {
        // Временно возвращаем null
        return null;
    }
}