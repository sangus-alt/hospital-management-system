package com.hospital.hospital_management_system;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

@Import(TestcontainersConfiguration.class)
@SpringBootTest
class HospitalManagementSystemApplicationTests {

	@Test
	void contextLoads() {
	}

}
