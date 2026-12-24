using AuditTracker.DTOs;

namespace AuditTracker.Interfaces;

public interface IUserService
{
    Task<MemberResponseDto> CreateMemberAsync(int organizationId, CreateMemberDto dto);
    Task<List<MemberResponseDto>> GetMembersAsync(int organizationId);
}