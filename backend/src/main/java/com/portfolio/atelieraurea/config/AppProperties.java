package com.portfolio.atelieraurea.config;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public record AppProperties(Admin admin, Cors cors, Uploads uploads) {

  public record Admin(String username, String password) {
  }

  public record Cors(List<String> allowedOrigins) {
  }

  public record Uploads(String dir) {
  }
}
