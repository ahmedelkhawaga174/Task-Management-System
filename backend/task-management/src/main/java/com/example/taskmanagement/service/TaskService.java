package com.example.taskmanagement.service;

import com.example.taskmanagement.entity.Task;
import com.example.taskmanagement.entity.User;
import com.example.taskmanagement.enums.Priority;
import com.example.taskmanagement.enums.Status;

import java.util.List;
import java.util.Optional;

public interface TaskService {

    Task save(Task task);

    List<Task> findAllByUser(User user);

    Optional<Task> findByIdAndUser(Long id, User user);

    List<Task> findByStatus(User user, Status status);

    List<Task> findByPriority(User user, Priority priority);

    List<Task> findByStatusAndPriority(User user,
                                       Status status,
                                       Priority priority);

    void delete(Task task);

}