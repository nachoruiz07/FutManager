package com.futmanager.backend.service;

import com.futmanager.backend.dto.TeamDTO;
import com.futmanager.backend.entity.Team;
import com.futmanager.backend.mapper.TeamMapper;
import com.futmanager.backend.repository.TeamRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TeamServiceTest {

    @Mock
    private TeamRepository teamRepository;

    @Mock
    private TeamMapper teamMapper;

    @InjectMocks
    private TeamService teamService;

    private Team team;
    private TeamDTO teamDTO;

    @BeforeEach
    void setUp() {
        team = Team.builder().id(1L).name("Real Madrid").league("La Liga").build();
        teamDTO = TeamDTO.builder().id(1L).name("Real Madrid").league("La Liga").build();
    }

    @Test
    void findAll_ShouldReturnTeamList() {
        when(teamRepository.findAll()).thenReturn(List.of(team));
        when(teamMapper.toDto(team)).thenReturn(teamDTO);

        List<TeamDTO> result = teamService.findAll();

        assertEquals(1, result.size());
        assertEquals("Real Madrid", result.get(0).getName());
        verify(teamRepository, times(1)).findAll();
    }

    @Test
    void findById_ShouldReturnTeam() {
        when(teamRepository.findById(1L)).thenReturn(Optional.of(team));
        when(teamMapper.toDto(team)).thenReturn(teamDTO);

        TeamDTO result = teamService.findById(1L);

        assertNotNull(result);
        assertEquals("Real Madrid", result.getName());
    }

    @Test
    void create_ShouldCreateAndReturnTeamDTO() {
        when(teamMapper.toEntity(teamDTO)).thenReturn(team);
        when(teamRepository.save(team)).thenReturn(team);
        when(teamMapper.toDto(team)).thenReturn(teamDTO);

        TeamDTO result = teamService.create(teamDTO);

        assertNotNull(result);
        assertEquals("Real Madrid", result.getName());
        verify(teamRepository, times(1)).save(team);
    }

    @Test
    void update_ShouldUpdateAndReturnTeamDTO() {
        when(teamRepository.findById(1L)).thenReturn(Optional.of(team));
        when(teamRepository.save(any(Team.class))).thenReturn(team);
        when(teamMapper.toDto(team)).thenReturn(teamDTO);

        TeamDTO result = teamService.update(1L, teamDTO);

        assertNotNull(result);
        verify(teamRepository, times(1)).findById(1L);
        verify(teamRepository, times(1)).save(team);
    }

    @Test
    void delete_ShouldDeleteTeam() {
        doNothing().when(teamRepository).deleteById(1L);

        teamService.delete(1L);

        verify(teamRepository, times(1)).deleteById(1L);
    }
}
