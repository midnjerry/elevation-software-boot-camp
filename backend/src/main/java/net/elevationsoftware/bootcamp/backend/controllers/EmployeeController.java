package net.elevationsoftware.bootcamp.backend.controllers;

import net.elevationsoftware.bootcamp.backend.models.Employee;
import net.elevationsoftware.bootcamp.backend.services.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class EmployeeController {

    @Autowired
    EmployeeService employeeService;

    @GetMapping("/api/employees")
    public ResponseEntity<List<Employee>> getEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

//    @GetMapping("/api/employees/{id}")
//    public ResponseEntity<Employee> getEmployeeById(@PathParam("id") Long id){
//        return ResponseEntity.ok(employeeService.getById(id));
//    }
}

