package com.srms.dto.response;

public record ProfileImageData(
        byte[] image,
        String contentType) {
}