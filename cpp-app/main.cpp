#include <iostream>
#include <cstring>
#include <cstdlib>
#include <fstream>
#include <string>

// Hardcoded credentials
const char* DB_PASSWORD = "cpp_secret_pass_789!";
const char* API_KEY = "EXAMPLE_AWS_KEY_NOT_REAL";

// Buffer overflow vulnerability
void processInput(const char* input) {
    char buffer[64];
    strcpy(buffer, input);  // No bounds checking
    std::cout << "Processed: " << buffer << std::endl;
}

// Format string vulnerability
void logMessage(const char* userInput) {
    printf(userInput);  // Format string vulnerability
    printf("\n");
}

// Integer overflow
int calculateSize(int width, int height) {
    return width * height;  // No overflow check
}

// Use after free pattern
void dangerousMemory() {
    int* ptr = new int(42);
    delete ptr;
    // Use after free
    std::cout << *ptr << std::endl;
}

// Command injection
void pingHost(const std::string& host) {
    std::string cmd = "ping -c 1 " + host;
    system(cmd.c_str());
}

// Path traversal
void readFile(const std::string& filename) {
    std::string path = "/data/" + filename;
    std::ifstream file(path);
    if (file.is_open()) {
        std::string content((std::istreambuf_iterator<char>(file)),
                            std::istreambuf_iterator<char>());
        std::cout << content << std::endl;
    }
}

int main(int argc, char* argv[]) {
    std::cout << "Hello from test-repo-3 C++ app!" << std::endl;

    if (argc > 1) {
        processInput(argv[1]);
        logMessage(argv[1]);
        pingHost(argv[1]);
        readFile(argv[1]);
    }

    return 0;
}

