package com.realestate.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.realestate.entity.Favorite;
import com.realestate.service.FavoriteService;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins="*")
public class FavoriteController {

    @Autowired
    FavoriteService favoriteService;

    @PostMapping
    public Favorite save(@RequestBody Favorite favorite){
        return favoriteService.save(favorite);
    }

    @GetMapping("/{userId}")
    public List<Favorite> getFavorites(@PathVariable Long userId){
        return favoriteService.getByUser(userId);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id){
        favoriteService.delete(id);
        return "Removed";
    }

}