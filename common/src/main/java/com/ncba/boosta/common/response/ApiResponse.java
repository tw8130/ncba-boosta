package com.ncba.boosta.common.response;
import lombok.*;
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class ApiResponse<T>

{
    private boolean success;
    private String message;
    private T data;
    public static <T> ApiResponse<T> success(String m,T d){
        return ApiResponse.<T>builder().success(true).message(m).data(d).build();
    }
    public static <T> ApiResponse<T> failure(String m){
        return ApiResponse.<T>builder().success(false).message(m).build();
    }
}
