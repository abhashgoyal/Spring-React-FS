package com.linkedin.user.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class UserRegistrationDTO {
    @NotBlank(message = "Please provide a valid firstName")
    @Pattern(regexp = "^[A-Z][a-zA-Z]*$", message = "Please provide a valid firstName")
    @Size(min = 1, max = 50, message = "Please provide a valid firstName")
    private String firstName;

    @NotBlank(message = "Please provide a valid lastName")
    @Pattern(regexp = "^[A-Z][a-zA-Z]*$", message = "Please provide a valid lastName")
    @Size(min = 1, max = 50, message = "Please provide a valid lastName")
    private String lastName;

    @NotBlank(message = "Please provide a valid email")
    @Email(regexp = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.(com|org|in)$", 
           message = "Please provide a valid email")
    private String email;

    @NotBlank(message = "Please provide a valid password")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,16}$",
             message = "Password must contain lowercase, uppercase, digit, special character and be 8-16 characters")
    private String password;

    @NotBlank(message = "Please provide a valid confirmPassword")
    private String confirmPassword;
}

