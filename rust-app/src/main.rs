use std::process::Command;
use std::fs;
use std::io::{self, Read};

fn main() {
    println!("Hello from test-repo-3 Rust app!");
    
    // Example of unsafe code block
    let user_input = get_user_input();
    
    // Command injection via user input
    execute_command(&user_input);
    
    // Path traversal
    read_file(&user_input);
}

fn get_user_input() -> String {
    let mut input = String::new();
    io::stdin().read_line(&mut input).expect("Failed to read");
    input.trim().to_string()
}

// Potential command injection
fn execute_command(input: &str) {
    let output = Command::new("sh")
        .arg("-c")
        .arg(format!("echo {}", input))
        .output()
        .expect("Failed to execute");
    println!("{}", String::from_utf8_lossy(&output.stdout));
}

// Path traversal vulnerability
fn read_file(filename: &str) {
    let path = format!("/data/{}", filename);
    match fs::read_to_string(&path) {
        Ok(content) => println!("{}", content),
        Err(e) => eprintln!("Error: {}", e),
    }
}

// Unsafe memory operations
fn unsafe_operations() {
    unsafe {
        let x: *const i32 = std::ptr::null();
        // Null pointer dereference risk
        let _val = *x;
    }
}

// Hardcoded secret
const API_KEY: &str = "rust-secret-key-12345-never-commit";
const DB_CONN: &str = "postgresql://admin:password123@prod-db:5432/mydb";
