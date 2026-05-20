using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using System.Diagnostics;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Open redirect vulnerability
app.MapGet("/redirect", (HttpContext ctx) =>
{
    string url = ctx.Request.Query["url"];
    return Results.Redirect(url);
});

// Command injection vulnerability
app.MapGet("/ping", (HttpContext ctx) =>
{
    string host = ctx.Request.Query["host"];
    var process = Process.Start("cmd.exe", "/c ping " + host);
    return Results.Ok("Pinging " + host);
});

// XSS vulnerability
app.MapGet("/search", (HttpContext ctx) =>
{
    string query = ctx.Request.Query["q"];
    return Results.Content("<html><body><h1>Results for: " + query + "</h1></body></html>", "text/html");
});

// Insecure deserialization
app.MapPost("/data", async (HttpContext ctx) =>
{
    var body = await new StreamReader(ctx.Request.Body).ReadToEndAsync();
    var obj = Newtonsoft.Json.JsonConvert.DeserializeObject(body, new Newtonsoft.Json.JsonSerializerSettings
    {
        TypeNameHandling = Newtonsoft.Json.TypeNameHandling.All
    });
    return Results.Ok(obj);
});

app.Run();
