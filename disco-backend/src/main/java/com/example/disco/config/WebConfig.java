package com.example.disco.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 1. Map Avatars
        registry.addResourceHandler("/api/files/avatars/**")
                .addResourceLocations("file:uploads/avatars/");

        // 2. Map Post Images
        registry.addResourceHandler("/api/files/**")
                .addResourceLocations("file:uploads/posts/");
        
        registry.addResourceHandler("/api/files/communities/**")
        .addResourceLocations("file:uploads/communities/");

    }
    
    
}