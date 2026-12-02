package com.srms.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.srms.dto.request.ChangePasswordRequest;
import com.srms.dto.request.StudentProfileRequest;
import com.srms.dto.response.ApiResponse;
import com.srms.dto.response.ProfileImageData;
import com.srms.dto.response.StudentProfileResponse;
import com.srms.service.StudentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentProfileController {

        private final StudentService studentService;

        // =====================================================
        // GET PROFILE
        // =====================================================

        @GetMapping("/profile")
        public ResponseEntity<ApiResponse<StudentProfileResponse>> getMyProfile(
                        Authentication authentication) {

                return ResponseEntity.ok(
                                studentService.getMyProfile(
                                                authentication.getName()));
        }

        // =====================================================
        // UPDATE PROFILE
        // =====================================================

        @PutMapping("/profile")
        public ResponseEntity<ApiResponse<StudentProfileResponse>> updateMyProfile(
                        @Valid @RequestBody StudentProfileRequest request,
                        Authentication authentication) {

                return ResponseEntity.ok(
                                studentService.updateMyProfile(
                                                authentication.getName(),
                                                request));
        }

        // =====================================================
        // CHANGE PASSWORD
        // =====================================================

        @PostMapping("/change-password")
        public ResponseEntity<ApiResponse<String>> changePassword(
                        @Valid @RequestBody ChangePasswordRequest request,
                        Authentication authentication) {

                return ResponseEntity.ok(
                                studentService.changePassword(
                                                authentication.getName(),
                                                request));
        }

        // =====================================================
        // UPLOAD PROFILE IMAGE
        // =====================================================

        @PostMapping(value = "/profile/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
        public ResponseEntity<ApiResponse<String>> uploadProfileImage(
                        @RequestParam("image") MultipartFile image,
                        Authentication authentication) {

                return ResponseEntity.ok(
                                studentService.updateProfileImage(
                                                authentication.getName(),
                                                image));
        }

        // =====================================================
        // GET PROFILE IMAGE
        // =====================================================

        @GetMapping("/profile/image")
        public ResponseEntity<byte[]> getProfileImage(
                        Authentication authentication) {

                ProfileImageData image = studentService.getProfileImage(
                                authentication.getName());

                return ResponseEntity.ok()
                                .contentType(
                                                MediaType.parseMediaType(
                                                                image.contentType()))
                                .body(image.image());
        }
}