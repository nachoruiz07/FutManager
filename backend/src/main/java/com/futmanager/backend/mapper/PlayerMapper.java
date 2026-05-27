package com.futmanager.backend.mapper;

import com.futmanager.backend.dto.PlayerDTO;
import com.futmanager.backend.entity.Player;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface PlayerMapper {
    
    @Mapping(source = "team.id", target = "teamId")
    @Mapping(source = "team.name", target = "teamName")
    PlayerDTO toDto(Player player);

    @Mapping(source = "teamId", target = "team.id")
    Player toEntity(PlayerDTO playerDTO);
}
