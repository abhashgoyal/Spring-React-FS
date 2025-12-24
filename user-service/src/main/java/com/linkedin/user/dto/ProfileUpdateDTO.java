package com.linkedin.user.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ProfileUpdateDTO {
    @Pattern(regexp = "^[A-Z][a-zA-Z]*$", message = "Please provide a valid firstName")
    @Size(min = 1, max = 50, message = "Please provide a valid firstName")
    private String firstName;

    @Pattern(regexp = "^[A-Z][a-zA-Z]*$", message = "Please provide a valid lastName")
    @Size(min = 1, max = 50, message = "Please provide a valid lastName")
    private String lastName;

    private String headline;
    private String jobTitle;
    private String location;
    private String summary;
    private String profilePhotoUrl;
    private String education;
}

