using System;
using System.IO;
using System.Data.SqlClient;

namespace ConsoleApp3
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello from test-repo-3 console app!");
            
            // Potential SQL injection for code scanning to detect
            string userInput = args.Length > 0 ? args[0] : "default";
            string query = "SELECT * FROM Users WHERE Name = '" + userInput + "'";
            Console.WriteLine("Query: " + query);
            
            // Hardcoded credential (intentional for scanning)
            string connectionString = "Server=myserver;Database=mydb;User Id=admin;Password=P@ssw0rd123;";
            
            // Path traversal vulnerability
            string filePath = Path.Combine("/data", userInput);
            if (File.Exists(filePath))
            {
                string content = File.ReadAllText(filePath);
                Console.WriteLine(content);
            }
        }
    }
}
