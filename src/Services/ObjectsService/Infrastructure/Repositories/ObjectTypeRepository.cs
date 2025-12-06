using Microsoft.EntityFrameworkCore;
using ObjectsService.Domain.Entities;
using ObjectsService.Domain.Interfaces;
using ObjectsService.Infrastructure.Data;

namespace ObjectsService.Infrastructure.Repositories;

public class ObjectTypeRepository : IObjectTypeRepository
{
    private readonly ObjectsDbContext _context;

    public ObjectTypeRepository(ObjectsDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ObjectType>> GetAllAsync()
    {
        return await _context.ObjectTypes.ToListAsync();
    }

    public async Task<ObjectType?> GetByIdAsync(Guid id)
    {
        return await _context.ObjectTypes.FindAsync(id);
    }

    public async Task AddAsync(ObjectType entity)
    {
        await _context.ObjectTypes.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(ObjectType entity)
    {
        _context.ObjectTypes.Update(entity);
        await _context.SaveChangesAsync();
    }
}