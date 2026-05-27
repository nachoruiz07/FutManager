package com.futmanager.backend.service;

import com.futmanager.backend.dto.PlayerDTO;
import com.futmanager.backend.entity.Player;
import com.futmanager.backend.entity.Team;
import com.futmanager.backend.mapper.PlayerMapper;
import com.futmanager.backend.repository.PlayerRepository;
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
class PlayerServiceTest {

    @Mock
    private PlayerRepository playerRepository;

    @Mock
    private TeamRepository teamRepository;

    @Mock
    private PlayerMapper playerMapper;

    @InjectMocks
    private PlayerService playerService;

    private Player player;
    private PlayerDTO playerDTO;
    private Team team;

    @BeforeEach
    void setUp() {
        team = Team.builder().id(1L).name("Real Madrid").league("La Liga").build();
        player = Player.builder().id(1L).name("Vini Jr").position("LW").rating(90).team(team).build();
        playerDTO = PlayerDTO.builder().id(1L).name("Vini Jr").position("LW").rating(90).teamId(1L).build();
    }

    @Test
    void findAll_ShouldReturnPlayerList() {
        when(playerRepository.findAll()).thenReturn(List.of(player));
        when(playerMapper.toDto(player)).thenReturn(playerDTO);

        List<PlayerDTO> result = playerService.findAll();

        assertEquals(1, result.size());
        assertEquals("Vini Jr", result.get(0).getName());
        verify(playerRepository, times(1)).findAll();
    }

    @Test
    void findById_ShouldReturnPlayer() {
        when(playerRepository.findById(1L)).thenReturn(Optional.of(player));
        when(playerMapper.toDto(player)).thenReturn(playerDTO);

        PlayerDTO result = playerService.findById(1L);

        assertNotNull(result);
        assertEquals("Vini Jr", result.getName());
    }

    @Test
    void create_ShouldCreateAndReturnPlayerDTO() {
        when(playerMapper.toEntity(playerDTO)).thenReturn(player);
        when(teamRepository.findById(1L)).thenReturn(Optional.of(team));
        when(playerRepository.save(player)).thenReturn(player);
        when(playerMapper.toDto(player)).thenReturn(playerDTO);

        PlayerDTO result = playerService.create(playerDTO);

        assertNotNull(result);
        assertEquals("Vini Jr", result.getName());
        verify(teamRepository, times(1)).findById(1L);
        verify(playerRepository, times(1)).save(player);
    }

    @Test
    void update_ShouldUpdateAndReturnPlayerDTO() {
        when(playerRepository.findById(1L)).thenReturn(Optional.of(player));
        when(teamRepository.findById(1L)).thenReturn(Optional.of(team));
        when(playerRepository.save(any(Player.class))).thenReturn(player);
        when(playerMapper.toDto(player)).thenReturn(playerDTO);

        PlayerDTO result = playerService.update(1L, playerDTO);

        assertNotNull(result);
        verify(playerRepository, times(1)).findById(1L);
        verify(playerRepository, times(1)).save(player);
    }

    @Test
    void delete_ShouldDeletePlayer() {
        doNothing().when(playerRepository).deleteById(1L);

        playerService.delete(1L);

        verify(playerRepository, times(1)).deleteById(1L);
    }
}
