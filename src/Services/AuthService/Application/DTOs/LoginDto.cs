using System.ComponentModel.DataAnnotations;

namespace AuthService.Application.DTOs;

public class LoginDto
{
    [Required(ErrorMessage = "Логин обязателен для заполнения")]
    [MinLength(3, ErrorMessage = "Логин должен содержать не менее 3 символов")]
    public string Login { get; set; } = string.Empty;
    
    [Required(ErrorMessage = "Пароль обязателен для заполнения")]
    [MinLength(6, ErrorMessage = "Пароль должен содержать не менее 6 символов")]
    public string Password { get; set; } = string.Empty;
}

public class RegisterDto
{
    [Required(ErrorMessage = "Логин обязателен для заполнения")]
    [MinLength(3, ErrorMessage = "Логин должен содержать не менее 3 символов")]
    [MaxLength(50, ErrorMessage = "Логин не должен превышать 50 символов")]
    public string Login { get; set; } = string.Empty;
    
    [Required(ErrorMessage = "Пароль обязателен для заполнения")]
    [MinLength(8, ErrorMessage = "Пароль должен содержать не менее 8 символов")]
    [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$", 
        ErrorMessage = "Пароль должен содержать как минимум одну заглавную букву, одну строчную букву, одну цифру и один специальный символ")]
    public string Password { get; set; } = string.Empty;
    
    [EmailAddress(ErrorMessage = "Неверный формат email адреса")]
    public string? Email { get; set; }
    
    [MaxLength(150, ErrorMessage = "Полное имя не должно превышать 150 символов")]
    public string? FullName { get; set; }
}

public class AuthResponseDto
{
    public string AccessToken { get; set; } = string.Empty;
    public string RefreshToken { get; set; } = string.Empty;
    public DateTime AccessTokenExpires { get; set; }
    public string Role { get; set; } = string.Empty;
    public Guid UserId { get; set; }
}