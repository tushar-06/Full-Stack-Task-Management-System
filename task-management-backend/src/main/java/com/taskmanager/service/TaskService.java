package com.taskmanager.service;

import com.taskmanager.dto.TaskDto;
import java.util.List;

public interface TaskService {
    TaskDto createTask(TaskDto taskDto);
    List<TaskDto> getAllTasks();
    TaskDto getTaskById(Long id);
    TaskDto updateTask(Long id, TaskDto taskDto);
    void deleteTask(Long id);
    List<TaskDto> searchByTitle(String title);
    List<TaskDto> searchByAssignedTo(String assignedTo);
    List<TaskDto> filterTasks(String status, String priority);
    List<TaskDto> searchAndFilter(String title, String assignedTo, String status, String priority);
}
