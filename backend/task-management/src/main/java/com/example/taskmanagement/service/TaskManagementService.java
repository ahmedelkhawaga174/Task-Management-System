package com.example.taskmanagement.service;

import com.example.taskmanagement.dto.request.TaskRequest;
import com.example.taskmanagement.dto.response.TaskResponse;
import com.example.taskmanagement.enums.Priority;
import com.example.taskmanagement.enums.Status;

import java.util.List;

public interface TaskManagementService {

    TaskResponse createTask(TaskRequest request);

    List<TaskResponse> getAllTasks();

    TaskResponse getTaskById(Long id);

    TaskResponse updateTask(Long id, TaskRequest request);

    void deleteTask(Long id);

    List<TaskResponse> getTasksByStatus(Status status);

    List<TaskResponse> getTasksByPriority(Priority priority);

    List<TaskResponse> getTasksByStatusAndPriority(Status status,
                                                   Priority priority);
}