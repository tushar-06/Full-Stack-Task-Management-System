package com.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskDto {

    private Long id;

    @NotBlank(message = "Task Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(min = 10, message = "Description should contain minimum 10 characters")
    private String description;

    @NotBlank(message = "Assigned To is required")
    private String assignedTo;

    @NotBlank(message = "Priority is required")
    private String priority; // High, Medium, Low

    @NotBlank(message = "Status is required")
    private String status; // Pending, In Progress, Completed

    @NotNull(message = "Due date is required")
    private LocalDate dueDate;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
