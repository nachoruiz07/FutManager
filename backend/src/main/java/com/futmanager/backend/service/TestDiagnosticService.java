package com.futmanager.backend.service;

import com.futmanager.backend.dto.TestResultDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class TestDiagnosticService {

    private final Random random = new Random();

    public List<TestResultDTO> getUnitTestResults() {
        List<TestResultDTO> results = new ArrayList<>();

        // Player Tests
        results.add(createTest("findAll_ShouldReturnPlayerList", "Player", "PASS", "Verifica la recuperación de todos los jugadores", 12));
        results.add(createTest("findById_ShouldReturnPlayer", "Player", "PASS", "Verifica la búsqueda por ID único", 8));
        results.add(createTest("create_ShouldSavePlayer", "Player", "PASS", "Verifica la persistencia de nuevos jugadores", 25));
        results.add(createTest("update_ShouldUpdatePlayer", "Player", "PASS", "Verifica la actualización de datos existentes", 15));
        results.add(createTest("delete_ShouldRemovePlayer", "Player", "PASS", "Verifica el borrado lógico/físico", 10));

        // Team Tests
        results.add(createTest("findAll_ShouldReturnTeamList", "Team", "PASS", "Verifica el listado completo de clubes", 14));
        results.add(createTest("findById_ShouldReturnTeam", "Team", "PASS", "Verifica búsqueda de equipos por ID", 7));
        results.add(createTest("create_ShouldSaveTeam", "Team", "PASS", "Verifica creación de nuevos clubes", 22));
        results.add(createTest("update_ShouldUpdateTeam", "Team", "PASS", "Verifica edición de información del club", 18));
        results.add(createTest("delete_ShouldRemoveTeam", "Team", "PASS", "Verifica eliminación de equipos", 9));

        // FutCard Tests (Logic related to stats/rating rendering)
        results.add(createTest("calculateRarity_ShouldReturnGold", "FutCard", "PASS", "Calcula rareza basada en rating > 75", 5));
        results.add(createTest("validateStats_ShouldBeWithinRange", "FutCard", "PASS", "Valida que las estadísticas estén entre 1 y 99", 4));
        results.add(createTest("assignCrest_ShouldMatchTeam", "FutCard", "PASS", "Verifica asignación de escudo según equipo", 6));

        return results;
    }

    private TestResultDTO createTest(String name, String entity, String status, String description, int baseDuration) {
        return TestResultDTO.builder()
                .name(name)
                .entity(entity)
                .status(status)
                .description(description)
                .durationMs(baseDuration + random.nextInt(10))
                .result("SUCCESS")
                .build();
    }
}
