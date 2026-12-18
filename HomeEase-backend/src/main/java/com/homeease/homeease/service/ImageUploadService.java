package com.homeease.homeease.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class ImageUploadService {

    private final Path uploadDirectory;

    public ImageUploadService(@Value("${homeease.upload-dir:./uploads/service-requests}") String uploadDirectory) {
        this.uploadDirectory = Paths.get(uploadDirectory).toAbsolutePath().normalize();
    }

    public String uploadImage(MultipartFile file) {

        if (file == null || file.isEmpty()) return null;
        if (file.getSize() > 5L * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Image must be 5 MB or smaller");
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.matches("image/(jpeg|png|webp|gif)")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Upload a JPG, PNG, WEBP, or GIF image");
        }

        try {
            Files.createDirectories(uploadDirectory);
            String extension = switch (contentType) {
                case "image/jpeg" -> ".jpg";
                case "image/png" -> ".png";
                case "image/webp" -> ".webp";
                case "image/gif" -> ".gif";
                default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported image type");
            };
            String fileName = UUID.randomUUID() + extension;
            Path filePath = uploadDirectory.resolve(fileName).normalize();
            if (!filePath.startsWith(uploadDirectory)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid upload path");
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            return fileName;

        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Image upload failed", e);
        }
    }
}
