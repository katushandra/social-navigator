using ObjectsService.Domain.Entities;

namespace ObjectsService.Domain.Interfaces;

public interface IObjectTypeRepository
{
    Task<IEnumerable<ObjectType>> GetAllAsync();
    Task<ObjectType?> GetByIdAsync(Guid id);
    Task AddAsync(ObjectType entity);
    Task UpdateAsync(ObjectType entity);
}