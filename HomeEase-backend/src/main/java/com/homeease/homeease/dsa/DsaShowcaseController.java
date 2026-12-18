package com.homeease.homeease.dsa;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dsa")
public class DsaShowcaseController {
    private final DsaShowcaseService showcaseService;

    public DsaShowcaseController(DsaShowcaseService showcaseService) {
        this.showcaseService = showcaseService;
    }

    @GetMapping("/showcase")
    public Map<String, Object> getShowcase() {
        return showcaseService.buildShowcase();
    }
}
