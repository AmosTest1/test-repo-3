package main

import (
"database/sql"
"fmt"
"html/template"
"net/http"
"os"
"os/exec"

_ "github.com/go-sql-driver/mysql"
)

// Hardcoded credentials
const (
dbUser     = "admin"
dbPassword = "GoSecretPass789!"
dbHost     = "production-db:3306"
apiKey     = "EXAMPLE_AWS_KEY_NOT_REAL"
)

func main() {
http.HandleFunc("/ping", pingHandler)
http.HandleFunc("/query", queryHandler)
http.HandleFunc("/read", fileHandler)
http.HandleFunc("/render", templateHandler)
fmt.Println("Server starting on :8080")
http.ListenAndServe(":8080", nil)
}

// Command injection
func pingHandler(w http.ResponseWriter, r *http.Request) {
host := r.URL.Query().Get("host")
cmd := exec.Command("sh", "-c", "ping -c 1 "+host)
output, _ := cmd.CombinedOutput()
w.Write(output)
}

// SQL injection
func queryHandler(w http.ResponseWriter, r *http.Request) {
id := r.URL.Query().Get("id")
db, _ := sql.Open("mysql", dbUser+":"+dbPassword+"@tcp("+dbHost+")/mydb")
rows, _ := db.Query("SELECT * FROM users WHERE id = " + id)
defer rows.Close()
fmt.Fprintf(w, "Query executed for id: %s", id)
}

// Path traversal
func fileHandler(w http.ResponseWriter, r *http.Request) {
filename := r.URL.Query().Get("file")
data, err := os.ReadFile("/data/" + filename)
if err != nil {
http.Error(w, "File not found", 404)
return
}
w.Write(data)
}

// Template injection
func templateHandler(w http.ResponseWriter, r *http.Request) {
name := r.URL.Query().Get("name")
tmpl, _ := template.New("page").Parse("<h1>Hello " + name + "</h1>")
tmpl.Execute(w, nil)
}

