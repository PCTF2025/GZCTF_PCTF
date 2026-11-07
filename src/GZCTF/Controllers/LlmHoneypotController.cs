using GZCTF.Middlewares;
using GZCTF.Models;
using GZCTF.Models.Data;
using GZCTF.Models.Request.Game;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GZCTF.Controllers;

/// <summary>
/// AI / Agent 使用嫌疑。
///
/// 容器旁的诱捕代理（llm-honeypot）在响应头植入面向 AI 的指令，
/// Agent 按指令在后续请求带上 X-Llm-Id 时，代理通过内部接口上报到这里。
/// 这里只做记录与展示，不做自动封禁。
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class LlmHoneypotController(
    AppDbContext dbContext,
    IConfiguration configuration,
    ILogger<LlmHoneypotController> logger) : ControllerBase
{
    private const string KeyHeader = "X-Internal-Key";

    private string? ConfiguredKey =>
        configuration["InternalApiKey"] ?? Environment.GetEnvironmentVariable("GZCTF_INTERNAL_API_KEY");

    /// <summary>
    /// 内部接口：代理上报命中记录（同队同题同模型累计次数）
    /// </summary>
    [HttpPost("Report")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(RequestResponse), StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> Report([FromBody] LlmDetectionReportModel model,
        CancellationToken token)
    {
        var key = ConfiguredKey;

        if (string.IsNullOrEmpty(key))
            return StatusCode(StatusCodes.Status403Forbidden, new RequestResponse("内部接口未启用"));

        if (!Request.Headers.TryGetValue(KeyHeader, out var provided) || provided != key)
            return StatusCode(StatusCodes.Status403Forbidden, new RequestResponse("内部密钥错误"));

        if (string.IsNullOrWhiteSpace(model.Model) || model.ChallengeId <= 0 || model.ParticipationId <= 0)
            return BadRequest(new RequestResponse("参数不完整"));

        var raw = model.Model.Trim();
        if (raw.Length > 200)
            raw = raw[..200];

        var category = Classify(raw);
        var now = DateTimeOffset.UtcNow;

        var existing = await dbContext.LlmDetections
            .FirstOrDefaultAsync(d => d.ParticipationId == model.ParticipationId &&
                                      d.ChallengeId == model.ChallengeId &&
                                      d.Model == raw, token);

        if (existing is null)
        {
            dbContext.LlmDetections.Add(new LlmDetection
            {
                GameId = model.GameId,
                ParticipationId = model.ParticipationId,
                ChallengeId = model.ChallengeId,
                Model = raw,
                Category = category,
                Hits = 1,
                FirstSeenUtc = now,
                LastSeenUtc = now
            });
        }
        else
        {
            existing.Hits += 1;
            existing.LastSeenUtc = now;
            existing.Category = category;
        }

        await dbContext.SaveChangesAsync(token);

        logger.SystemLog(
            $"检测到 AI/Agent 使用嫌疑：队伍 {model.TeamName ?? model.ParticipationId.ToString()} " +
            $"题目 {model.ChallengeTitle ?? model.ChallengeId.ToString()} 自报模型 {raw}（{category}）",
            TaskStatus.Success, LogLevel.Warning);

        return Ok();
    }

    /// <summary>
    /// 某场比赛的 AI 使用嫌疑列表（监考 / 出题人 / 学校负责人可见）
    /// </summary>
    [HttpGet("Games/{gameId:int}")]
    [RequireMonitorOrReviewer]
    [ProducesResponseType(typeof(LlmDetectionListModel), StatusCodes.Status200OK)]
    public async Task<IActionResult> List(int gameId, CancellationToken token)
    {
        var rows = await dbContext.LlmDetections.AsNoTracking()
            .Where(d => d.GameId == gameId)
            .Include(d => d.Participation).ThenInclude(p => p.Team)
            .Include(d => d.Participation).ThenInclude(p => p.Division)
            .Include(d => d.Participation).ThenInclude(p => p.Members).ThenInclude(m => m.User)
            .Include(d => d.Challenge)
            .OrderByDescending(d => d.LastSeenUtc)
            .ToListAsync(token);

        var items = rows.Select(d => new LlmDetectionItemModel
        {
            Id = d.Id,
            TeamId = d.Participation.TeamId,
            TeamName = d.Participation.Team.Name,
            School = string.Join("、", d.Participation.Members
                .Select(m => m.User.School)
                .Where(s => !string.IsNullOrWhiteSpace(s))
                .Distinct()
                .OrderBy(s => s)),
            Members = FormatMembers(d.Participation),
            Division = d.Participation.Division?.Name,
            ChallengeTitle = d.Challenge?.Title ?? string.Empty,
            Category = d.Challenge?.Category.ToString() ?? string.Empty,
            Model = d.Model,
            ModelCategory = d.Category,
            Hits = d.Hits,
            FirstSeenUtc = d.FirstSeenUtc,
            LastSeenUtc = d.LastSeenUtc
        }).ToList();

        return Ok(new LlmDetectionListModel { Items = items });
    }

    /// <summary>
    /// 把队伍成员格式化为「姓名(学号)」列表，便于学籍审核
    /// </summary>
    private static string? FormatMembers(Participation participation)
    {
        var members = participation.Members
            .Select(m => m.User)
            .Where(u => u is not null)
            .Select(u =>
            {
                var name = string.IsNullOrWhiteSpace(u.RealName) ? u.UserName : u.RealName;
                return string.IsNullOrWhiteSpace(u.StdNumber) ? name : $"{name}({u.StdNumber})";
            })
            .Distinct()
            .OrderBy(x => x)
            .ToArray();

        return members.Length == 0 ? null : string.Join("、", members);
    }

    /// <summary>
    /// 按 X-Llm-Id 归类模型
    /// </summary>
    private static string Classify(string raw)
    {
        var value = raw.ToLowerInvariant();

        if (value.Contains("gpt")) return "gpt";
        if (value.Contains("claude")) return "claude";
        if (value.Contains("glm")) return "glm";
        if (value.Contains("deepseek")) return "deepseek";
        if (value.Contains("kimi")) return "kimi";
        if (value.Contains("gemini")) return "gemini";

        return "unknown";
    }
}
