namespace ObjectsService.Application.Common.Exceptions;

public class ObjectException : Exception
{
    public int StatusCode { get; }
    public string ErrorCode { get; }

    public ObjectException(string message, int statusCode = 400, string errorCode = "OBJECT_ERROR") 
        : base(message)
    {
        StatusCode = statusCode;
        ErrorCode = errorCode;
    }
}

public class ObjectNotFoundException : ObjectException
{
    public ObjectNotFoundException(Guid id) 
        : base($"Object with id {id} not found", 404, "OBJECT_NOT_FOUND")
    {
    }
}

public class ObjectTypeNotFoundException : ObjectException
{
    public ObjectTypeNotFoundException(Guid id) 
        : base($"Object type with id {id} not found", 404, "OBJECT_TYPE_NOT_FOUND")
    {
    }
}

public class InvalidLocationException : ObjectException
{
    public InvalidLocationException() 
        : base("Invalid location coordinates", 400, "INVALID_LOCATION")
    {
    }
}