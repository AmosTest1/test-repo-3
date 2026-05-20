package com.example;

import java.io.*;
import java.sql.*;
import java.net.*;
import javax.xml.parsers.*;
import org.xml.sax.InputSource;

public class App {
    // Hardcoded credentials
    private static final String DB_URL = "jdbc:mysql://prod-server:3306/mydb";
    private static final String DB_USER = "admin";
    private static final String DB_PASS = "Welcome123!";

    public static void main(String[] args) throws Exception {
        System.out.println("Hello from test-repo-3 Java app!");

        if (args.length > 0) {
            // SQL injection
            Connection conn = DriverManager.getConnection(DB_URL, DB_USER, DB_PASS);
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM users WHERE name = '" + args[0] + "'");
            while (rs.next()) {
                System.out.println(rs.getString(1));
            }
        }
    }

    // XXE vulnerability
    public static void parseXml(String xml) throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        DocumentBuilder builder = factory.newDocumentBuilder();
        builder.parse(new InputSource(new StringReader(xml)));
    }

    // SSRF vulnerability
    public static String fetchUrl(String userUrl) throws Exception {
        URL url = new URL(userUrl);
        BufferedReader reader = new BufferedReader(new InputStreamReader(url.openStream()));
        StringBuilder result = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) {
            result.append(line);
        }
        return result.toString();
    }

    // Insecure random
    public static String generateToken() {
        java.util.Random random = new java.util.Random();
        StringBuilder token = new StringBuilder();
        for (int i = 0; i < 32; i++) {
            token.append((char) ('a' + random.nextInt(26)));
        }
        return token.toString();
    }
}
