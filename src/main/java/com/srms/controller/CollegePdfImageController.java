package com.srms.controller;

import com.srms.entity.CollegePdfSettings;
import com.srms.repository.CollegePdfSettingsRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.srms.service.CloudinaryService;

@RestController
@RequestMapping("/api/admin/college-pdf-settings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class CollegePdfImageController {

        private final CollegePdfSettingsRepository settingsRepository;

        private final CloudinaryService cloudinaryService;

        @PostMapping("/upload-logo")
        @Transactional
        public ResponseEntity<?> uploadLogo(
                @RequestParam("file") MultipartFile file) {

            CollegePdfSettings settings = getSettings();

            String publicId = saveFile(file, "logos");

            settings.setLogoPath(publicId);

            settingsRepository.save(settings);

            return ResponseEntity.ok(
                    Map.of(
                        "message", "College logo uploaded successfully",
                        "logoPath", publicId
                    )
            );
        }

        @PostMapping("/upload-stamp")
        @Transactional
        public ResponseEntity<?> uploadStamp(
                @RequestParam("file") MultipartFile file) {

            CollegePdfSettings settings = getSettings();

            String publicId = saveFile(file, "stamps");

            settings.setStampPath(publicId);

            settingsRepository.save(settings);

            return ResponseEntity.ok(
                    Map.of(
                        "message", "College stamp uploaded successfully",
                        "stampPath", publicId
                    )
            );
        }

        @PostMapping("/upload-signature")
        @Transactional
        public ResponseEntity<?> uploadSignature(
                @RequestParam("file") MultipartFile file) {

            CollegePdfSettings settings = getSettings();

            String publicId = saveFile(file, "signatures");

            settings.setSignaturePath(publicId);

            settingsRepository.save(settings);

            return ResponseEntity.ok(
                    Map.of(
                        "message", "Controller signature uploaded successfully",
                        "signaturePath", publicId
                    )
            );
        }

        private String saveFile(
                MultipartFile file,
                String folder) {

            Map<String, Object> uploadResult =
                    cloudinaryService.uploadImage(
                            file,
                            "college-pdf/" + folder
                    );

            Object publicId = uploadResult.get("public_id");

            if (!(publicId instanceof String id) || id.isBlank()) {
                throw new IllegalStateException(
                        "Cloudinary image upload failed."
                );
            }

            return id;
        }

        private CollegePdfSettings getSettings() {

                return settingsRepository.findById(1L)
                                .orElseGet(() -> {

                                        CollegePdfSettings settings = new CollegePdfSettings();

                                        settings.setSocietyName("");
                                        settings.setCollegeName("");
                                        settings.setAboutLine1("");
                                        settings.setAboutLine2("");
                                        settings.setAboutLine3("");
                                        settings.setInstituteCode("");
                                        settings.setAcademicYear("");
                                        settings.setPlace("");
                                        settings.setFooterMotto("");

                                        settings.setStampPosition("CENTER");
                                        settings.setSignaturePosition("CENTER");

                                        settings.setStampWidth(100f);
                                        settings.setStampHeight(100f);

                                        settings.setSignatureWidth(130f);
                                        settings.setSignatureHeight(130f);

                                        settings.setLogoPath("");
                                        settings.setStampPath("");
                                        settings.setSignaturePath("");
                                        settings.setAccreditationText("");

                                        return settingsRepository.save(settings);
                                });
        }
}