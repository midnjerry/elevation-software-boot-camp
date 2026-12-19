package net.elevationsoftware.bootcamp.backend.repositories;

import net.elevationsoftware.bootcamp.backend.models.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}
