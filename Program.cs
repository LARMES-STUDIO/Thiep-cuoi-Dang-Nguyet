using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);

// Cho phép CORS để Live Server (Port 5500) gọi được API của .NET (Port 5089)
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors();
app.UseDefaultFiles();
app.UseStaticFiles();

// Đường dẫn lưu file rsvp-list.json
string GetDataFilePath()
{
    var dataDir = Path.Combine(app.Environment.WebRootPath, "data");
    if (!Directory.Exists(dataDir))
    {
        Directory.CreateDirectory(dataDir);
    }
    return Path.Combine(dataDir, "rsvp-list.json");
}

// 1. API Ghi nhận lời chúc & xác nhận RSVP từ khách
app.MapPost("/api/rsvp", async (HttpContext context) =>
{
    try
    {
        using var reader = new StreamReader(context.Request.Body);
        var jsonString = await reader.ReadToEndAsync();
        if (string.IsNullOrWhiteSpace(jsonString))
        {
            return Results.BadRequest(new { success = false, message = "Dữ liệu rỗng" });
        }

        var filePath = GetDataFilePath();
        List<Dictionary<string, object>> rsvpList = new();

        if (File.Exists(filePath))
        {
            var existingContent = await File.ReadAllTextAsync(filePath);
            if (!string.IsNullOrWhiteSpace(existingContent))
            {
                rsvpList = JsonSerializer.Deserialize<List<Dictionary<string, object>>>(existingContent) ?? new();
            }
        }

        using var doc = JsonDocument.Parse(jsonString);
        var dict = JsonSerializer.Deserialize<Dictionary<string, object>>(jsonString);
        if (dict != null)
        {
            rsvpList.Insert(0, dict); // Đưa lời chúc mới nhất lên đầu
            var updatedJson = JsonSerializer.Serialize(rsvpList, new JsonSerializerOptions { WriteIndented = true });
            await File.WriteAllTextAsync(filePath, updatedJson);
        }

        return Results.Ok(new { success = true, message = "Đã gửi lời chúc thành công!" });
    }
    catch (Exception ex)
    {
        return Results.Problem(detail: ex.Message, statusCode: 500);
    }
});

// 2. API Lấy danh sách RSVP cho trang Admin xem
app.MapGet("/api/rsvp", async () =>
{
    var filePath = GetDataFilePath();
    if (!File.Exists(filePath))
    {
        return Results.Ok(Array.Empty<object>());
    }

    var content = await File.ReadAllTextAsync(filePath);
    if (string.IsNullOrWhiteSpace(content))
    {
        return Results.Ok(Array.Empty<object>());
    }

    var list = JsonSerializer.Deserialize<List<object>>(content);
    return Results.Ok(list ?? new List<object>());
});

app.Run();
