using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface ITaskService
{
    Task<CreateTaskDto> CreateTaskAsync(CreateTaskDto dto);

    Task<List<GetTasksDto>> GetTasksAsync(GetTasksDto dto);

    Task<bool> UpdateStatusAsync(int taskId, int userId, string status);

}