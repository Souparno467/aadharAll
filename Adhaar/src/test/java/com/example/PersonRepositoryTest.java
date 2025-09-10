package com.example;

import com.example.entity.Aadhar;
import com.example.entity.Person;
import com.example.repository.PersonRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.annotation.Rollback;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@Rollback(false)
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
public class PersonRepositoryTest {

    @Autowired
    private PersonRepository personRepository;

    @Test
    void testSaveAndFindPersonBidirectional() {

        Person person = new Person(null, "Ravi", 25, null);
        Aadhar aadhar = new Aadhar(null, "123456789012", "Delhi", person);
        person.setAadhar(aadhar);
        aadhar.setPerson(person);


        Person saved = personRepository.save(person);
        Optional<Person> found = personRepository.findByAadharNumber("123456789012");


        assertThat(found).isPresent();
        assertThat(found.get().getName()).isEqualTo("Ravi");
        assertThat(found.get().getAadhar().getAddress()).isEqualTo("Delhi");
        assertThat(found.get().getAadhar().getPerson().getName()).isEqualTo("Ravi"); // Bidirectional check
    }
}
