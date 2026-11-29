package org.example.diaport.dto.response;

public class LoginResponse {

    private Integer id;
    private String username;
    private String token;

    public LoginResponse(Integer id, String username, String token) {
        this.id = id;
        this.username = username;
        this.token = token;
    }

    public Integer getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getToken() {
        return token;
    }
}

