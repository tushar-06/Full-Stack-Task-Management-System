package com.taskmanager.controller;

import com.taskmanager.dto.TaskDto;
import com.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*") // CrossOrigin is also configured globally, but keeping it here for safety
public class TaskController {

    private final TaskService taskService;

    @Autowired
    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<TaskDto> createTask(@Valid @RequestBody TaskDto taskDto) {
        TaskDto created = taskService.createTask(taskDto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<TaskDto>> getAllTasks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String assignedTo,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority) {
        // If any search/filter criteria is present, perform dynamic search and filter
        if (title != null || assignedTo != null || status != null || priority != null) {
            List<TaskDto> tasks = taskService.searchAndFilter(title, assignedTo, status, priority);
            return ResponseEntity.ok(tasks);
        }
        List<TaskDto> allTasks = taskService.getAllTasks();
        return ResponseEntity.ok(allTasks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskDto> getTaskById(@PathVariable Long id) {
        TaskDto taskDto = taskService.getTaskById(id);
        return ResponseEntity.ok(taskDto);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDto> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDto taskDto) {
        TaskDto updated = taskService.updateTask(id, taskDto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Task deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Explicitly support GET /api/tasks/search?title= and GET /api/tasks/search?assignedTo=
    @GetMapping("/search")
    public ResponseEntity<List<TaskDto>> searchTasks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String assignedTo) {
        List<TaskDto> results;
        if (title != null && !title.trim().isEmpty()) {
            results = taskService.searchByTitle(title);
        } else if (assignedTo != null && !assignedTo.trim().isEmpty()) {
            results = taskService.searchByAssignedTo(assignedTo);
        } else {
            results = taskService.getAllTasks();
        }
        return ResponseEntity.ok(results);
    }

    // Explicitly support GET /api/tasks/filter?status=&priority=
    @GetMapping("/filter")
    public ResponseEntity<List<TaskDto>> filterTasks(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority) {
        List<TaskDto> results = taskService.filterTasks(status, priority);
        return ResponseEntity.ok(results);
    }
}
