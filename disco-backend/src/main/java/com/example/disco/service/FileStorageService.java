package com.example.disco.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path fileStorageLocation;
    private final String fileAccessUrl;

    public FileStorageService(@Value("${file.upload-dir}") String uploadDir, 
                              @Value("${file.access-url}") String accessUrl) {
        
        this.fileStorageLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.fileAccessUrl = accessUrl;

        try {
            // Ensure the directory exists (safe even if you created it manually)
            Files.createDirectories(this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create the directory where files are stored.", ex);
        }
    }

    /**
     * Stores a file on the server and returns its public URL path for DB storage.
     */
    public String storeFile(MultipartFile file) throws IOException {
        String originalFileName = file.getOriginalFilename();
        String fileExtension = "";
        
        if (originalFileName != null && originalFileName.contains(".")) {
            fileExtension = originalFileName.substring(originalFileName.lastIndexOf("."));
        }
        
        // Use UUID to generate a unique file name and prevent collisions
        String uniqueFileName = UUID.randomUUID().toString() + fileExtension;
        Path targetLocation = this.fileStorageLocation.resolve(uniqueFileName);
        
        // Write file to the target location
        Files.copy(file.getInputStream(), targetLocation);
        
        // Return the path that the Resource Handler (WebConfig) will serve
        return fileAccessUrl + uniqueFileName;
    }
    
    public String storePostImage(MultipartFile file, Long postId) throws IOException {

        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();

        Path postDir = Paths.get("uploads/posts", postId.toString());
        Files.createDirectories(postDir);

        Path target = postDir.resolve(filename);
        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

        // ✅ THIS IS WHAT FRONTEND USES
        return "/api/files/posts/" + postId + "/" + filename;
    }
    
}