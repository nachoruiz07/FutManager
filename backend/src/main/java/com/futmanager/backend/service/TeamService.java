package com.futmanager.backend.service;

import com.futmanager.backend.dto.TeamDTO;
import com.futmanager.backend.entity.Team;
import com.futmanager.backend.mapper.TeamMapper;
import com.futmanager.backend.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final TeamMapper teamMapper;

    public List<TeamDTO> findAll() {
        return teamRepository.findAll().stream()
                .map(teamMapper::toDto)
                .collect(Collectors.toList());
    }

    public TeamDTO findById(Long id) {
        return teamRepository.findById(id)
                .map(teamMapper::toDto)
                .orElseThrow(() -> new RuntimeException("Team not found"));
    }

    @Transactional
    public TeamDTO create(TeamDTO teamDTO) {
        Team team = teamMapper.toEntity(teamDTO);
        Team saved = teamRepository.save(team);
        return teamMapper.toDto(saved);
    }

    @Transactional
    public TeamDTO update(Long id, TeamDTO teamDTO) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Team not found"));
        team.setName(teamDTO.getName());
        team.setLeague(teamDTO.getLeague());
        Team updated = teamRepository.save(team);
        return teamMapper.toDto(updated);
    }

    @Transactional
    public void delete(Long id) {
        teamRepository.deleteById(id);
    }
}
