package com.realestate.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.realestate.entity.Favorite;
import com.realestate.repository.FavoriteRepository;

@Service
public class FavoriteService {

    @Autowired
    FavoriteRepository favoriteRepository;

    public Favorite save(Favorite favorite){
        return favoriteRepository.save(favorite);
    }

    public List<Favorite> getByUser(Long userId){
        return favoriteRepository.findByUserId(userId);
    }

    public void delete(Long id){
        favoriteRepository.deleteById(id);
    }

}