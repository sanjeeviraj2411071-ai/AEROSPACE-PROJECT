package com.example.demo.controller;

import com.example.demo.model.ImageEntity;
import com.example.demo.service.ImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/gallery")
@CrossOrigin(origins = "http://localhost:5173")
public class GalleryController {

    @Autowired
    private ImageService imageService;

    @GetMapping("/all")
    public List<ImageEntity> getImages() {
        return imageService.findAll(); // Fixes: missing return statement
    }

    @PostMapping("/add")
    public ImageEntity addImage(@RequestParam("file") MultipartFile file, 
                                @RequestParam("description") String description) throws IOException {
        return imageService.saveImage(file, description); // Fixes: missing return statement
    }
}