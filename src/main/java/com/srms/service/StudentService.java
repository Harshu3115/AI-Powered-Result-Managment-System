package com.srms.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.srms.dto.request.ChangePasswordRequest;
import com.srms.dto.request.StudentProfileRequest;
import com.srms.dto.request.StudentRequest;
import com.srms.dto.response.ApiResponse;
import com.srms.dto.response.ProfileImageData;
import com.srms.dto.response.StudentProfileResponse;
import com.srms.dto.response.StudentResponse;

public interface StudentService {

        ApiResponse<StudentResponse> addStudent(
                        StudentRequest request);

        ApiResponse<List<StudentResponse>> getAllStudents();

        ApiResponse<StudentResponse> getStudentById(
                        Long id);

        ApiResponse<StudentResponse> updateStudent(
                        Long id,
                        StudentRequest request);

        ApiResponse<String> deleteStudent(
                        Long id);

        ApiResponse<StudentProfileResponse> getMyProfile(
                        String username);

        ApiResponse<StudentProfileResponse> updateMyProfile(
                        String username,
                        StudentProfileRequest request);

        // Profile image
        ApiResponse<String> updateProfileImage(
                        String username,
                        MultipartFile image);

        // Get profile image
        ProfileImageData getProfileImage(
                        String username);

        ApiResponse<String> changePassword(
                        String username,
                        ChangePasswordRequest request);
}