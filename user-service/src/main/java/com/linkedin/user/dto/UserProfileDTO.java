package com.linkedin.user.dto;

import lombok.Data;

@Data
public class UserProfileDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String headline;
    private String jobTitle;
    private String location;
    private String summary;
    private String profilePhotoUrl;
    private String education;
    private Boolean profileSetupComplete;
}

