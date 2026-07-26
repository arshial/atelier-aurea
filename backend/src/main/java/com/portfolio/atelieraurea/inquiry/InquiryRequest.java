package com.portfolio.atelieraurea.inquiry;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record InquiryRequest(
    @NotBlank String name,
    @NotBlank @Email String email,
    String phone,
    @NotBlank String message) {
}
