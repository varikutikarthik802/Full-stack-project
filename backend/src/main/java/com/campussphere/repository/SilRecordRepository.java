package com.campussphere.repository;

import com.campussphere.entity.SilRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SilRecordRepository extends JpaRepository<SilRecord, Long> {

    List<SilRecord> findByUserIdOrderByCreatedAtDesc(Long userId);

    long countByUserId(Long userId);

    @Query("SELECT COALESCE(SUM(s.points), 0) FROM SilRecord s WHERE s.userId = :userId")
    int sumPointsByUserId(Long userId);

    @Query("SELECT COALESCE(SUM(s.points), 0) FROM SilRecord s WHERE s.userId IN :userIds")
    int sumPointsByUserIdIn(List<Long> userIds);

    @Query(value = "SELECT s.user_id AS userId, SUM(s.points) AS totalPoints " +
            "FROM sil_records s GROUP BY s.user_id ORDER BY totalPoints DESC LIMIT 20",
            nativeQuery = true)
    List<Object[]> findLeaderboard();

    @Query("SELECT COALESCE(AVG(sub.total), 0) FROM " +
            "(SELECT s.userId AS uid, SUM(s.points) AS total FROM SilRecord s GROUP BY s.userId) sub")
    double avgPointsPerUser();
}
