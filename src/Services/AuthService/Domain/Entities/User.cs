using System.ComponentModel.DataAnnotations;

namespace AuthService.Domain.Entities;

public class User
{
    public Guid Id { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string Login { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(255)]
    public string PasswordHash { get; set; } = string.Empty;
    
    [MaxLength(255)]
    public string? Email { get; set; }
    
    [MaxLength(150)]
    public string? FullName { get; set; }
    
    [Required]
    [MaxLength(20)]
    public string Role { get; set; } = "user";
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public bool IsActive { get; set; } = true;
    
    // Навигационные свойства (если понадобятся позже)
    // public virtual ICollection<RefreshToken> RefreshTokens { get; set; }
}

public static class UserRoles
{
    public const string User = "user";
    public const string Moderator = "moderator";
    public const string Admin = "admin";
}