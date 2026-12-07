package com.realestate.service;

import com.realestate.entity.Property;
import com.realestate.repository.PropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PropertyService {

    @Autowired
    PropertyRepository propertyRepository;

    public Property save(Property property){
        return propertyRepository.save(property);
    }

    public List<Property> getAll(){
        return propertyRepository.findAll();
    }

    public Property getById(Long id){
        return propertyRepository.findById(id).orElse(null);
    }

    public Property update(Property property){
        return propertyRepository.save(property);
    }

    public void delete(Long id){
        propertyRepository.deleteById(id);
    }

}