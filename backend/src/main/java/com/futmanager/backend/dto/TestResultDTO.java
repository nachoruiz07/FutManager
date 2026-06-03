package com.futmanager.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TestResultDTO {
    private String name;
    private String entity;
    private String status; // PASS, FAIL
    private String description;
    private Integer durationMs;
    private String result; // SUCCESS, ERROR
}
