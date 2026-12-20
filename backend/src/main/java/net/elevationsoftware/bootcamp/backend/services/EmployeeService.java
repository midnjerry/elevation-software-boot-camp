package net.elevationsoftware.bootcamp.backend.services;

import net.elevationsoftware.bootcamp.backend.models.Employee;
import net.elevationsoftware.bootcamp.backend.repositories.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
    @Autowired
    EmployeeRepository employeeRepository;

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }
}
