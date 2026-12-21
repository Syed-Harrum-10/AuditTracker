using AuditTracker.DTOs;

namespace AuditTracker.Interfaces;

public interface IUserService
{
    Task<CreateMemberDto> CreateMemberAsync(CreateMemberDto dto);
    Task<List<MemberResponseDto>> GetMembersAsync(int organizationId);
}