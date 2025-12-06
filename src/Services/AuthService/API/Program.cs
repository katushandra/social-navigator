using AuthService.API.Extensions;
using AuthService.API.Middleware;  // Добавляем using
using AuthService.Application;
using AuthService.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers()
    .ConfigureApiBehaviorOptions(options =>
    {
        options.SuppressModelStateInvalidFilter = false; // Включаем автоматическую валидацию
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add layers
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

// CORS policies
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        builder => builder
            .WithOrigins("http://localhost:5174", "http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
    
    // Добавляем политику для Gateway
    options.AddPolicy("AllowGateway",
        builder => builder
            .WithOrigins("http://localhost:5000") // API Gateway
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials());
});

// Configure JWT Authentication
builder.Services.AddJwtAuthentication(builder.Configuration);

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Добавляем middleware для обработки исключений ПЕРЕД аутентификацией
app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseAuthentication();

// Используем CORS политики
app.UseCors("AllowGateway"); // Добавляем перед UseAuthorization
app.UseCors("AllowFrontend"); // Если нужно использовать обе политики

app.UseAuthorization();
app.MapControllers();

app.Run();