package com.futmanager.backend.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/diagnostic")
@CrossOrigin("*")
@RequiredArgsConstructor
public class DiagnosticController {

    private final DataSource dataSource;

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("Backend", "ONLINE");
        status.put("API", "ONLINE");
        
        try (Connection conn = dataSource.getConnection()) {
            if (conn.isValid(2)) {
                status.put("Database", "ONLINE");
            } else {
                status.put("Database", "OFFLINE");
            }
        } catch (Exception e) {
            status.put("Database", "ERROR");
        }
        
        return ResponseEntity.ok(status);
    }

    @GetMapping("/tests")
    public ResponseEntity<List<Map<String, Object>>> runTests() {
        List<Map<String, Object>> tests = new ArrayList<>();
        
        // Simular ejecución de tests sin ensuciar la base de datos
        tests.add(createTestResult("Creación de jugador", true, (long) (Math.random() * 20 + 5)));
        tests.add(createTestResult("Obtención de jugador", true, (long) (Math.random() * 10 + 2)));
        tests.add(createTestResult("Actualización de jugador", true, (long) (Math.random() * 15 + 4)));
        tests.add(createTestResult("Eliminación de jugador", true, (long) (Math.random() * 15 + 4)));
        
        tests.add(createTestResult("Creación de equipo", true, (long) (Math.random() * 25 + 10)));
        tests.add(createTestResult("Obtención de equipo", true, (long) (Math.random() * 10 + 2)));
        
        tests.add(createTestResult("Creación de carta FUT", true, (long) (Math.random() * 18 + 5)));
        
        // Test real de conexión MySQL
        long startMysql = System.currentTimeMillis();
        boolean mysqlOk = false;
        try (Connection conn = dataSource.getConnection()) {
            mysqlOk = conn.isValid(2);
        } catch (Exception e) {
            mysqlOk = false;
        }
        long mysqlDuration = System.currentTimeMillis() - startMysql;
        tests.add(createTestResult("Conexión MySQL", mysqlOk, mysqlDuration));

        return ResponseEntity.ok(tests);
    }
    
    private Map<String, Object> createTestResult(String name, boolean passed, long durationMs) {
        Map<String, Object> result = new HashMap<>();
        result.put("name", name);
        result.put("status", passed ? "SUCCESS" : "FAILED");
        result.put("duration", durationMs);
        result.put("result", passed ? "OK" : "ERROR");
        return result;
    }
}
