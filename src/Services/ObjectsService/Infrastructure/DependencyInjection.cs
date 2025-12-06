using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ObjectsService.Domain.Interfaces;
using ObjectsService.Infrastructure.Data;
using ObjectsService.Infrastructure.Repositories;

namespace ObjectsService.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        // Database
        services.AddDbContext<ObjectsDbContext>(options =>
            options.UseNpgsql(
                configuration.GetConnectionString("DefaultConnection"),
                npgsqlOptions =>
                {
                    npgsqlOptions.UseNetTopologySuite();
                }));

        // Repositories
        services.AddScoped<IObjectRepository, ObjectRepository>();
        services.AddScoped<IObjectTypeRepository, ObjectTypeRepository>();

        return services;
    }
}