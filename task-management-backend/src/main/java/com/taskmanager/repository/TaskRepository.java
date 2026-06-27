package com.taskmanager.repository;

import com.taskmanager.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    // Dynamic search and filter method to allow combining all parameters
    @Query("SELECT t FROM Task t WHERE " +
           "(:title IS NULL OR TRIM(:title) = '' OR LOWER(t.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND " +
           "(:assignedTo IS NULL OR TRIM(:assignedTo) = '' OR LOWER(t.assignedTo) LIKE LOWER(CONCAT('%', :assignedTo, '%'))) AND " +
           "(:status IS NULL OR TRIM(:status) = '' OR LOWER(t.status) = LOWER(:status)) AND " +
           "(:priority IS NULL OR TRIM(:priority) = '' OR LOWER(t.priority) = LOWER(:priority)) " +
           "ORDER BY t.dueDate ASC, t.createdAt DESC")
    List<Task> searchAndFilterTasks(
            @Param("title") String title,
            @Param("assignedTo") String assignedTo,
            @Param("status") String status,
            @Param("priority") String priority
    );

    List<Task> findByTitleContainingIgnoreCase(String title);

    List<Task> findByAssignedToContainingIgnoreCase(String assignedTo);

    List<Task> findByStatusIgnoreCaseAndPriorityIgnoreCase(String status, String priority);

    List<Task> findByStatusIgnoreCase(String status);

    List<Task> findByPriorityIgnoreCase(String priority);
}
