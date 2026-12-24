package com.suraj.portfolio.common;

import java.util.Map;

/** One response shape for every API, so the frontend handles all replies the same way. */
public record ApiResponse(boolean success, String message, Map<String, String> errors) {

    public static ApiResponse ok(String message) {
        return new ApiResponse(true, message, Map.of());
    }

    public static ApiResponse fail(String message) {
        return new ApiResponse(false, message, Map.of());
    }

    public static ApiResponse invalid(Map<String, String> errors) {
        return new ApiResponse(false, "Please correct the highlighted fields.", errors);
    }
}
