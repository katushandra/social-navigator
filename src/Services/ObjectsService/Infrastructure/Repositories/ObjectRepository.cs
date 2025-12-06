using Microsoft.EntityFrameworkCore;
using NetTopologySuite;
using NetTopologySuite.Geometries;
using ObjectsService.Domain.Entities;
using ObjectsService.Domain.Interfaces;
using ObjectsService.Infrastructure.Data;

namespace ObjectsService.Infrastructure.Repositories;

public class ObjectRepository : IObjectRepository
{
    private readonly ObjectsDbContext _context;
    private readonly GeometryFactory _geometryFactory;

    public ObjectRepository(ObjectsDbContext context)
    {
        _context = context;
        _geometryFactory = NtsGeometryServices.Instance.CreateGeometryFactory(srid: 4326);
    }

    public async Task<AccessibilityObject?> GetByIdAsync(Guid id)
    {
        return await _context.Objects
            .Include(o => o.Type)
            .Include(o => o.Reviews)
            .FirstOrDefaultAsync(o => o.Id == id);
    }

    public async Task<IEnumerable<AccessibilityObject>> GetAllAsync()
    {
        return await _context.Objects
            .Include(o => o.Type)
            .Where(o => o.Status == "approved")
            .ToListAsync();
    }

    public async Task<IEnumerable<AccessibilityObject>> GetByLocationAsync(Point location, double radiusMeters)
    {
        // Преобразуем радиус из метров в градусы (приблизительно для SRID 4326)
        // В реальном приложении нужно использовать правильные географические функции
        var radiusInDegrees = radiusMeters / 111320.0; // 1 градус ≈ 111.32 км
        
        return await _context.Objects
            .Include(o => o.Type)
            .Where(o => o.Status == "approved")
            .Where(o => o.Location.Distance(location) <= radiusInDegrees)
            .OrderBy(o => o.Location.Distance(location))
            .ToListAsync();
    }

    public async Task<IEnumerable<AccessibilityObject>> GetFilteredAsync(
        Guid? typeId = null,
        bool? visionImpaired = null,
        bool? hearingImpaired = null,
        bool? mobilityImpaired = null,
        bool? wheelchair = null,
        string? status = "approved")
    {
        var query = _context.Objects
            .Include(o => o.Type)
            .AsQueryable();

        // Применяем фильтры
        if (!string.IsNullOrEmpty(status))
            query = query.Where(o => o.Status == status);

        if (typeId.HasValue)
            query = query.Where(o => o.TypeId == typeId.Value);

        if (visionImpaired.HasValue)
            query = query.Where(o => o.VisionImpaired == visionImpaired.Value);

        if (hearingImpaired.HasValue)
            query = query.Where(o => o.HearingImpaired == hearingImpaired.Value);

        if (mobilityImpaired.HasValue)
            query = query.Where(o => o.MobilityImpaired == mobilityImpaired.Value);

        if (wheelchair.HasValue)
            query = query.Where(o => o.Wheelchair == wheelchair.Value);

        return await query.ToListAsync();
    }

    public async Task AddAsync(AccessibilityObject entity)
    {
        await _context.Objects.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(AccessibilityObject entity)
    {
        entity.UpdatedAt = DateTime.UtcNow;
        _context.Objects.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid id)
    {
        var entity = await GetByIdAsync(id);
        if (entity != null)
        {
            _context.Objects.Remove(entity);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<bool> ExistsAsync(Guid id)
    {
        return await _context.Objects.AnyAsync(o => o.Id == id);
    }
}