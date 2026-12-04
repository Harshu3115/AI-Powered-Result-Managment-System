package com.srms.service;

import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

public interface CloudinaryService {

    Map<String, Object> uploadImage(
            MultipartFile file, String folder);

    void deleteImage(String publicId);

    byte[] getImage(String publicId);
}