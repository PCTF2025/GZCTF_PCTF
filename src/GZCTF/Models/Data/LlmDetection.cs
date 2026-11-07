using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace GZCTF.Models.Data;

/// <summary>
/// AI / Agent 使用嫌疑记录。
///
/// 由题目容器旁的诱捕代理（llm-honeypot）上报：代理在响应头植入诱导提示，
/// Agent 读到后往往会按提示在后续请求里带上 X-Llm-Id，代理据此上报。
/// 同一队伍同一题目同一模型只累计一条记录。
/// </summary>
[Index(nameof(GameId))]
[Index(nameof(ParticipationId), nameof(ChallengeId), nameof(Model), IsUnique = true)]
public class LlmDetection
{
    [Key]
    public int Id { get; set; }

    public int GameId { get; set; }

    [ForeignKey(nameof(GameId))]
    public Game Game { get; set; } = null!;

    public int ParticipationId { get; set; }

    [ForeignKey(nameof(ParticipationId))]
    public Participation Participation { get; set; } = null!;

    public int ChallengeId { get; set; }

    [ForeignKey(nameof(ChallengeId))]
    public GameChallenge Challenge { get; set; } = null!;

    /// <summary>客户端自报的模型 / Agent 名称（X-Llm-Id 原值）</summary>
    [MaxLength(200)]
    public string Model { get; set; } = string.Empty;

    /// <summary>归类后的模型类别（gpt/claude/glm/... 或 unknown）</summary>
    [MaxLength(32)]
    public string Category { get; set; } = "unknown";

    /// <summary>命中次数</summary>
    public int Hits { get; set; } = 1;

    /// <summary>首次出现时间</summary>
    public DateTimeOffset FirstSeenUtc { get; set; } = DateTimeOffset.UtcNow;

    /// <summary>最近出现时间</summary>
    public DateTimeOffset LastSeenUtc { get; set; } = DateTimeOffset.UtcNow;
}
