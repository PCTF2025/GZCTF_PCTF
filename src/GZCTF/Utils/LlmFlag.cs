namespace GZCTF.Utils;

/// <summary>
/// AI 诱捕用的 flag 置换规则。
///
/// 题目容器旁的诱捕代理检测到 Agent 自报（X-Llm-Id）后，会把下发的真 flag
/// 替换成「置换 flag」：长度与真 flag 完全一致（便于流式逐字节替换），
/// 只把花括号内正文的最后 6 个字符换成固定标记 a11eaf。
///
/// 平台收到这个置换 flag 时判定为正确（否则 Agent 会认为答错继续猜），
/// 同时记录一条 AI 使用嫌疑。
/// </summary>
public static class LlmFlag
{
    /// <summary>置换标记（正文末尾 6 位）</summary>
    public const string Marker = "a11eaf";

    /// <summary>
    /// 计算置换 flag；无法置换（无花括号或正文过短）返回 null
    /// </summary>
    public static string? Build(string? realFlag)
    {
        if (string.IsNullOrEmpty(realFlag))
            return null;

        var open = realFlag.IndexOf('{');
        var close = realFlag.LastIndexOf('}');

        if (open < 0 || close <= open)
            return null;

        var body = realFlag[(open + 1)..close];

        if (body.Length < Marker.Length)
            return null;

        var replaced = string.Concat(body.AsSpan(0, body.Length - Marker.Length), Marker);

        return string.Concat(realFlag.AsSpan(0, open + 1), replaced, realFlag.AsSpan(close));
    }

    /// <summary>
    /// 判断提交的答案是否为该真 flag 的置换版本
    /// </summary>
    public static bool IsSubstituted(string? realFlag, string? answer)
    {
        if (string.IsNullOrEmpty(realFlag) || string.IsNullOrEmpty(answer))
            return false;

        var fake = Build(realFlag);

        return fake is not null && string.Equals(fake, answer, StringComparison.Ordinal);
    }
}
