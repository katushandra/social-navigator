using ObjectsService.API.Middleware;
using ObjectsService.Application;
using ObjectsService.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add layers
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

// Добавляем CORS политики
builder.Services.AddCors(options =>
{
    // Политика для фронтенда
    options.AddPolicy("AllowFrontend",
        builder => builder
            .WithOrigins("http://localhost:5174", "http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
    
    // Политика для API Gateway
    options.AddPolicy("AllowGateway",
        builder => builder
            .WithOrigins("http://localhost:5000") // API Gateway
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials());
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Добавляем middleware для обработки исключений
app.UseMiddleware<ExceptionHandlingMiddleware>();

// Разрешаем CORS
app.UseCors("AllowFrontend");
app.UseCors("AllowGateway");

app.UseAuthorization();
app.MapControllers();

app.Run();