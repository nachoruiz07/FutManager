package com.futmanager.backend.controller;

import com.futmanager.backend.dto.TestResultDTO;
import com.futmanager.backend.service.TestDiagnosticService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.sql.DataSource;
import java.sql.Connection;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
@RequiredArgsConstructor
public class HealthController {

    private final DataSource dataSource;
    private final TestDiagnosticService testDiagnosticService;

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        Map<String, Object> status = new HashMap<>();
        status.put("backend", true);
        status.put("api", true);
        status.put("timestamp", LocalDateTime.now().toString());
        
        try (Connection conn = dataSource.getConnection()) {
            if (conn.isValid(2)) {
                status.put("database", true);
            } else {
                status.put("database", false);
            }
        } catch (Exception e) {
            status.put("database", false);
        }
        
        return ResponseEntity.ok(status);
    }

    @GetMapping("/diagnostic/tests")
    public ResponseEntity<List<TestResultDTO>> getDiagnosticTests() {
        return ResponseEntity.ok(testDiagnosticService.getUnitTestResults());
    }
}
