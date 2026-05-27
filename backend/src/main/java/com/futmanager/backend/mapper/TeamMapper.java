package com.futmanager.backend.mapper;

import com.futmanager.backend.dto.TeamDTO;
import com.futmanager.backend.entity.Team;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TeamMapper {
    TeamDTO toDto(Team team);
    Team toEntity(TeamDTO teamDTO);
}
