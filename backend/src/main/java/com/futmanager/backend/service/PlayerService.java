package com.futmanager.backend.service;

import com.futmanager.backend.dto.PlayerDTO;
import com.futmanager.backend.entity.Player;
import com.futmanager.backend.entity.Team;
import com.futmanager.backend.mapper.PlayerMapper;
import com.futmanager.backend.repository.PlayerRepository;
import com.futmanager.backend.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlayerService {

    private final PlayerRepository playerRepository;
    private final TeamRepository teamRepository;
    private final PlayerMapper playerMapper;

    public List<PlayerDTO> findAll() {
        return playerRepository.findAll().stream()
                .map(playerMapper::toDto)
                .collect(Collectors.toList());
    }

    public PlayerDTO findById(Long id) {
        return playerRepository.findById(id)
                .map(playerMapper::toDto)
                .orElseThrow(() -> new RuntimeException("Player not found"));
    }

    @Transactional
    public PlayerDTO create(PlayerDTO playerDTO) {
        Player player = playerMapper.toEntity(playerDTO);
        if (playerDTO.getTeamId() != null) {
            Team team = teamRepository.findById(playerDTO.getTeamId())
                    .orElseThrow(() -> new RuntimeException("Team not found"));
            player.setTeam(team);
        }
        Player saved = playerRepository.save(player);
        return playerMapper.toDto(saved);
    }

    @Transactional
    public PlayerDTO update(Long id, PlayerDTO playerDTO) {
        Player player = playerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Player not found"));
        
        player.setName(playerDTO.getName());
        player.setPosition(playerDTO.getPosition());
        player.setRating(playerDTO.getRating());
        player.setPace(playerDTO.getPace());
        player.setShooting(playerDTO.getShooting());
        player.setPassing(playerDTO.getPassing());
        player.setDribbling(playerDTO.getDribbling());
        player.setDefending(playerDTO.getDefending());
        player.setPhysical(playerDTO.getPhysical());

        if (playerDTO.getTeamId() != null) {
            Team team = teamRepository.findById(playerDTO.getTeamId())
                    .orElseThrow(() -> new RuntimeException("Team not found"));
            player.setTeam(team);
        } else {
            player.setTeam(null);
        }

        Player updated = playerRepository.save(player);
        return playerMapper.toDto(updated);
    }

    @Transactional
    public void delete(Long id) {
        playerRepository.deleteById(id);
    }
}
