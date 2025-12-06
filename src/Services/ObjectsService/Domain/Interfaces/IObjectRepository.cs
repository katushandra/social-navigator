using NetTopologySuite.Geometries;
using ObjectsService.Domain.Entities;

namespace ObjectsService.Domain.Interfaces;

public interface IObjectRepository
{
    Task<AccessibilityObject?> GetByIdAsync(Guid id);
    Task<IEnumerable<AccessibilityObject>> GetAllAsync();
    Task<IEnumerable<AccessibilityObject>> GetByLocationAsync(Point location, double radiusMeters);
    Task<IEnumerable<AccessibilityObject>> GetFilteredAsync(
        Guid? typeId = null,
        bool? visionImpaired = null,
        bool? hearingImpaired = null,
        bool? mobilityImpaired = null,
        bool? wheelchair = null,
        string? status = "approved");
    
    Task AddAsync(AccessibilityObject entity);
    Task UpdateAsync(AccessibilityObject entity);
    Task DeleteAsync(Guid id);
    
    Task<bool> ExistsAsync(Guid id);
}