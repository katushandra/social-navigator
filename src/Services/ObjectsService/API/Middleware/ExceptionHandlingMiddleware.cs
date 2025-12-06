using System.Net;
using System.Text.Json;
using ObjectsService.Application.Common.Exceptions;

namespace ObjectsService.API.Middleware;

public class ExceptionHandlingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;

    public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        _logger.LogError(exception, "An error occurred: {Message}", exception.Message);

        var response = context.Response;
        response.ContentType = "application/json";

        var (statusCode, errorCode, message) = exception switch
        {
            ObjectNotFoundException objEx => (objEx.StatusCode, objEx.ErrorCode, objEx.Message),
            ObjectTypeNotFoundException typeEx => (typeEx.StatusCode, typeEx.ErrorCode, typeEx.Message),
            InvalidLocationException locEx => (locEx.StatusCode, locEx.ErrorCode, locEx.Message),
            ObjectException objEx => (objEx.StatusCode, objEx.ErrorCode, objEx.Message),
            _ => ((int)HttpStatusCode.InternalServerError, "INTERNAL_SERVER_ERROR", "An internal server error occurred")
        };

        response.StatusCode = statusCode;

        var errorResponse = new
        {
            StatusCode = statusCode,
            ErrorCode = errorCode,
            Message = message,
            Timestamp = DateTime.UtcNow
        };

        var result = JsonSerializer.Serialize(errorResponse);
        await response.WriteAsync(result);
    }
}