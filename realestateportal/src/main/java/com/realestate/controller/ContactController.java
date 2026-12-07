package com.realestate.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.realestate.entity.Contact;
import com.realestate.service.ContactService;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins="*")
public class ContactController {

    @Autowired
    ContactService contactService;

    @PostMapping
    public Contact save(@RequestBody Contact contact){
        return contactService.save(contact);
    }

    @GetMapping
    public List<Contact> getAll(){
        return contactService.getAll();
    }

}