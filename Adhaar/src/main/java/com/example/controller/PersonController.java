package com.example.controller;

import com.example.entity.Person;
import com.example.repository.PersonRepository;
import com.example.service.PersonService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/person")
public class PersonController {

    private final PersonService personService;

    public PersonController(PersonService personService) {
        this.personService = personService;
    }
@Transactional
    @PostMapping
    public ResponseEntity<Person> createPerson(@Valid @RequestBody Person person) throws JsonProcessingException {
    System.out.println("Received person: " + person);
    System.out.println("Aadhar: " + person.getAadhar());
    ObjectMapper mapper = new ObjectMapper();
    String json = mapper.writeValueAsString(person);
    System.out.println("Serialized JSON: " + json);

    return new ResponseEntity<>(personService.save(person), HttpStatus.CREATED);
    }


    @GetMapping
    public ResponseEntity<List<Person>> getAllPersons() {
        return new ResponseEntity<>(personService.getAll(), HttpStatus.OK);
    }


    @GetMapping("/{id}")
    public ResponseEntity<Person> getPersonById(@PathVariable Long id) {
        return ResponseEntity.ok(personService.findById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePersonById(@PathVariable Long id) {
        personService.delete(id);
        return new ResponseEntity<>("Person deleted successfully", HttpStatus.OK);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Person> updatePerson(@PathVariable Long id, @Valid @RequestBody Person updatedPerson) {
        updatedPerson.setId(id);
        Person person = personService.update(updatedPerson);
        return ResponseEntity.ok(person);
    }

    @GetMapping("/aadhar/{aadharNumber}")
    public ResponseEntity<Person> getPersonByAadhar(@PathVariable String aadharNumber) {
        return ResponseEntity.ok(
                personService.findByAadharNumber(aadharNumber)
        );
    }
}
