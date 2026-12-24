using AuditTracker.DTOs;
using AuditTracker.Entities;

namespace AuditTracker.Interfaces;

public interface ITaskService
{
    Task<TaskResponseDto> CreateTaskAsync(CreateTaskDto dto);

    Task<List<TaskResponseDto>> GetTasksAsync(GetTasksDto dto);

    Task<bool> UpdateStatusAsync(int taskId, int userId, string status);
}