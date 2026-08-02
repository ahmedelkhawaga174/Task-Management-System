package com.example.taskmanagement.service.impl;

import com.example.taskmanagement.entity.Task;
import com.example.taskmanagement.entity.User;
import com.example.taskmanagement.enums.Priority;
import com.example.taskmanagement.enums.Status;
import com.example.taskmanagement.repository.TaskRepository;
import com.example.taskmanagement.service.TaskService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public Task save(Task task) {
        return taskRepository.save(task);
    }

    @Override
    public List<Task> findAllByUser(User user) {
        return taskRepository.findByUser(user);
    }

    @Override
    public Optional<Task> findByIdAndUser(Long id, User user) {
        return taskRepository.findByIdAndUser(id, user);
    }

    @Override
    public List<Task> findByStatus(User user, Status status) {
        return taskRepository.findByUserAndStatus(user, status);
    }

    @Override
    public List<Task> findByPriority(User user, Priority priority) {
        return taskRepository.findByUserAndPriority(user, priority);
    }

    @Override
    public List<Task> findByStatusAndPriority(User user,
                                              Status status,
                                              Priority priority) {
        return taskRepository.findByUserAndStatusAndPriority(
                user,
                status,
                priority
        );
    }

    @Override
    public void delete(Task task) {
        taskRepository.delete(task);
    }
}