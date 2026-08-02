package com.example.taskmanagement.service.impl;

import com.example.taskmanagement.dto.request.TaskRequest;
import com.example.taskmanagement.dto.response.TaskResponse;
import com.example.taskmanagement.entity.Task;
import com.example.taskmanagement.entity.User;
import com.example.taskmanagement.enums.Priority;
import com.example.taskmanagement.enums.Status;
import com.example.taskmanagement.exception.ResourceNotFoundException;
import com.example.taskmanagement.mapper.TaskMapper;
import com.example.taskmanagement.repository.UserRepository;
import com.example.taskmanagement.service.TaskManagementService;
import com.example.taskmanagement.service.TaskService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskManagementServiceImpl implements TaskManagementService {

    private final TaskService taskService;
    private final UserRepository userRepository;

    public TaskManagementServiceImpl(TaskService taskService,
                                     UserRepository userRepository) {
        this.taskService = taskService;
        this.userRepository = userRepository;
    }

    @Override
    public TaskResponse createTask(TaskRequest request) {

        User user = getCurrentUser();

        Task task = TaskMapper.toEntity(request);
        task.setUser(user);

        Task savedTask = taskService.save(task);

        return TaskMapper.toResponse(savedTask);
    }

    @Override
    public List<TaskResponse> getAllTasks() {

        User user = getCurrentUser();

        return taskService.findAllByUser(user)
                .stream()
                .map(TaskMapper::toResponse)
                .toList();
    }

    @Override
    public TaskResponse getTaskById(Long id) {

        User user = getCurrentUser();

        Task task = taskService.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Task not found."));

        return TaskMapper.toResponse(task);
    }

    @Override
    public TaskResponse updateTask(Long id, TaskRequest request) {

        User user = getCurrentUser();

        Task task = taskService.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Task not found."));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());

        Task updatedTask = taskService.save(task);

        return TaskMapper.toResponse(updatedTask);
    }

    @Override
    public void deleteTask(Long id) {

        User user = getCurrentUser();

        Task task = taskService.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Task not found."));

        taskService.delete(task);
    }

    @Override
    public List<TaskResponse> getTasksByStatus(Status status) {

        User user = getCurrentUser();

        return taskService.findByStatus(user, status)
                .stream()
                .map(TaskMapper::toResponse)
                .toList();
    }

    @Override
    public List<TaskResponse> getTasksByPriority(Priority priority) {

        User user = getCurrentUser();

        return taskService.findByPriority(user, priority)
                .stream()
                .map(TaskMapper::toResponse)
                .toList();
    }

    @Override
    public List<TaskResponse> getTasksByStatusAndPriority(Status status,
                                                          Priority priority) {

        User user = getCurrentUser();

        return taskService.findByStatusAndPriority(user, status, priority)
                .stream()
                .map(TaskMapper::toResponse)
                .toList();
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String username = authentication.getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));
    }
}