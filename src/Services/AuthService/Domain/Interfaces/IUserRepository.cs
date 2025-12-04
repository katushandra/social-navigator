using AuthService.Domain.Entities;

namespace AuthService.Domain.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByIdAsync(Guid id);
    Task<User?> GetByLoginAsync(string login);
    Task AddAsync(User user);
    Task UpdateAsync(User user);
    Task<bool> ExistsByLoginAsync(string login);
}