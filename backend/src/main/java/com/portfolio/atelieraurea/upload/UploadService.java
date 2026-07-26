package com.portfolio.atelieraurea.upload;

import com.portfolio.atelieraurea.config.AppProperties;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UploadService {

  private static final long MAX_IMAGE_SIZE = 20L * 1024L * 1024L;

  private final Path root;

  public UploadService(AppProperties properties) {
    root = Path.of(properties.uploads().dir()).toAbsolutePath().normalize();
  }

  @PostConstruct
  void init() throws IOException {
    Files.createDirectories(root);
  }

  public UploadResponse storeImage(MultipartFile file) {
    if (file.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image file is required.");
    }

    if (file.getSize() > MAX_IMAGE_SIZE) {
      throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Image uploads can be up to 20 MB.");
    }

    var contentType = file.getContentType();
    if (contentType == null || !contentType.startsWith("image/")) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only image uploads are supported.");
    }

    var extension = extensionFor(file.getOriginalFilename(), contentType);
    var fileName = UUID.randomUUID() + extension;
    var target = root.resolve(fileName).normalize();

    if (!target.startsWith(root)) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid upload target.");
    }

    try (var input = file.getInputStream()) {
      Files.copy(input, target, StandardCopyOption.REPLACE_EXISTING);
    } catch (IOException ex) {
      throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Unable to store image.", ex);
    }

    return new UploadResponse(fileName, "/uploads/" + fileName);
  }

  private String extensionFor(String originalName, String contentType) {
    if (originalName != null) {
      var dotIndex = originalName.lastIndexOf('.');
      if (dotIndex >= 0) {
        var extension = originalName.substring(dotIndex).toLowerCase(Locale.ROOT);
        if (extension.matches("\\.(jpg|jpeg|png|webp|gif)")) {
          return extension;
        }
      }
    }

    return switch (contentType) {
      case "image/png" -> ".png";
      case "image/webp" -> ".webp";
      case "image/gif" -> ".gif";
      default -> ".jpg";
    };
  }
}
