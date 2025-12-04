using Microsoft.EntityFrameworkCore;
using AuthService.Domain.Entities;
using AuthService.Domain.Interfaces;
using AuthService.Infrastructure.Data;

namespace AuthService.Infrastructure.Repositories;

public class RefreshTokenRepository : IRefreshTokenRepository
{
    private readonly AuthDbContext _context;

    public RefreshTokenRepository(AuthDbContext context)
    {
        _context = context;
    }

    public async Task<RefreshToken?> GetByTokenAsync(string token)
    {
        return await _context.RefreshTokens
            .Include(rt => rt.User)
            .FirstOrDefaultAsync(rt => rt.Token == token);
    }

    public async Task AddAsync(RefreshToken token)
    {
        await _context.RefreshTokens.AddAsync(token);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(RefreshToken token)
    {
        _context.RefreshTokens.Update(token);
        await _context.SaveChangesAsync();
    }

    public async Task RevokeDescendantTokensAsync(RefreshToken token, string ipAddress, string reason)
    {
        // Если у токена есть потомок (токен, который его заменил)
        if (!string.IsNullOrEmpty(token.ReplacedByToken))
        {
            var childToken = await GetByTokenAsync(token.ReplacedByToken);
            if (childToken?.IsActive == true)
            {
                childToken.Revoked = DateTime.UtcNow;
                childToken.RevokedByIp = ipAddress;
                childToken.ReplacedByToken = reason;
                await UpdateAsync(childToken);
            }
        }
    }
}