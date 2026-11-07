using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace GZCTF.Models.Request.Game;

/// <summary>代理上报的命中记录</summary>
public class LlmDetectionReportModel
{
    public int GameId { get; set; }

    public int ChallengeId { get; set; }

    public int ParticipationId { get; set; }

    /// <summary>X-Llm-Id 原值</summary>
    [Required]
    [MaxLength(200)]
    [JsonPropertyName("model")]
    public string Model { get; set; } = string.Empty;

    public string? TeamName { get; set; }

    public string? ChallengeTitle { get; set; }
}

public class LlmDetectionListModel
{
    public List<LlmDetectionItemModel> Items { get; set; } = [];
}

public class LlmDetectionItemModel
{
    public int Id { get; set; }
    public int TeamId { get; set; }
    public string TeamName { get; set; } = string.Empty;
    public string School { get; set; } = string.Empty;

    /// <summary>队伍成员「真实姓名(学号)」，多个用顿号连接</summary>
    public string? Members { get; set; }
    public string? Division { get; set; }
    public string ChallengeTitle { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    /// <summary>客户端自报的模型/Agent 名称</summary>
    public string Model { get; set; } = string.Empty;
    /// <summary>归类</summary>
    public string ModelCategory { get; set; } = "unknown";
    public int Hits { get; set; }
    public DateTimeOffset FirstSeenUtc { get; set; }
    public DateTimeOffset LastSeenUtc { get; set; }
}
