package com.srms.service.impl;

import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.net.URLConnection;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.srms.service.CloudinaryService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CloudinaryServiceImpl implements CloudinaryService {

    private final Cloudinary cloudinary;

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg",
            "image/png"
    );

    // ==========================================
    // UPLOAD IMAGE
    // ==========================================

    @Override
    @SuppressWarnings("unchecked")
    public Map<String, Object> uploadImage(
            MultipartFile file, String folder) {

        validateImage(file);

        try {

            return cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "folder", "srms/" + folder,
                            "resource_type", "image",
                            "type", "authenticated",
                            "unique_filename", true,
                            "overwrite", false,
                            "allowed_formats", new String[]{"jpg", "jpeg", "png"}
                    )
            );

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to upload image to Cloudinary.", e);
        }
    }

    // ==========================================
    // DELETE IMAGE
    // ==========================================

    @Override
    public void deleteImage(String publicId) {

        if (publicId == null || publicId.isBlank()) {
            return;
        }

        try {

            Map<?, ?> result = cloudinary.uploader().destroy(
                    publicId,
                    ObjectUtils.asMap(
                            "resource_type", "image",
                            "type", "authenticated",
                            "invalidate", true
                    )
            );

            String status = String.valueOf(result.get("result"));

            if (!"ok".equals(status) && !"not found".equals(status)) {
                throw new IllegalStateException(
                        "Cloudinary image deletion failed.");
            }

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to delete Cloudinary image.", e);
        }
    }

    // ==========================================
    // SECURE IMAGE RETRIEVAL
    // ==========================================

    @Override
    public byte[] getImage(String publicId) {

        if (publicId == null || publicId.isBlank()) {
            throw new IllegalArgumentException(
                    "Image public ID is required.");
        }

        try {

            String signedUrl = cloudinary.url()
                    .resourceType("image")
                    .type("authenticated")
                    .signed(true)
                    .secure(true)
                    .generate(publicId);

            URLConnection connection =
                    new URL(signedUrl).openConnection();

            connection.setConnectTimeout(10000);
            connection.setReadTimeout(10000);

            try (InputStream inputStream =
                         connection.getInputStream()) {

                byte[] data = inputStream.readNBytes(
                        (int) MAX_FILE_SIZE + 1);

                if (data.length > MAX_FILE_SIZE) {
                    throw new IOException("Image exceeds size limit.");
                }

                return data;
            }

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to retrieve Cloudinary image.", e);
        }
    }

    // ==========================================
    // IMAGE VALIDATION
    // ==========================================

    private void validateImage(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "Please select an image.");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException(
                    "Image size must not exceed 5 MB.");
        }

        if (file.getContentType() == null ||
                !ALLOWED_TYPES.contains(file.getContentType())) {

            throw new IllegalArgumentException(
                    "Only JPG, JPEG and PNG images are allowed.");
        }
    }
}