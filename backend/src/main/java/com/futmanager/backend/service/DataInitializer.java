package com.futmanager.backend.service;

import com.futmanager.backend.entity.Player;
import com.futmanager.backend.entity.Team;
import com.futmanager.backend.repository.PlayerRepository;
import com.futmanager.backend.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final TeamRepository teamRepository;
    private final PlayerRepository playerRepository;

    @Override
    @Transactional
    public void run(String... args) {
        if (teamRepository.count() == 0) {
            initData();
        }
    }

    private void initData() {
        // --- TEAMS ---
        Team madrid = createTeam("Real Madrid", "La Liga");
        Team barca = createTeam("FC Barcelona", "La Liga");
        Team city = createTeam("Manchester City", "Premier League");
        Team bayern = createTeam("Bayern Munich", "Bundesliga");
        Team psg = createTeam("PSG", "Ligue 1");

        // --- PLAYERS & FUT CARDS ---
        
        // Real Madrid
        createPlayer("Vinicius Jr", "LW", 90, madrid, 95, 82, 81, 91, 34, 69);
        createPlayer("Jude Bellingham", "CAM", 88, madrid, 82, 85, 83, 88, 78, 82);
        createPlayer("Courtois", "GK", 90, madrid, 85, 89, 76, 93, 46, 90);
        createPlayer("Dani Carvajal", "RB", 84, madrid, 82, 54, 78, 80, 81, 80);

        // Barcelona
        createPlayer("Pedri", "CM", 86, barca, 78, 70, 88, 88, 73, 65);
        createPlayer("Gavi", "CM", 83, barca, 80, 72, 79, 83, 70, 74);
        createPlayer("Lewandowski", "ST", 90, barca, 75, 91, 80, 87, 44, 83);

        // Manchester City
        createPlayer("Haaland", "ST", 91, city, 89, 93, 66, 80, 45, 88);
        createPlayer("Rodri", "CDM", 89, city, 58, 73, 86, 80, 87, 85);
        createPlayer("Phil Foden", "RW", 88, city, 86, 85, 86, 90, 56, 62);

        // PSG
        createPlayer("Ousmane Dembélé", "RW", 86, psg, 93, 77, 84, 90, 36, 56);
        createPlayer("Donnarumma", "GK", 87, psg, 89, 84, 76, 90, 52, 85);

        // Bayern
        createPlayer("Jamal Musiala", "CAM", 86, bayern, 85, 81, 84, 91, 63, 63);
        createPlayer("Harry Kane", "ST", 90, bayern, 69, 93, 84, 83, 49, 83);
    }

    private Team createTeam(String name, String league) {
        return teamRepository.save(Team.builder()
                .name(name)
                .league(league)
                .build());
    }

    private void createPlayer(String name, String pos, int rating, Team team, 
                              int pac, int sho, int pas, int dri, int def, int phy) {
        playerRepository.save(Player.builder()
                .name(name)
                .position(pos)
                .rating(rating)
                .team(team)
                .pace(pac)
                .shooting(sho)
                .passing(pas)
                .dribbling(dri)
                .defending(def)
                .physical(phy)
                .build());
    }
}
