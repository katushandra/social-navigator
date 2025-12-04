namespace AuthService.Application.Common.Exceptions;

public class AuthException : Exception
{
    public int StatusCode { get; }
    public string ErrorCode { get; }

    public AuthException(string message, int statusCode = 400, string errorCode = "AUTH_ERROR") 
        : base(message)
    {
        StatusCode = statusCode;
        ErrorCode = errorCode;
    }
}

public class InvalidCredentialsException : AuthException
{
    public InvalidCredentialsException() 
        : base("Invalid login or password", 401, "INVALID_CREDENTIALS")
    {
    }
}

public class UserAlreadyExistsException : AuthException
{
    public UserAlreadyExistsException(string login) 
        : base($"User with login '{login}' already exists", 400, "USER_ALREADY_EXISTS")
    {
    }
}

public class UserNotActiveException : AuthException
{
    public UserNotActiveException() 
        : base("User account is not active", 403, "USER_NOT_ACTIVE")
    {
    }
}