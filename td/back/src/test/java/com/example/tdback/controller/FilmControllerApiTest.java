package com.example.tdback.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional // chaque test est annulé à la fin : la base n'est pas polluée
class FilmControllerApiTest {

    @Autowired
    private MockMvc mockMvc;

    // Test 1 : GET /films doit répondre 200 avec une liste JSON
    @Test
    void getFilms_renvoie200EtUneListe() throws Exception {
        mockMvc.perform(get("/films"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$").isArray());
    }

    // Test 2 : POST /films sans titre doit être refusé (400)
    @Test
    void postFilm_sansTitre_renvoie400() throws Exception {
        String filmSansTitre = """
            {
              "realisateur": "Test",
              "dateSortie": "2020-01-01",
              "genre": "ACTION"
            }
            """;

        mockMvc.perform(post("/films")
                   .contentType(MediaType.APPLICATION_JSON)
                   .content(filmSansTitre))
               .andExpect(status().isBadRequest());
    }
}