package com.example.demo.service;

import com.example.demo.model.ImageEntity;
import com.example.demo.repository.ImageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;

@Service
public class ImageService {

    @Autowired
    private ImageRepository imageRepository;

    private final Path root = Paths.get("uploads");

    public ImageEntity saveImage(MultipartFile file, String description) throws IOException {
        if (!Files.exists(root)) {
            Files.createDirectories(root);
        }

        String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Files.copy(file.getInputStream(), this.root.resolve(filename));

        ImageEntity image = new ImageEntity();
        image.setUrl("/uploads/" + filename);
        image.setDescription(description);
        return imageRepository.save(image);
    }

    public List<ImageEntity> findAll() {
        return imageRepository.findAll();
    }
}